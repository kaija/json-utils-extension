# JSON Formatter Chrome Extension

A Chrome extension for JSON formatting, beautification, sorting, and validation.

## 🚀 Quick Start

### Development
```bash
# Load unpacked extension for development
npm run dev
```

### Build & Package
```bash
# Build the extension
npm run build

# Create distribution package
npm run package

# Clean build files
npm run clean
```

## 📦 Installation

### For Development
1. Run `npm run build`
2. Open Chrome and go to `chrome://extensions/`
3. Enable "Developer mode"
4. Click "Load unpacked" and select the `dist/` folder

### For Distribution
1. Run `npm run package`
2. Upload the generated `.zip` file to Chrome Web Store

## 📁 Project Structure

```
├── manifest.json       # Extension manifest
├── background.js       # Service worker
├── formatter.html      # Main UI
├── formatter.js        # Core functionality
├── formatter.css       # Styles
├── scripts/
│   ├── build.sh       # Build script
│   └── package.sh     # Package script
└── dist/              # Build output (generated)
```

## 🛠 Scripts

- `npm run build` - Build extension to dist/ folder
- `npm run package` - Create distributable zip file
- `npm run clean` - Remove build artifacts
- `npm run dev` - Development instructions