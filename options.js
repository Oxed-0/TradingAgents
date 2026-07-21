// options.js - Options page handler for Human Support Finder
document.addEventListener('DOMContentLoaded', () => {
  const supportUrlInput = document.getElementById('supportUrl');
  const autoScanInput = document.getElementById('autoScan');
  const searchEngineWarningInput = document.getElementById('searchEngineWarning');
  const preferredLanguageSelect = document.getElementById('preferredLanguage');
  const themeSelect = document.getElementById('theme');
  const optionsForm = document.getElementById('optionsForm');
  const btnReset = document.getElementById('btnReset');
  const statusMessage = document.getElementById('statusMessage');

  // Load existing settings
  chrome.storage.local.get(['supportUrl', 'autoScan', 'searchEngineWarning', 'preferredLanguage', 'theme'], (res) => {
    supportUrlInput.value = res.supportUrl || 'https://www.paypal.me/YOUR_USERNAME';
    autoScanInput.checked = res.autoScan !== false;
    searchEngineWarningInput.checked = res.searchEngineWarning !== false;
    preferredLanguageSelect.value = res.preferredLanguage || 'auto';
    themeSelect.value = res.theme || 'system';

    if (res.theme && res.theme !== 'system') {
      document.body.setAttribute('data-hsf-theme', res.theme);
    }
  });

  // Theme change preview
  themeSelect.addEventListener('change', () => {
    const val = themeSelect.value;
    if (val === 'system') {
      document.body.removeAttribute('data-hsf-theme');
    } else {
      document.body.setAttribute('data-hsf-theme', val);
    }
  });

  // Save settings
  optionsForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const supportUrl = supportUrlInput.value.trim() || 'https://www.paypal.me/YOUR_USERNAME';
    const autoScan = autoScanInput.checked;
    const searchEngineWarning = searchEngineWarningInput.checked;
    const preferredLanguage = preferredLanguageSelect.value;
    const theme = themeSelect.value;

    chrome.storage.local.set({
      supportUrl,
      autoScan,
      searchEngineWarning,
      preferredLanguage,
      theme
    }, () => {
      showStatus('Settings saved successfully!', 'success');
    });
  });

  // Reset to defaults
  btnReset.addEventListener('click', () => {
    if (confirm('Are you sure you want to reset settings to default values?')) {
      const defaults = {
        supportUrl: 'https://www.paypal.me/YOUR_USERNAME',
        autoScan: true,
        searchEngineWarning: true,
        preferredLanguage: 'auto',
        theme: 'system'
      };

      chrome.storage.local.set(defaults, () => {
        supportUrlInput.value = defaults.supportUrl;
        autoScanInput.checked = defaults.autoScan;
        searchEngineWarningInput.checked = defaults.searchEngineWarning;
        preferredLanguageSelect.value = defaults.preferredLanguage;
        themeSelect.value = defaults.theme;
        document.body.removeAttribute('data-hsf-theme');
        showStatus('Settings reset to default values.', 'info');
      });
    }
  });

  function showStatus(text, type) {
    statusMessage.textContent = text;
    statusMessage.className = `status-message ${type} show`;
    setTimeout(() => {
      statusMessage.className = 'status-message';
    }, 3000);
  }
});
