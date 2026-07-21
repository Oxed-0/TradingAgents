# Privacy Policy - Human Support Finder

**Effective Date:** July 20, 2026
**Last Updated:** July 20, 2026

Human Support Finder is built on a strict **Privacy-First & Local-Only Architecture**. We believe users have a fundamental right to privacy, especially when navigating online customer service and support channels.

---

## 1. Zero Data Collection & Zero Telemetry

- **No Remote Servers**: Human Support Finder operates entirely inside your local browser. It does not communicate with any external backend server or cloud API.
- **No Analytics or Tracking**: We do not use Google Analytics, Mixpanel, Segment, or any other tracking/telemetry framework.
- **No Data Transmission**: The text, DOM structure, links, emails, and phone numbers detected on web pages are processed strictly in memory within your browser session and are **never** transmitted over the network.
- **No Network Requests**: The extension makes zero outgoing network calls (`fetch`, `XMLHttpRequest`, or WebSockets).

---

## 2. Local Data Storage

All extension preferences (such as auto-scan settings, domain enable/disable lists, language choice, theme choice, and your custom optional support link) are stored locally on your device using Chrome's native `chrome.storage.local` API. This data never leaves your browser and can be reset or cleared at any time via the extension options page or Chrome settings.

---

## 3. Password & Form Protection

Human Support Finder explicitly ignores:
- Password input fields (`<input type="password">`).
- Form elements containing password inputs.
- Script tags (`<script>`), style sheets (`<style>`), and sensitive hidden form fields.

The extension never modifies form values or interferes with user inputs.

---

## 4. Optional Support Donations & Monetization

- **100% Free**: Human Support Finder is completely free to use.
- **No Paywalls**: No features, settings, or tools are locked behind payment or subscriptions.
- **Optional Support Link**: Users may optionally configure a personal donation link in the extension settings. Clicking the "Support my work" button simply opens the user-configured donation page in a new browser tab.

---

## 5. Third-Party Code & Execution

Human Support Finder uses **zero external libraries**, zero CDN dependencies, zero eval statements, and zero remote code injection. All logic is self-contained within the extension package in compliance with Manifest V3 security standards.

---

## Contact & Questions

If you have any questions regarding this Privacy Policy or the security of Human Support Finder, please inspect the open-source code included in the extension package or review `README.md`.
