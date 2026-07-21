# Human Support Finder 🛡️

**Find the fastest path to real customer support.**

Human Support Finder is a privacy-first Chrome Extension (Manifest V3) that scans web pages locally to surface official customer support paths: direct emails, phone numbers, contact forms, support assistants, refund policies, hidden FAQs, and official help channels.

---

## Key Features

- 🧭 **Support Path Finder Engine**: Classifies web pages (Search Engines, Stores, Help Centers, FAQ pages) and guides users to official support channels.
- ⚡ **Best Next Step Recommendations**: Intelligently highlights top actionable support links (Support Assistant, Refund Policy, Sign In for Support, Contact Us).
- 📌 **Fixed Scroll Preservation**: Result signature hashing & isolated DOM tree walker ensure sidebar scrolling never resets or jumps to top upon page updates.
- 🎨 **Modern SaaS Design & Themes**: Built with pure Vanilla CSS Variables supporting System, Light, and Dark modes, collapsible sections, and a floating minimize pill.
- 🌍 **Internationalization (i18n)**: Full English (`en`) and French (`fr`) UI translations and keyword matchers.
- ⚠️ **Search Engine Verification Notice**: Alerts users on Google, Bing, DuckDuckGo, Yahoo to prevent third-party support scams.
- 📂 **Auto-Expand FAQ Accordions**: Expands hidden help sections in one click.
- 🎯 **Visual Contact Highlighting**: Highlights detected contacts on the page with a clean outline.
- 📋 **One-Click Support Summary**: Copies a structured support summary straight to your clipboard.
- 🔒 **100% Privacy-First & Local**: Zero external servers, zero tracking, zero analytics, zero CDN dependencies.

---

## 🚀 How to Load Locally in Chrome (Developer Mode)

1. Open **Google Chrome** and navigate to `chrome://extensions`.
2. Enable **Developer mode** using the toggle switch in the top-right corner.
3. Click the **Load unpacked** button in the top-left corner.
4. Select the `human-support-finder` directory (containing `manifest.json`).
5. The extension icon will now appear in your browser toolbar.

---

## 🧪 How to Test with `test-page.html`

1. Open `test-page.html` directly in Chrome (`file:///.../human-support-finder/test-page.html`).
2. Click the **Human Support Finder** icon in your extension toolbar or look for the floating sidebar on the right.
3. Verify that:
   - Status displays **"Direct contact found"**.
   - **Best Next Step** section suggests top actions.
   - Emails (`support@example.com`) and phone numbers (`+33 1 23 45 67 89`, `+1 (800) 555-0199`) are listed under Direct Contacts.
   - Clicking **"📂 Unfold FAQs"** automatically opens the closed accordions.
   - Clicking **"🎯 Highlight contacts"** outlines contact elements.
   - Clicking **"📋 Copy support summary"** copies formatted details.
   - Scrolling inside the sidebar remains perfectly stable without jumping to top.

---

## ☕ How to Configure your Support Link

1. Right-click the extension icon in Chrome and select **Options** (or click **Options** inside the popup).
2. Enter your custom donation URL into the **Support URL** field (e.g., `https://www.paypal.me/yourusername`).
3. Click **Save Settings**.
4. The **"☕ Support my work"** button will now redirect directly to your donation page. If unconfigured or left as placeholder, a polite notice appears.

---

## ⚠️ Known Limitations

1. **Cannot Invent Hidden Contacts**: If a web page contains zero contact details or support links, the extension will display an informative empty state.
2. **Search Engine Results Need Verification**: Phone numbers or emails found in third-party search engine snippets may belong to third-party services. Always open the official page.
3. **Login Required Pages**: Some companies (like Epic Games or complex SaaS portals) display contact forms only after logging in. The extension will classify these as **"Support path found"** and recommend signing in first.
4. **Category Selection**: On certain multi-step help centers, direct contact options appear after selecting a specific issue topic.

---

## 📦 How to Run Automated Verification & Generate Release ZIP

Run the automated simulation test suite:

```bash
node simulate.js
```

Generate a clean release ZIP package:

```bash
powershell -Command "Get-ChildItem -Path '.' -Exclude 'node_modules', '*.zip' | Compress-Archive -DestinationPath 'human-support-finder-v1.0.0.zip' -Force"
```
