// ===== mStock Prompt Generator AI - content.js =====
// Scrapes stock data from supported financial websites

(function () {
  'use strict';

  // ===== SITE DETECTORS =====
  const detectors = {

    // mStock
    mstock: {
      match: () => location.hostname.includes('mstock.com'),
      extract: () => {
        const stock = getText('[class*="symbol"], [class*="ticker"], [class*="scrip-name"], h1') ||
          document.title.split('|')[0].trim().split(' ')[0];
        const price = getText('[class*="ltp"], [class*="last-price"], [class*="current-price"]');
        const change = getText('[class*="change"], [class*="pct-change"]');
        return { stock: cleanSymbol(stock), price: cleanPrice(price), change };
      }
    },

    // Moneycontrol
    moneycontrol: {
      match: () => location.hostname.includes('moneycontrol.com'),
      extract: () => {
        const stock = getText('#stockName, .pcstname, [class*="stock_name"], h1.pcstname') ||
          getMetaContent('og:title');
        const price = getText('#nsecp, #bsecp, .pcstname + div .Bolder, [id*="nse_ltp"]');
        const change = getText('#nsepcp, #bsepcp, [id*="nse_pcp"]');
        return { stock: cleanSymbol(stock), price: cleanPrice(price), change };
      }
    },

    // NSE India
    nseindia: {
      match: () => location.hostname.includes('nseindia.com'),
      extract: () => {
        const stock = getText('.symbol-info h1, #equityName, [class*="symbol"]') ||
          getUrlParam('symbol') || document.title.split('-')[0].trim();
        const price = getText('.ltp, [class*="last-price"], #quoteLtp');
        const change = getText('[class*="change-percent"], .pChange');
        return { stock: cleanSymbol(stock), price: cleanPrice(price), change };
      }
    },

    // BSE India
    bseindia: {
      match: () => location.hostname.includes('bseindia.com'),
      extract: () => {
        const stock = getText('.scrip-name, [class*="company-name"], h1') ||
          document.title.split('|')[0].trim();
        const price = getText('.CurRate, [class*="current-rate"]');
        const change = getText('.PriceChange, [class*="price-change"]');
        return { stock: cleanSymbol(stock), price: cleanPrice(price), change };
      }
    },

    // Screener.in
    screener: {
      match: () => location.hostname.includes('screener.in'),
      extract: () => {
        const stock = getText('h1.margin-0, .company-name h1, h1') ||
          document.title.split('|')[0].trim();
        const price = getText('.current-price, [class*="price"] .number');
        const change = getText('[class*="change"]');
        return { stock: cleanSymbol(stock), price: cleanPrice(price), change };
      }
    },

    // Tickertape
    tickertape: {
      match: () => location.hostname.includes('tickertape.in'),
      extract: () => {
        const stock = getText('[class*="ticker-symbol"], [class*="stock-symbol"], h1') ||
          document.title.split('|')[0].trim();
        const price = getText('[class*="price-value"], [class*="current-price"]');
        const change = getText('[class*="change-percent"]');
        return { stock: cleanSymbol(stock), price: cleanPrice(price), change };
      }
    },

    // TradingView
    tradingview: {
      match: () => location.hostname.includes('tradingview.com'),
      extract: () => {
        const stock = getText('[class*="symbol-"], [data-name="legend-source-title"]') ||
          document.title.split('—')[0].trim().split(' ')[0];
        const price = getText('[class*="last-price"], [class*="price-"]');
        const change = getText('[class*="change-percent"]');
        return { stock: cleanSymbol(stock), price: cleanPrice(price), change };
      }
    },

    // Zerodha Kite
    zerodha: {
      match: () => location.hostname.includes('zerodha.com') || location.hostname.includes('kite.zerodha.com'),
      extract: () => {
        const stock = getText('[class*="tradingsymbol"], [class*="instrument-name"]') ||
          document.title.split('|')[0].trim();
        const price = getText('[class*="last-price"], [class*="ltp"]');
        const change = getText('[class*="change"]');
        return { stock: cleanSymbol(stock), price: cleanPrice(price), change };
      }
    },

    // Groww
    groww: {
      match: () => location.hostname.includes('groww.in'),
      extract: () => {
        const stock = getText('[class*="stockName"], [class*="company-name"], h1') ||
          document.title.split('|')[0].trim();
        const price = getText('[class*="currentPrice"], [class*="live-price"]');
        const change = getText('[class*="percentChange"]');
        return { stock: cleanSymbol(stock), price: cleanPrice(price), change };
      }
    },

    // Smallcase
    smallcase: {
      match: () => location.hostname.includes('smallcase.com'),
      extract: () => {
        const stock = getText('[class*="security-name"], h1') ||
          document.title.split('|')[0].trim();
        const price = getText('[class*="price"]');
        const change = getText('[class*="change"]');
        return { stock: cleanSymbol(stock), price: cleanPrice(price), change };
      }
    },

    // Generic fallback
    generic: {
      match: () => true,
      extract: () => {
        // Try meta tags
        const ogTitle = getMetaContent('og:title');
        const title = document.title;

        // Try to find stock symbol patterns (e.g., NSE:RELIANCE, BSE:500325)
        const bodyText = document.body.innerText.substring(0, 5000);
        const symbolMatch = bodyText.match(/(?:NSE|BSE):\s*([A-Z]{2,15})/);
        const stock = symbolMatch ? symbolMatch[1] :
          (ogTitle || title).split(/[|\-–—]/)[0].trim().split(' ')[0].toUpperCase();

        const price = extractPriceFromPage();
        return { stock: cleanSymbol(stock), price };
      }
    }
  };

  // ===== HELPERS =====
  function getText(selector) {
    try {
      const el = document.querySelector(selector);
      return el ? el.textContent.trim() : null;
    } catch { return null; }
  }

  function getMetaContent(name) {
    const el = document.querySelector(`meta[property="${name}"], meta[name="${name}"]`);
    return el ? el.getAttribute('content') : null;
  }

  function getUrlParam(param) {
    const url = new URL(location.href);
    return url.searchParams.get(param) || url.pathname.split('/').filter(Boolean).pop();
  }

  function cleanSymbol(raw) {
    if (!raw) return null;
    // Remove common suffixes and clean up
    return raw
      .replace(/\s*\(.*?\)/g, '')
      .replace(/NSE:|BSE:/gi, '')
      .replace(/[^A-Z0-9&]/gi, ' ')
      .trim()
      .split(' ')[0]
      .toUpperCase()
      .substring(0, 20) || null;
  }

  function cleanPrice(raw) {
    if (!raw) return null;
    const match = raw.match(/[\d,]+\.?\d*/);
    return match ? match[0].replace(/,/g, '') : null;
  }

  function extractPriceFromPage() {
    // Look for price patterns in the page
    const priceSelectors = [
      '[class*="price"]', '[class*="ltp"]', '[class*="rate"]',
      '[id*="price"]', '[id*="ltp"]', '[data-price]'
    ];
    for (const sel of priceSelectors) {
      const el = document.querySelector(sel);
      if (el) {
        const text = el.textContent.trim();
        const match = text.match(/₹?\s*([\d,]+\.?\d*)/);
        if (match) return match[1].replace(/,/g, '');
      }
    }
    return null;
  }

  // ===== MAIN EXTRACTION =====
  function extractStockData() {
    for (const [name, detector] of Object.entries(detectors)) {
      if (detector.match()) {
        try {
          const data = detector.extract();
          if (data && data.stock && data.stock.length >= 2) {
            return { ...data, source: name, url: location.href };
          }
        } catch (e) {
          console.warn(`[mStock AI] ${name} detector failed:`, e);
        }
      }
    }
    return null;
  }

  // ===== MESSAGE LISTENER =====
  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.action === 'getStockData') {
      const data = extractStockData();
      sendResponse(data || { stock: null });
    }
    return true; // Keep channel open for async
  });

  // ===== AUTO-INJECT FLOATING BUTTON (optional) =====
  function injectFloatingButton() {
    if (document.getElementById('mstock-ai-fab')) return;

    const fab = document.createElement('div');
    fab.id = 'mstock-ai-fab';
    fab.innerHTML = `
      <div style="
        position: fixed;
        bottom: 24px;
        right: 24px;
        width: 48px;
        height: 48px;
        background: linear-gradient(135deg, #1a56db, #1341b0);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        box-shadow: 0 4px 16px rgba(26,86,219,0.4);
        z-index: 999999;
        transition: transform 0.2s ease, box-shadow 0.2s ease;
        title: 'mStock Prompt Generator AI';
      " id="mstock-ai-fab-btn">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path d="M3 3v18h18" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
          <path d="M7 16l4-4 4 4 4-8" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
    `;

    const btn = fab.querySelector('#mstock-ai-fab-btn');
    btn.addEventListener('mouseenter', () => {
      btn.style.transform = 'scale(1.1)';
      btn.style.boxShadow = '0 6px 20px rgba(26,86,219,0.5)';
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'scale(1)';
      btn.style.boxShadow = '0 4px 16px rgba(26,86,219,0.4)';
    });
    btn.addEventListener('click', () => {
      chrome.runtime.sendMessage({ action: 'openPopup' });
    });

    document.body.appendChild(fab);
  }

  // Inject FAB on stock pages
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectFloatingButton);
  } else {
    injectFloatingButton();
  }

})();
