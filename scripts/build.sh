#!/bin/bash

# JSON Formatter Extension Build Script
set -e

echo "🔨 Building JSON Formatter Extension..."

# Create dist directory
rm -rf dist/
mkdir -p dist/

# Copy extension files
echo "📁 Copying extension files..."
cp manifest.json dist/
cp background.js dist/
cp formatter.html dist/
cp formatter.js dist/
cp formatter.css dist/
cp LICENSE dist/

# Copy any additional assets if they exist
if [ -d "icons" ]; then
    cp -r icons/ dist/icons/
fi

if [ -d "assets" ]; then
    cp -r assets/ dist/assets/
fi

echo "✅ Build completed! Files are in dist/ directory"
echo "📦 Ready for packaging or loading as unpacked extension"