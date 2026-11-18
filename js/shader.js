// shader.js - section 6: a procedural WebGL background over the static <img> fallback.
// Design: .claude/reports/architect/shader_2026-11-17_1219.md. No texture is read from an image (it would be
// cross-origin on file://); the pattern is computed in the fragment shader. Time enters only as a loop phase
// u_phase (0..1) and every moving term is a whole-harmonic function of it that is 0 at phase 0, so phase 1 draws the same frame as 0.
// States on .shader[data-shader]: idle | running | paused | static | failed. Class .is-live = canvas visible.
// Test hook: data-phase-lock="0..1" freezes the phase.
(function () {
  'use strict';

  var sec = document.querySelector('.shader');
  var content = sec && sec.querySelector('.shader__content');
  var bg = sec && sec.querySelector('.shader__bg');
  if (!sec || !content) return;

  var IMG_W = 1920;            // the reference frame of the pattern = the fallback image
  var IMG_H = 835;
  var RES_SCALE = 0.5;         // canvas pixels per CSS pixel (before the DPR cap and the adaptive step)
  var MAX_PIXELS = 600000;
  var FRAME_MS = 1000 / 30;    // frame rate cap
  var FALLBACK = { loop: 24, colors: ['#101011', '#362f19', '#7b6420', '#eab529'] };

  var VERT = 'attribute vec2 a_pos;\nvoid main() { gl_Position = vec4(a_pos, 0.0, 1.0); }';

  // The pattern is a model of screen-background.png (1920 x 835), fitted to it by least squares on the
  // colour difference (phase 0 matches the image to ~2.5/255 on average): a background level t(x, y) on the colour
  // ramp, two dark stripes that cut it down and one gold wedge, all running down to the right at 40 degrees.
  // s is the coordinate across them (px of the frame). Each band slides along s by A * (sin(th + phi) - sin(phi)) and
  // the edges wave by N(th) - N(0); both are exactly 0 at th = 0, so phase 1 draws the same frame as phase 0.
  var FRAG = [
    '#ifdef GL_FRAGMENT_PRECISION_HIGH',
    'precision highp float;',
    '#else',
    'precision mediump float;',
    '#endif',
    'uniform vec2 u_res;      // canvas size in px',
    'uniform vec2 u_size;     // section size in CSS px',
    'uniform vec3 u_cover;    // object-fit: cover of the 1920x835 frame: scale, offset x, offset y (CSS px)',
    'uniform float u_phase;',
    'uniform vec3 u_c0; uniform vec3 u_c1; uniform vec3 u_c2; uniform vec3 u_c3;',
    'const float TAU = 6.2831853;',
    'const vec2 FRAME = vec2(' + IMG_W + '.0, ' + IMG_H + '.0);',
    'const float MOVE = 1.0;          // multiplies the travel of every band (1 = A of 36 / 40 / 32 px)',
    'const float WAVE = 26.0;         // edge waviness, px of s',
    'const float PULSE = 0.025;       // brightness breathing, share of t',
    // background level: a smoothstep of a quadratic form of (x, y), raised to a power
    'const float BG_MAX = 1.048; const float BG_POW = 1.289;',
    'const vec3 BG_L = vec3(0.939, 1.823, -0.632);',
    'const vec3 BG_Q = vec3(-0.263, -0.661, -0.539);',
    // dark stripes: s of the centre, width, level they cut down to, strength
    'const float D1_C = -449.6; const float D2_C = -849.9; const float D_SD = 37.2;',
    'const float D_LEVEL = 0.316; const float D_K = 1.249;',
    // gold wedge: tip row and length (px of y), axis in s, widths left / right of the axis at the tip and at its end
    'const float W_Y0 = 549.6; const float W_H = 380.6; const float W_S = 309.3;',
    'const float W_A = 0.545; const float W_POW = 0.729;',
    'const vec2 W_SL = vec2(25.7, 42.9); const vec2 W_SR = vec2(24.6, 41.9);',
    // travel and phase offset of D1, D2 and the wedge
    'const vec3 AMP = vec3(36.0, 40.0, 32.0);',
    'const vec3 PHI = vec3(0.6, 2.2, 4.1);',
    'float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }',
    'float vnoise(vec2 p) {',
    '  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);',
    '  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);',
    '}',
    'vec3 ramp(float t) {',
    '  t = clamp(t, 0.0, 1.0);',
    '  if (t < 0.3) return mix(u_c0, u_c1, t / 0.3);',
    '  if (t < 0.6) return mix(u_c1, u_c2, (t - 0.3) / 0.3);',
    '  return mix(u_c2, u_c3, (t - 0.6) / 0.4);',
    '}',
    'void main() {',
    '  vec2 uv = vec2(gl_FragCoord.x, u_res.y - gl_FragCoord.y) / u_res;',
    '  vec2 pc = uv * u_size;',
    '  vec2 p = (pc - u_cover.yz) / u_cover.x;',
    '  vec2 q = p / FRAME;',
    '  float th = TAU * u_phase;',
    // background: highest at the bottom right, dark at the top
    '  float u = clamp(BG_L.x * q.x + BG_L.y * q.y + BG_L.z + BG_Q.x * q.x * q.x + BG_Q.y * q.y * q.y + BG_Q.z * q.x * q.y, 0.0, 1.0);',
    '  float tb = BG_MAX * pow(max(u * u * (3.0 - 2.0 * u), 0.0001), BG_POW);',
    // edge waviness: the noise point travels on a circle through the phase-0 point, so the difference is 0 at th = 0
    '  vec2 nq = q * vec2(2.2, 1.2) + 4.3;',
    '  float wv = WAVE * (vnoise(nq + 1.1 * vec2(cos(th), sin(th))) - vnoise(nq + vec2(1.1, 0.0)));',
    '  float s = -0.6428 * p.x + 0.7660 * p.y + wv;',
    '  vec3 mv = MOVE * AMP * (sin(th + PHI) - sin(PHI));',
    '  float d1 = s - (D1_C + mv.x);',
    '  float d2 = s - (D2_C + mv.y);',
    '  float g = max(exp(-0.5 * d1 * d1 / (D_SD * D_SD)), exp(-0.5 * d2 * d2 / (D_SD * D_SD)));',
    '  float t = tb - D_K * g * max(tb - D_LEVEL, 0.0);',
    '  float w = clamp((p.y - W_Y0) / W_H, 0.0, 1.0);',
    '  float dw = s - (W_S + mv.z);',
    '  float sg = dw < 0.0 ? mix(W_SL.x, W_SL.y, w) : mix(W_SR.x, W_SR.y, w);',
    '  t += W_A * pow(max(w, 0.0001), W_POW) * exp(-0.5 * dw * dw / (sg * sg)) * step(0.0001, w);',
    '  t *= 1.0 + PULSE * sin(2.0 * th);',
    '  vec3 col = ramp(t) + (hash(gl_FragCoord.xy) - 0.5) / 255.0;',
    '  gl_FragColor = vec4(col, 1.0);',
    '}'
  ].join('\n');

  var rm = window.matchMedia('(prefers-reduced-motion: reduce)');
  var canvas = null;
  var gl = null;
  var prog = null;
  var loc = {};
  var raf = 0;
  var io = null;
  var ro = null;
  var visible = false;
  var tabHidden = document.hidden;
  var lost = false;
  var failed = false;
  var live = false;
  var level = 0;               // adaptive resolution: 0 full, 1 halved
  var perf = { sum: 0, n: 0, checked: false };
  var vars = null;
  var elapsed = 0;
  var lastDraw = 0;
  var lastRaf = 0;

  function setState(s) {
    if (sec.getAttribute('data-shader') !== s) sec.setAttribute('data-shader', s);
  }

  function parseColor(str, def) {
    var m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((str || '').trim());
    if (!m) {
      var r = /^rgba?\(\s*(\d+)[ ,]+(\d+)[ ,]+(\d+)/.exec((str || '').trim());
      if (r) return [r[1] / 255, r[2] / 255, r[3] / 255];
      return parseColor(def, '#000000');
    }
    var h = m[1];
    if (h.length === 3) h = h.charAt(0) + h.charAt(0) + h.charAt(1) + h.charAt(1) + h.charAt(2) + h.charAt(2);
    return [parseInt(h.slice(0, 2), 16) / 255, parseInt(h.slice(2, 4), 16) / 255, parseInt(h.slice(4, 6), 16) / 255];
  }

  // Loop length and palette come from custom properties on .shader (tokens in variables.less)
  function readVars() {
    var cs = window.getComputedStyle(sec);
    var l = (cs.getPropertyValue('--shader-loop') || '').trim();
    var loop = parseFloat(l) * (/ms$/.test(l) ? 0.001 : 1);
    vars = { loop: loop > 0 ? loop : FALLBACK.loop, colors: [] };
    for (var i = 0; i < 4; i++) vars.colors.push(parseColor(cs.getPropertyValue('--shader-c' + i), FALLBACK.colors[i]));
  }

  // The image is cropped by object-fit: cover + object-position; the shader reproduces it from the same CSS value
  function objectPosition() {
    var v = bg ? window.getComputedStyle(bg).objectPosition.split(' ') : [];
    var fx = parseFloat(v[0]);
    var fy = parseFloat(v[1]);
    return [/%$/.test(v[0] || '') && isFinite(fx) ? fx / 100 : 0.5, /%$/.test(v[1] || '') && isFinite(fy) ? fy / 100 : 0.5];
  }

  function resize() {
    if (!canvas) return;
    var cw = sec.clientWidth;
    var ch = sec.clientHeight;
    if (!cw || !ch) return;
    var k = RES_SCALE * Math.min(window.devicePixelRatio || 1, 1) * (level ? 0.5 : 1);
    var w = Math.max(1, Math.round(cw * k));
    var h = Math.max(1, Math.round(ch * k));
    if (w * h > MAX_PIXELS) {
      var f = Math.sqrt(MAX_PIXELS / (w * h));
      w = Math.max(1, Math.floor(w * f));
      h = Math.max(1, Math.floor(h * f));
    }
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    if (gl) gl.viewport(0, 0, w, h);
  }

  function compile(type, src) {
    var sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      var log = gl.getShaderInfoLog(sh);
      gl.deleteShader(sh);
      throw new Error('shader compile: ' + log);
    }
    return sh;
  }

  function initGL() {
    prog = gl.createProgram();
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error('shader link: ' + gl.getProgramInfoLog(prog));
    gl.useProgram(prog);
    // one triangle covering the whole viewport
    var buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var a = gl.getAttribLocation(prog, 'a_pos');
    gl.enableVertexAttribArray(a);
    gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    ['u_res', 'u_size', 'u_cover', 'u_phase', 'u_c0', 'u_c1', 'u_c2', 'u_c3'].forEach(function (n) {
      loc[n] = gl.getUniformLocation(prog, n);
    });
    for (var i = 0; i < 4; i++) gl.uniform3fv(loc['u_c' + i], vars.colors[i]);
  }

  function currentPhase() {
    var lock = parseFloat(sec.getAttribute('data-phase-lock'));
    if (isFinite(lock)) return Math.min(1, Math.max(0, lock));
    return (elapsed / 1000 / vars.loop) % 1;
  }

  function draw() {
    var cw = sec.clientWidth;
    var ch = sec.clientHeight;
    var s = Math.max(cw / IMG_W, ch / IMG_H);
    var pos = objectPosition();
    gl.uniform2f(loc.u_res, canvas.width, canvas.height);
    gl.uniform2f(loc.u_size, cw, ch);
    gl.uniform3f(loc.u_cover, s, (cw - IMG_W * s) * pos[0], (ch - IMG_H * s) * pos[1]);
    gl.uniform1f(loc.u_phase, currentPhase());
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  function markLive() {
    setState('running');
    if (!live) {
      live = true;
      sec.classList.add('is-live');
    }
  }

  function frame(now) {
    raf = window.requestAnimationFrame(frame);
    // a slow device (not the frame cap): halve the resolution once, then give up and keep the image
    if (lastRaf && !perf.checked) {
      perf.sum += now - lastRaf;
      perf.n++;
      if (perf.n === 30) {
        var avg = perf.sum / perf.n;
        perf.sum = 0;
        perf.n = 0;
        if (avg > 25 && level === 0) {
          level = 1;
          resize();
        } else if (avg > 60) {
          fail('too slow (' + Math.round(avg) + ' ms per frame)');
          return;
        } else {
          perf.checked = true;
        }
      }
    }
    lastRaf = now;
    if (lastDraw && now - lastDraw < FRAME_MS - 2) return;
    elapsed += lastDraw ? Math.min(now - lastDraw, 100) : 0;
    lastDraw = now;
    draw();
  }

  function startLoop() {
    if (raf || !gl) return;
    lastRaf = 0;
    lastDraw = 0;
    perf.sum = 0;
    perf.n = 0;
    resize();
    draw();
    markLive();
    raf = window.requestAnimationFrame(frame);
  }

  function stopLoop() {
    if (raf) window.cancelAnimationFrame(raf);
    raf = 0;
  }

  function destroy() {
    stopLoop();
    if (ro) { ro.disconnect(); ro = null; }
    if (canvas) {
      // loseContext() below fires "webglcontextlost" asynchronously; it must not overwrite the next state
      canvas.removeEventListener('webglcontextlost', onLost);
      canvas.removeEventListener('webglcontextrestored', onRestored);
      var ext = gl && gl.getExtension && gl.getExtension('WEBGL_lose_context');
      if (ext && !lost) { try { ext.loseContext(); } catch (e) { /* already gone */ } }
      if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
    }
    canvas = null;
    gl = null;
    prog = null;
    lost = false;
    live = false;
    sec.classList.remove('is-live');
  }

  function fail(why) {
    destroy();
    failed = true;
    setState('failed');
    if (window.console && console.warn) console.warn('shader.js: using the static image (' + why + ')');
  }

  function onLost(e) {
    e.preventDefault();
    lost = true;
    stopLoop();
    live = false;
    sec.classList.remove('is-live');
    setState('paused');
  }

  function onRestored() {
    try {
      initGL();
    } catch (err) { fail(err.message); return; }
    lost = false;
    update();
  }

  function create() {
    readVars();
    canvas = document.createElement('canvas');
    canvas.className = 'shader__canvas';
    canvas.setAttribute('aria-hidden', 'true');
    var opts = { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'low-power' };
    try {
      gl = canvas.getContext('webgl', opts) || canvas.getContext('experimental-webgl', opts);
    } catch (e) { gl = null; }
    if (!gl) { fail('no WebGL'); return false; }
    sec.insertBefore(canvas, content);
    canvas.addEventListener('webglcontextlost', onLost);
    canvas.addEventListener('webglcontextrestored', onRestored);
    try {
      initGL();
    } catch (err) { fail(err.message); return false; }
    if (window.ResizeObserver) {
      ro = new ResizeObserver(function () {
        if (!canvas) return;
        resize();
        if (gl && !raf && !lost && canvas.width) draw();
      });
      ro.observe(sec);
    }
    return true;
  }

  function update() {
    if (rm.matches) {
      destroy();
      failed = false;
      setState('static');
      return;
    }
    if (failed) return;
    if (!canvas) {
      if (!visible) { setState('idle'); return; }
      if (!create()) return;
    }
    if (visible && !tabHidden && !lost) startLoop();
    else { stopLoop(); setState('paused'); }
  }

  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(function (entries) {
      visible = entries[entries.length - 1].isIntersecting;
      update();
    }, { rootMargin: '100px 0px' });
    io.observe(sec);
  } else {
    visible = true;
  }
  document.addEventListener('visibilitychange', function () {
    tabHidden = document.hidden;
    update();
  });
  if (rm.addEventListener) rm.addEventListener('change', update);
  else if (rm.addListener) rm.addListener(update);

  update();
})();
