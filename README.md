# 📊 mStock Prompt Generator AI

> A powerful Chrome Extension that generates tailored AI prompts for Indian stock market analysis — built for traders, investors, and researchers.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![Manifest](https://img.shields.io/badge/manifest-v3-green)
![License](https://img.shields.io/badge/license-MIT-orange)

---

## ✨ Features

| Feature | Description |
|---|---|
| 🤖 **Multi-AI Support** | Generate prompts for ChatGPT, Gemini, Claude & Perplexity |
| 📊 **Auto-Detection** | Automatically detects stock symbol & price from financial pages |
| ⚡ **8 Analysis Types** | Fundamental, Technical, Sentiment, Comparison, Risk, Portfolio |
| 📋 **Templates Library** | 8 pre-built templates for common analysis scenarios |
| 🇮🇳 **India-Focused** | Built for NSE/BSE stocks with Hindi & Hinglish prompt support |
| 💾 **History & Save** | Save up to 50 prompts and reload them anytime |
| 🖱️ **Context Menu** | Right-click any stock name to generate a prompt instantly |
| ⚙️ **Customizable** | Adjust detail level, language, default AI platform |

---

## 🌐 Supported Websites

The extension auto-detects stock data from:

- **mStock** (mstock.com)
- **Moneycontrol** (moneycontrol.com)
- **NSE India** (nseindia.com)
- **BSE India** (bseindia.com)
- **Screener.in** (screener.in)
- **Tickertape** (tickertape.in)
- **TradingView** (tradingview.com)
- **Zerodha Kite** (kite.zerodha.com)
- **Groww** (groww.in)
- **Smallcase** (smallcase.com)

---

## 🚀 Installation

### Method 1: Load Unpacked (Developer Mode)

1. Clone or download this repository
2. Open Chrome and go to `chrome://extensions/`
3. Enable **Developer Mode** (toggle in top-right)
4. Click **"Load unpacked"**
5. Select the project folder
6. The extension icon will appear in your toolbar ✅

### Method 2: Chrome Web Store
*(Coming soon)*

---

## 📖 How to Use

### Basic Usage
1. Visit any supported stock website (e.g., Screener.in, Moneycontrol)
2. Click the **mStock AI** icon in your Chrome toolbar
3. The stock symbol will be **auto-detected** from the page
4. Configure your analysis preferences:
   - **Analysis Type**: Fundamental / Technical / Sentiment / etc.
   - **Time Horizon**: Short / Medium / Long
   - **Investor Profile**: Retail / Trader / Value / Growth / etc.
   - **Focus Areas**: Price Action, Financials, FII/DII, Options, etc.
   - **AI Platform**: ChatGPT / Gemini / Claude / Perplexity
5. Click **"Generate AI Prompt"**
6. Copy the prompt and paste it into your AI platform

### Using Templates
1. Click the **Templates** tab
2. Browse or search pre-built templates
3. Click any template to apply its settings
4. Switch to Generator tab and generate your prompt

### Context Menu
- **Right-click** any selected stock name on a webpage
- Select **"Generate AI Prompt for [stock]"**
- The extension popup opens with the stock pre-filled

---

## 🎯 Analysis Types

| Type | Best For |
|---|---|
| **Fundamental** | Long-term investors, value analysis, financial health |
| **Technical** | Traders, chart patterns, entry/exit points |
| **Sentiment** | News-driven trades, FII/DII tracking |
| **Comparison** | Peer analysis, sector benchmarking |
| **Risk** | Risk assessment, portfolio protection |
| **Portfolio** | Portfolio fit, allocation strategy |

---

## 📋 Pre-built Templates

1. **Deep Fundamental Analysis** — Comprehensive financial deep-dive
2. **Swing Trade Setup** — Entry, exit, stop-loss for swing trades
3. **Earnings Preview** — Pre-results analysis and expectations
4. **FII/DII Flow Analysis** — Institutional activity tracking
5. **Options Strategy Builder** — Options chain and strategy building
6. **Sector Peer Comparison** — Compare against industry peers
7. **Portfolio Fit Analysis** — Evaluate portfolio compatibility
8. **News & Sentiment Scan** — News and social sentiment analysis

---

## ⚙️ Settings

| Setting | Options |
|---|---|
| Default AI Platform | ChatGPT / Gemini / Claude / Perplexity |
| Prompt Language | English / Hindi / Hinglish |
| Detail Level | Brief / Standard / Detailed |
| Auto-detect Stock | On / Off |
| Include Disclaimer | On / Off |

---

## 🏗️ Project Structure

```
mstock-prompt-generator/
├── manifest.json          # Chrome Extension Manifest V3
├── popup.html             # Extension popup UI
├── popup.css              # Popup styles
├── popup.js               # Popup logic & prompt generation
├── content.js             # Content script (stock detection)
├── background.js          # Service worker (background tasks)
├── welcome.html           # First-install welcome page
├── icons/
│   ├── icon16.png
│   ├── icon32.png
│   ├── icon48.png
│   └── icon128.png
└── README.md
```

---

## 🔒 Permissions

| Permission | Reason |
|---|---|
| `activeTab` | Read current tab URL for stock detection |
| `storage` | Save settings and prompt history |
| `clipboardWrite` | Copy generated prompts to clipboard |
| `scripting` | Inject content script for stock detection |
| `contextMenus` | Right-click menu for quick prompt generation |

---

## 🛠️ Development

```bash
# Clone the repo
git clone https://github.com/yourusername/mstock-prompt-generator-ai.git

# Load in Chrome
# 1. Go to chrome://extensions/
# 2. Enable Developer Mode
# 3. Click "Load unpacked" → select this folder
```

---

## 📝 Sample Generated Prompt

```
You are an expert Indian stock market analyst with 15+ years of experience.

## Task: Fundamental Analysis for RELIANCE

**Stock/Company:** RELIANCE (NSE/BSE listed Indian equity)
**Analysis Type:** Fundamental Analysis
**Investment Horizon:** long-term (6 months and beyond)
**Investor Profile:** value investor
**Focus Areas:** financial statements, valuation metrics, sector trends

---

Please provide a comprehensive fundamental analysis covering the following:

### 1. Company Overview & Business Model
- Core business segments and revenue streams
- Competitive moat and market position
...
```

---

## 📄 License

MIT License — see [LICENSE](LICENSE) for details.

---

## 🙏 Acknowledgments

Built with ❤️ for the Indian stock market community. Supports NSE/BSE listed equities.

> ⚠️ **Disclaimer**: This extension generates prompts for AI analysis tools. It does not provide financial advice. Always consult a SEBI-registered financial advisor before making investment decisions.
