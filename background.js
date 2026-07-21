// background.js - Service Worker for Human Support Finder (Manifest V3)
// Privacy-First: Zero external network requests, zero remote code execution.

chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.get(['supportUrl', 'autoScan', 'discreetMode', 'preferredLanguage', 'disabledDomains'], (result) => {
    const defaults = {};
    if (result.supportUrl === undefined) {
      defaults.supportUrl = 'https://www.paypal.me/AdelJanbeih/';
    }
    if (result.autoScan === undefined) {
      defaults.autoScan = true;
    }
    if (result.discreetMode === undefined) {
      defaults.discreetMode = false;
    }
    if (result.preferredLanguage === undefined) {
      defaults.preferredLanguage = 'auto';
    }
    if (result.disabledDomains === undefined) {
      defaults.disabledDomains = [];
    }

    if (Object.keys(defaults).length > 0) {
      chrome.storage.local.set(defaults);
    }
  });
});

// Listener for messages from Popup or Content script
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'getDomainStatus') {
    const domain = message.domain;
    chrome.storage.local.get(['disabledDomains'], (res) => {
      const list = res.disabledDomains || [];
      const isDisabled = list.includes(domain);
      sendResponse({ isDisabled });
    });
    return true; // Keep channel open for async response
  }

  if (message.action === 'toggleDomain') {
    const domain = message.domain;
    chrome.storage.local.get(['disabledDomains'], (res) => {
      let list = res.disabledDomains || [];
      if (list.includes(domain)) {
        list = list.filter(d => d !== domain);
      } else {
        list.push(domain);
      }
      chrome.storage.local.set({ disabledDomains: list }, () => {
        const isDisabled = list.includes(domain);
        sendResponse({ isDisabled });
      });
    });
    return true;
  }
});
