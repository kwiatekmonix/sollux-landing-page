#!/bin/sh
# Rebuilds img/*.webp from the Figma exports. Needs Docker and network (sharp is installed inside the
# throw-away container, so the project gets no package.json or node_modules).
# Run from the project root: tools/convert-images.sh
set -e
cd "$(dirname "$0")/.."
docker run --rm --user "$(id -u):$(id -g)" -e HOME=/tmp -v "$PWD":/app -w /app node:lts-slim sh -c \
  'npm install --prefix /tmp/imgtools --no-audit --no-fund --silent sharp && NODE_PATH=/tmp/imgtools/node_modules node tools/convert-images.js'
