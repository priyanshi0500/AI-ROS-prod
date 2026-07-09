#!/bin/bash
set -e

export PATH="$HOME/.local/nodejs/bin:$PATH"

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$SCRIPT_DIR"

npm run dev
