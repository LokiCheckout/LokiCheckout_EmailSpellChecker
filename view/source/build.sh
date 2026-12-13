#!/bin/bash
set -e
cd "$(dirname "$0")"
npm ci --ignore-scripts --include=dev
npm run build
