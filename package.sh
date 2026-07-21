#!/usr/bin/env bash
# package.sh - Create clean production ZIP archive for Chrome Web Store

PACKAGE_NAME="human-support-finder-v1.0.0.zip"

echo "📦 Packaging Human Support Finder for Chrome Web Store..."

# Remove old package if exists
if [ -f "$PACKAGE_NAME" ]; then
    rm "$PACKAGE_NAME"
    echo "Removed old $PACKAGE_NAME"
fi

# Create Zip archive excluding development files
zip -r "$PACKAGE_NAME" . \
  -x "*.git*" \
  -x "*node_modules*" \
  -x "*.DS_Store*" \
  -x "*package.sh*" \
  -x "*.tmp*" \
  -x "*screenshots/private/*" \
  -x "*.log*"

echo "✅ Package created successfully: $PACKAGE_NAME"
