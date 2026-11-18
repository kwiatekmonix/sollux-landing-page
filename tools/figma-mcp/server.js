'use strict';

const FILE_KEY = '6HRTLFP8rlnRZwOGBnIxs5';
const API = 'https://api.figma.com/v1';
const TOKEN = process.env.FIGMA_TOKEN;

if (!TOKEN) {
  console.error('FIGMA_TOKEN is not set');
  process.exit(1);
}

const fs = require('fs');
const path = require('path');

const OUT_DIR = process.env.OUT_DIR || '/out';
const FORMATS = ['png', 'jpg', 'svg', 'pdf'];

async function figmaGet(path) {
  const res = await fetch(API + path, { headers: { 'X-Figma-Token': TOKEN } });
  if (!res.ok) throw new Error(`Figma API ${res.status} for ${path}`);
  return res.json();
}

const readline = require('readline');

function toHex({ r, g, b }) {
  return '#' + [r, g, b].map((v) => Math.round(v * 255).toString(16).padStart(2, '0')).join('');
}

function note(bucket, key, node, role) {
  const entry = (bucket[key] ||= { count: 0, examples: [] });
  entry.count++;
  if (entry.examples.length < 3) entry.examples.push(`${node.id} ${node.type} "${node.name}" (${role})`);
}

function collectTokens(node, acc) {
  const paints = [
    ...(node.fills || []).map((p) => [p, 'fill']),
    ...(node.strokes || []).map((p) => [p, 'stroke']),
  ];
  for (const [paint, role] of paints) {
    if (paint.type !== 'SOLID' || paint.visible === false) continue;
    const alpha = Math.round((paint.opacity ?? 1) * (paint.color.a ?? 1) * 100) / 100;
    note(acc.colors, toHex(paint.color) + (alpha < 1 ? ` @${alpha}` : ''), node, role);
  }
  if (node.type === 'TEXT' && node.style) {
    const s = node.style;
    note(acc.fonts, `${s.fontFamily} ${s.fontWeight} ${s.fontSize}px / ${Math.round(s.lineHeightPx)}px`, node, 'text');
  }
  if (node.cornerRadius) note(acc.radii, String(node.cornerRadius), node, 'radius');
  for (const child of node.children || []) collectTokens(child, acc);
}

const TOOLS = [
  {
    name: 'get_file_node',
    description:
      'Return the Figma node tree (sizes, colors, fonts, spacing) for a node id such as "16:91" or "16-91".',
    inputSchema: {
      type: 'object',
      properties: {
        nodeId: { type: 'string', description: 'Node id, e.g. "16:91"' },
        depth: { type: 'number', description: 'Levels of children to include (default 2)' },
      },
      required: ['nodeId'],
    },
  },
  {
    name: 'extract_tokens',
    description:
      'Walk a Figma node subtree and count the colors, fonts (family/weight/size/line-height) and corner radii it uses. Use it to derive design tokens.',
    inputSchema: {
      type: 'object',
      properties: {
        nodeId: { type: 'string', description: 'Node id of the frame to scan, e.g. "0:1"' },
      },
      required: ['nodeId'],
    },
  },
  {
    name: 'export_image',
    description:
      'Render a Figma node to an image file (png, jpg, svg or pdf) and save it in the export folder. Returns the file name.',
    inputSchema: {
      type: 'object',
      properties: {
        nodeId: { type: 'string', description: 'Node id to export, e.g. "16:131"' },
        format: { type: 'string', enum: FORMATS, description: 'Default png' },
        scale: { type: 'number', description: 'Pixel scale 0.01-4 (default 2); ignored for svg' },
      },
      required: ['nodeId'],
    },
  },
];

const IMPL = {
  async get_file_node({ nodeId, depth = 2 }) {
    const id = nodeId.replace('-', ':');
    const q = `ids=${encodeURIComponent(id)}&depth=${depth}`;
    const data = await figmaGet(`/files/${FILE_KEY}/nodes?${q}`);
    return JSON.stringify(data.nodes, null, 1);
  },
  async extract_tokens({ nodeId }) {
    const id = nodeId.replace('-', ':');
    const data = await figmaGet(`/files/${FILE_KEY}/nodes?ids=${encodeURIComponent(id)}`);
    const acc = { colors: {}, fonts: {}, radii: {} };
    collectTokens(data.nodes[id].document, acc);
    const sorted = (o) => Object.fromEntries(Object.entries(o).sort((a, b) => b[1].count - a[1].count));
    return JSON.stringify(
      { colors: sorted(acc.colors), fonts: sorted(acc.fonts), radii: sorted(acc.radii) },
      null,
      1,
    );
  },
  async export_image({ nodeId, format = 'png', scale = 2 }) {
    if (!FORMATS.includes(format)) throw new Error(`Unsupported format: ${format}`);
    const id = nodeId.replace('-', ':');
    const q = `ids=${encodeURIComponent(id)}&format=${format}&scale=${scale}`;
    const data = await figmaGet(`/images/${FILE_KEY}?${q}`);
    const url = data.images[id];
    if (!url) throw new Error(`Figma could not render ${id}`);
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Download failed: ${res.status}`);
    const bytes = Buffer.from(await res.arrayBuffer());
    const file = `${id.replace(/[:;]/g, '-')}.${format}`;
    fs.mkdirSync(OUT_DIR, { recursive: true });
    fs.writeFileSync(path.join(OUT_DIR, file), bytes);
    return `Saved ${file} (${bytes.length} bytes)`;
  },
};

function send(msg) {
  process.stdout.write(JSON.stringify({ jsonrpc: '2.0', ...msg }) + '\n');
}

async function handle(msg) {
  const { id, method } = msg;
  if (id === undefined) return; // a notification: no reply allowed

  switch (method) {
    case 'initialize':
      return send({
        id,
        result: {
          protocolVersion: msg.params.protocolVersion,
          capabilities: { tools: {} },
          serverInfo: { name: 'figma-mcp', version: '0.1.0' },
        },
      });
    case 'ping':
      return send({ id, result: {} });
    case 'tools/list':
      return send({ id, result: { tools: TOOLS } });
    case 'tools/call': {
      const { name, arguments: args } = msg.params;
      try {
        if (!IMPL[name]) throw new Error(`Unknown tool: ${name}`);
        const text = await IMPL[name](args || {});
        return send({ id, result: { content: [{ type: 'text', text }] } });
      } catch (e) {
        return send({ id, result: { isError: true, content: [{ type: 'text', text: e.message }] } });
      }
    }
    default:
      return send({ id, error: { code: -32601, message: `Method not found: ${method}` } });
  }
}

readline.createInterface({ input: process.stdin }).on('line', (line) => {
  if (!line.trim()) return;
  handle(JSON.parse(line)).catch((e) => console.error(e));
});
