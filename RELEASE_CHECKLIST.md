# Release Checklist - Human Support Finder

Before uploading a new release to the Chrome Web Store Developer Dashboard, check off every item on this checklist:

## 1. Compliance & Security
- [ ] **Manifest V3 Compliant**: Verified `manifest_version: 3`.
- [ ] **No Remote Code**: No scripts loaded via external CDN or remote URLs.
- [ ] **No `eval()` / Dynamic Execution**: Code contains zero `eval()`, `new Function()`, or dynamic script tags.
- [ ] **No Network Calls**: Verified Network tab in Chrome DevTools shows zero network requests initiated by the extension.
- [ ] **Minimal Permissions**: Verified `storage` and `activeTab` are justified.

## 2. Code Quality & Performance
- [ ] **Scroll Fix Verified**: Verified sidebar scroll position does not reset or jump on MutationObserver triggers.
- [ ] **Result Hashing**: Verified `computeScanSignature()` prevents unnecessary DOM re-renders.
- [ ] **DOM Isolation**: Verified MutationObserver filters out `[data-hsf-root="true"]` nodes.
- [ ] **SaaS UI & Themes**: Verified Light, Dark, System themes, collapsible sections, and floating pill mode work cleanly.
- [ ] **i18n Verified**: Verified English and French translations display correctly.
- [ ] **Search Engine Warning**: Verified warning banner displays on search engine results pages.
- [ ] **Best Next Step**: Verified top actionable links are extracted and recommended.
- [ ] **Empty States**: Verified informative empty states when no direct contacts exist.
- [ ] **Form Protection**: Confirmed script excludes `input[type="password"]` and form inputs.

## 3. Assets & UI
- [ ] **Icons Present**: Verified `icons/icon16.png`, `icons/icon48.png`, and `icons/icon128.png` exist and render cleanly.
- [ ] **Support Link Verified**: Verified `supportUrl` in `chrome.storage.local` defaults gracefully.

## 4. Testing & Verification
- [ ] **Automated Test Suite**: Executed `node simulate.js` and confirmed 100% pass rate across all test scenarios.
- [ ] **Local Verification**: Tested successfully on `test-page.html`.
- [ ] **Options Page Sync**: Tested saving and resetting settings in `options.html`.

## 5. Web Store Artifacts
- [ ] **Version Incremented**: Updated `"version"` field in `manifest.json`.
- [ ] **Privacy Policy Ready**: Reviewed `PRIVACY.md` content against Chrome Web Store policy requirements.
- [ ] **Store Listing Ready**: Reviewed `STORE_LISTING.md` copy ("Find the fastest path to real customer support.") and prepared screenshots.
- [ ] **Clean Package ZIP**: Generated `human-support-finder-v1.0.0.zip` archive without `.git`, `node_modules`, or temporary files.
