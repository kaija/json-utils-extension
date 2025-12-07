#!/bin/bash

# JSON Formatter Extension Package Script
set -e

echo "📦 Packaging JSON Formatter Extension..."

# Build first
./scripts/build.sh

# Get version from manifest.json
VERSION=$(grep '"version"' manifest.json | sed 's/.*"version": "\(.*\)".*/\1/')
PACKAGE_NAME="json-formatter-extension-v${VERSION}"

echo "📋 Version: $VERSION"
echo "📦 Package name: $PACKAGE_NAME"

# Create zip package
cd dist/
zip -r "../${PACKAGE_NAME}.zip" .
cd ..

echo "✅ Package created: ${PACKAGE_NAME}.zip"
echo ""
echo "🚀 Next steps:"
echo "   1. Go to chrome://extensions/"
echo "   2. Enable Developer mode"
echo "   3. Click 'Load unpacked' and select the dist/ folder"
echo "   OR"
echo "   4. Upload ${PACKAGE_NAME}.zip to Chrome Web Store"