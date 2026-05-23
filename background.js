// ===== mStock Prompt Generator AI - background.js =====
// Service Worker (Manifest V3)

// ===== INSTALL / UPDATE =====
chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason === 'install') {
    // Set default settings on first install
    chrome.storage.local.set({
      mstock_settings: {
        defaultAI: 'chatgpt',
        language: 'english',
        detailLevel: 2,
        autoDetect: true,
        disclaimer: true
      },
      mstock_history: []
    });

    // Open welcome page
    chrome.tabs.create({
      url: chrome.runtime.getURL('welcome.html')
    });
  }

  if (details.reason === 'update') {
    console.log('[mStock AI] Extension updated to version', chrome.runtime.getManifest().version);
  }
});

// ===== MESSAGE HANDLER =====
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  switch (message.action) {

    case 'openPopup':
      // Triggered by FAB button in content script
      chrome.action.openPopup().catch(() => {
        // Fallback: open popup in a new tab
        chrome.tabs.create({ url: chrome.runtime.getURL('popup.html') });
      });
      break;

    case 'copyToClipboard':
      // Copy text via background (for content scripts)
      handleClipboardCopy(message.text, sendResponse);
      return true;

    case 'getSettings':
      chrome.storage.local.get(['mstock_settings'], (result) => {
        sendResponse(result.mstock_settings || {});
      });
      return true;

    case 'saveHistory':
      saveToHistory(message.entry, sendResponse);
      return true;

    case 'getHistory':
      chrome.storage.local.get(['mstock_history'], (result) => {
        sendResponse(result.mstock_history || []);
      });
      return true;

    case 'clearHistory':
      chrome.storage.local.set({ mstock_history: [] }, () => {
        sendResponse({ success: true });
      });
      return true;

    case 'openAI':
      openAIPlatform(message.platform, message.prompt);
      break;

    default:
      break;
  }
});

// ===== CLIPBOARD HELPER =====
async function handleClipboardCopy(text, sendResponse) {
  try {
    // Use offscreen document for clipboard in MV3
    await chrome.offscreen.createDocument({
      url: 'offscreen.html',
      reasons: ['CLIPBOARD'],
      justification: 'Copy generated prompt to clipboard'
    }).catch(() => {}); // May already exist

    await chrome.runtime.sendMessage({
      action: 'copyOffscreen',
      text
    });
    sendResponse({ success: true });
  } catch (e) {
    sendResponse({ success: false, error: e.message });
  }
}

// ===== HISTORY MANAGEMENT =====
function saveToHistory(entry, sendResponse) {
  chrome.storage.local.get(['mstock_history'], (result) => {
    let history = result.mstock_history || [];
    history.unshift({
      ...entry,
      id: Date.now(),
      date: new Date().toLocaleDateString('en-IN', {
        day: '2-digit', month: 'short', year: 'numeric'
      })
    });
    // Keep max 50 entries
    if (history.length > 50) history = history.slice(0, 50);
    chrome.storage.local.set({ mstock_history: history }, () => {
      sendResponse({ success: true, count: history.length });
    });
  });
}

// ===== OPEN AI PLATFORM =====
function openAIPlatform(platform, prompt) {
  const urls = {
    chatgpt: 'https://chat.openai.com/',
    gemini: 'https://gemini.google.com/',
    claude: 'https://claude.ai/',
    perplexity: 'https://www.perplexity.ai/'
  };

  const url = urls[platform] || urls.chatgpt;
  chrome.tabs.create({ url }, (tab) => {
    // Store prompt temporarily to auto-paste (if supported)
    if (prompt) {
      chrome.storage.session.set({ pending_prompt: prompt, pending_platform: platform });
    }
  });
}

// ===== CONTEXT MENU =====
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: 'mstock-generate',
    title: 'Generate AI Prompt for "%s"',
    contexts: ['selection']
  });

  chrome.contextMenus.create({
    id: 'mstock-analyze-page',
    title: 'Analyze this stock page with AI',
    contexts: ['page']
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === 'mstock-generate') {
    // Store selected text and open popup
    chrome.storage.session.set({
      context_menu_stock: info.selectionText.trim().toUpperCase()
    }, () => {
      chrome.action.openPopup().catch(() => {
        chrome.tabs.create({ url: chrome.runtime.getURL('popup.html') });
      });
    });
  }

  if (info.menuItemId === 'mstock-analyze-page') {
    chrome.tabs.sendMessage(tab.id, { action: 'getStockData' }, (response) => {
      if (response && response.stock) {
        chrome.storage.session.set({ context_menu_stock: response.stock }, () => {
          chrome.action.openPopup().catch(() => {
            chrome.tabs.create({ url: chrome.runtime.getURL('popup.html') });
          });
        });
      }
    });
  }
});

// ===== BADGE MANAGEMENT =====
function updateBadge(text, color = '#1a56db') {
  chrome.action.setBadgeText({ text });
  chrome.action.setBadgeBackgroundColor({ color });
}

// Clear badge when popup opens
chrome.action.onClicked.addListener(() => {
  updateBadge('');
});

// ===== ALARM FOR PERIODIC CLEANUP =====
chrome.alarms.create('cleanup', { periodInMinutes: 60 * 24 }); // Daily

chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === 'cleanup') {
    // Clean up old session data
    chrome.storage.session.clear();
  }
});
