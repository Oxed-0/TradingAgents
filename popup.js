// popup.js - Popup Controller for Human Support Finder
document.addEventListener('DOMContentLoaded', () => {
  const statusIndicator = document.getElementById('statusIndicator');
  const statusText = document.getElementById('statusText');
  const btnToggleDomain = document.getElementById('btnToggleDomain');
  const btnToggleDomainText = document.getElementById('btnToggleDomainText');
  const btnScanNow = document.getElementById('btnScanNow');
  const btnOpenOptions = document.getElementById('btnOpenOptions');
  const btnSupport = document.getElementById('btnSupport');

  let currentDomain = '';
  let activeTabId = null;
  let preferredLanguage = 'auto';

  // Load preferences
  chrome.storage.local.get(['preferredLanguage', 'theme'], (res) => {
    preferredLanguage = res.preferredLanguage || 'auto';
    if (res.theme && res.theme !== 'system') {
      document.body.setAttribute('data-hsf-theme', res.theme);
    }
    applyTranslations();
  });

  function applyTranslations() {
    if (typeof HSF_I18N !== 'undefined') {
      btnScanNow.innerHTML = i18nText('btnScanNow');
      btnOpenOptions.innerHTML = i18nText('btnOptions');
      btnSupport.innerHTML = i18nText('btnSupportWork');
    }
  }

  function i18nText(key) {
    if (typeof HSF_I18N !== 'undefined') {
      return HSF_I18N.getText(key, preferredLanguage);
    }
    return key;
  }

  // Get current active tab domain
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (tabs[0] && tabs[0].url) {
      activeTabId = tabs[0].id;
      try {
        const urlObj = new URL(tabs[0].url);
        currentDomain = urlObj.hostname;
        checkDomainStatus(currentDomain);
      } catch (e) {
        statusText.textContent = 'Special page (cannot scan)';
        btnScanNow.disabled = true;
        btnToggleDomain.disabled = true;
      }
    }
  });

  function checkDomainStatus(domain) {
    chrome.runtime.sendMessage({ action: 'getDomainStatus', domain }, (response) => {
      const isDisabled = response && response.isDisabled;
      updateStatusUI(isDisabled);
    });
  }

  function updateStatusUI(isDisabled) {
    if (isDisabled) {
      statusIndicator.className = 'status-indicator inactive';
      statusText.textContent = `Disabled on ${currentDomain}`;
      btnToggleDomainText.textContent = i18nText('btnEnableDomain');
    } else {
      statusIndicator.className = 'status-indicator active';
      statusText.textContent = `Active on ${currentDomain}`;
      btnToggleDomainText.textContent = i18nText('btnDisableDomain');
    }
  }

  // Toggle domain listener
  btnToggleDomain.addEventListener('click', () => {
    if (!currentDomain) return;
    chrome.runtime.sendMessage({ action: 'toggleDomain', domain: currentDomain }, (response) => {
      const isDisabled = response && response.isDisabled;
      updateStatusUI(isDisabled);
    });
  });

  // Scan now button
  btnScanNow.addEventListener('click', () => {
    if (!activeTabId) return;
    chrome.tabs.sendMessage(activeTabId, { action: 'scan_now' }, (res) => {
      if (chrome.runtime.lastError) {
        alert('Could not trigger scan on this tab. Try refreshing the page.');
      } else {
        window.close();
      }
    });
  });

  // Options button
  btnOpenOptions.addEventListener('click', () => {
    if (chrome.runtime.openOptionsPage) {
      chrome.runtime.openOptionsPage();
    } else {
      window.open(chrome.runtime.getURL('options.html'));
    }
  });

  // Support button
  btnSupport.addEventListener('click', () => {
    chrome.storage.local.get(['supportUrl'], (res) => {
      const supportUrl = res.supportUrl || 'https://www.paypal.me/YOUR_USERNAME';
      if (!supportUrl || supportUrl.includes('YOUR_USERNAME')) {
        alert(i18nText('supportNotice'));
      } else {
        window.open(supportUrl, '_blank');
      }
    });
  });
});
