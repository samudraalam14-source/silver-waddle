// ===== mStock Prompt Generator AI - popup.js =====

// ===== TEMPLATES DATA =====
const TEMPLATES = [
  {
    id: 'fundamental_deep',
    name: 'Deep Fundamental Analysis',
    badge: 'Popular',
    desc: 'Comprehensive fundamental analysis covering financials, valuation, and growth prospects.',
    tags: ['Fundamental', 'Long-term', 'Value'],
    analysisType: 'fundamental',
    timeHorizon: 'long',
    focusAreas: ['financials', 'pe_ratio', 'sector'],
    prompt: (stock, profile, context, lang) => buildPrompt({
      stock, profile, context, lang,
      analysisType: 'fundamental',
      timeHorizon: 'long',
      focusAreas: ['financials', 'pe_ratio', 'sector'],
      aiPlatform: 'chatgpt',
      detailLevel: 3
    })
  },
  {
    id: 'technical_swing',
    name: 'Swing Trade Setup',
    badge: 'Trader',
    desc: 'Identify swing trade opportunities with entry, exit, and stop-loss levels.',
    tags: ['Technical', 'Swing', 'Short-term'],
    analysisType: 'technical',
    timeHorizon: 'short',
    focusAreas: ['price_action', 'volume'],
    prompt: null
  },
  {
    id: 'earnings_preview',
    name: 'Earnings Preview',
    badge: 'Events',
    desc: 'Pre-earnings analysis with expectations, historical performance, and market reaction.',
    tags: ['Fundamental', 'Events', 'Medium-term'],
    analysisType: 'fundamental',
    timeHorizon: 'medium',
    focusAreas: ['financials', 'news'],
    prompt: null
  },
  {
    id: 'fii_dii_analysis',
    name: 'FII/DII Flow Analysis',
    badge: 'Institutional',
    desc: 'Analyze institutional buying/selling patterns and their impact on stock price.',
    tags: ['Institutional', 'Sentiment', 'Technical'],
    analysisType: 'sentiment',
    timeHorizon: 'medium',
    focusAreas: ['fii_dii', 'volume'],
    prompt: null
  },
  {
    id: 'options_strategy',
    name: 'Options Strategy Builder',
    badge: 'Advanced',
    desc: 'Build options strategies based on market outlook, IV, and risk tolerance.',
    tags: ['Options', 'Derivatives', 'Risk'],
    analysisType: 'risk',
    timeHorizon: 'short',
    focusAreas: ['options', 'price_action'],
    prompt: null
  },
  {
    id: 'sector_comparison',
    name: 'Sector Peer Comparison',
    badge: 'Research',
    desc: 'Compare stock against sector peers on key financial and valuation metrics.',
    tags: ['Comparison', 'Sector', 'Fundamental'],
    analysisType: 'comparison',
    timeHorizon: 'long',
    focusAreas: ['sector', 'pe_ratio', 'financials'],
    prompt: null
  },
  {
    id: 'portfolio_fit',
    name: 'Portfolio Fit Analysis',
    badge: 'Portfolio',
    desc: 'Evaluate if a stock fits your portfolio based on diversification and risk.',
    tags: ['Portfolio', 'Risk', 'Long-term'],
    analysisType: 'portfolio',
    timeHorizon: 'long',
    focusAreas: ['financials', 'sector'],
    prompt: null
  },
  {
    id: 'news_sentiment',
    name: 'News & Sentiment Scan',
    badge: 'Sentiment',
    desc: 'Analyze recent news, social sentiment, and market buzz around a stock.',
    tags: ['Sentiment', 'News', 'Short-term'],
    analysisType: 'sentiment',
    timeHorizon: 'short',
    focusAreas: ['news', 'fii_dii'],
    prompt: null
  }
];

// ===== AI PLATFORM URLS =====
const AI_URLS = {
  chatgpt: 'https://chat.openai.com/',
  gemini: 'https://gemini.google.com/',
  claude: 'https://claude.ai/',
  perplexity: 'https://www.perplexity.ai/'
};

// ===== STATE =====
let state = {
  stockSymbol: '',
  analysisType: 'fundamental',
  timeHorizon: 'short',
  investorProfile: 'retail',
  focusAreas: [],
  aiPlatform: 'chatgpt',
  additionalContext: '',
  generatedPrompt: '',
  detectedStock: null,
  settings: {
    defaultAI: 'chatgpt',
    language: 'english',
    detailLevel: 2,
    autoDetect: true,
    disclaimer: true
  }
};

// ===== PROMPT BUILDER =====
function buildPrompt(opts) {
  const {
    stock, analysisType, timeHorizon, investorProfile,
    focusAreas, aiPlatform, additionalContext, detailLevel, language, disclaimer
  } = opts;

  const stockName = stock || '[STOCK SYMBOL]';
  const lang = language || 'english';
  const detail = detailLevel || 2;
  const addDisclaimer = disclaimer !== false;

  const analysisLabels = {
    fundamental: 'Fundamental Analysis',
    technical: 'Technical Analysis',
    sentiment: 'Market Sentiment Analysis',
    comparison: 'Peer Comparison Analysis',
    risk: 'Risk Assessment',
    portfolio: 'Portfolio Fit Analysis'
  };

  const horizonLabels = {
    short: 'short-term (1–7 days)',
    medium: 'medium-term (1–3 months)',
    long: 'long-term (6 months and beyond)'
  };

  const profileLabels = {
    retail: 'retail investor',
    trader: 'active day trader',
    swing: 'swing trader',
    value: 'value investor',
    growth: 'growth investor',
    dividend: 'dividend-focused investor',
    institutional: 'institutional investor'
  };

  const focusLabels = {
    price_action: 'price action and chart patterns',
    financials: 'financial statements (P&L, balance sheet, cash flow)',
    news: 'recent news, events, and announcements',
    sector: 'sector trends and industry dynamics',
    fii_dii: 'FII/DII institutional flow data',
    options: 'options chain and derivatives data',
    pe_ratio: 'valuation metrics (P/E, P/B, EV/EBITDA)',
    volume: 'volume analysis and delivery percentage'
  };

  const aiPersona = {
    chatgpt: 'You are an expert Indian stock market analyst with 15+ years of experience.',
    gemini: 'Act as a seasoned Indian equity research analyst with deep market knowledge.',
    claude: 'You are a meticulous Indian stock market expert with expertise in equity research.',
    perplexity: 'Search and analyze the latest data for the following Indian stock market query:'
  };

  const persona = aiPersona[aiPlatform] || aiPersona.chatgpt;
  const analysisLabel = analysisLabels[analysisType] || 'Analysis';
  const horizonLabel = horizonLabels[timeHorizon] || 'medium-term';
  const profileLabel = profileLabels[investorProfile] || 'retail investor';
  const focusText = focusAreas && focusAreas.length > 0
    ? focusAreas.map(f => focusLabels[f] || f).join(', ')
    : 'overall market performance';

  let prompt = '';

  if (lang === 'hindi') {
    prompt = buildHindiPrompt(stockName, analysisLabel, horizonLabel, profileLabel, focusText, additionalContext, detail, addDisclaimer);
  } else if (lang === 'hinglish') {
    prompt = buildHinglishPrompt(stockName, analysisLabel, horizonLabel, profileLabel, focusText, additionalContext, detail, addDisclaimer);
  } else {
    prompt = buildEnglishPrompt(persona, stockName, analysisType, analysisLabel, horizonLabel, profileLabel, focusText, additionalContext, detail, addDisclaimer, aiPlatform);
  }

  return prompt;
}

function buildEnglishPrompt(persona, stock, analysisType, analysisLabel, horizon, profile, focus, context, detail, disclaimer, platform) {
  const sections = getSections(analysisType, detail);

  let prompt = `${persona}\n\n`;
  prompt += `## Task: ${analysisLabel} for ${stock}\n\n`;
  prompt += `**Stock/Company:** ${stock} (NSE/BSE listed Indian equity)\n`;
  prompt += `**Analysis Type:** ${analysisLabel}\n`;
  prompt += `**Investment Horizon:** ${horizon}\n`;
  prompt += `**Investor Profile:** ${profile}\n`;
  prompt += `**Focus Areas:** ${focus}\n\n`;

  prompt += `---\n\n`;
  prompt += `Please provide a comprehensive ${analysisLabel.toLowerCase()} covering the following:\n\n`;

  sections.forEach((section, i) => {
    prompt += `### ${i + 1}. ${section.title}\n`;
    section.points.forEach(p => { prompt += `- ${p}\n`; });
    prompt += '\n';
  });

  if (context && context.trim()) {
    prompt += `### Additional Requirements\n`;
    prompt += `${context.trim()}\n\n`;
  }

  if (detail >= 2) {
    prompt += `---\n\n`;
    prompt += `**Output Format:**\n`;
    prompt += `- Use clear headings and bullet points\n`;
    prompt += `- Include specific numbers, percentages, and data points where available\n`;
    prompt += `- Provide actionable insights with clear buy/hold/sell recommendation\n`;
    prompt += `- Rate confidence level (High/Medium/Low) for each key insight\n`;
    if (platform === 'perplexity') {
      prompt += `- Include sources and citations for all data points\n`;
    }
    prompt += '\n';
  }

  if (disclaimer) {
    prompt += `*Note: This analysis is for educational and research purposes only. Please consult a SEBI-registered financial advisor before making investment decisions. Past performance is not indicative of future results.*`;
  }

  return prompt;
}

function buildHindiPrompt(stock, analysisLabel, horizon, profile, focus, context, detail, disclaimer) {
  let prompt = `आप एक अनुभवी भारतीय शेयर बाजार विश्लेषक हैं।\n\n`;
  prompt += `## कार्य: ${stock} का ${analysisLabel}\n\n`;
  prompt += `**शेयर/कंपनी:** ${stock}\n`;
  prompt += `**विश्लेषण प्रकार:** ${analysisLabel}\n`;
  prompt += `**निवेश अवधि:** ${horizon}\n`;
  prompt += `**निवेशक प्रोफाइल:** ${profile}\n`;
  prompt += `**फोकस क्षेत्र:** ${focus}\n\n`;
  prompt += `कृपया निम्नलिखित बिंदुओं पर विस्तृत विश्लेषण प्रदान करें:\n\n`;
  prompt += `1. **वर्तमान स्थिति** - शेयर की मौजूदा स्थिति और प्रदर्शन\n`;
  prompt += `2. **वित्तीय स्वास्थ्य** - कंपनी के वित्तीय आंकड़े और अनुपात\n`;
  prompt += `3. **बाजार रुझान** - सेक्टर और बाजार के रुझान\n`;
  prompt += `4. **जोखिम कारक** - मुख्य जोखिम और चुनौतियां\n`;
  prompt += `5. **निवेश सिफारिश** - खरीदें/रखें/बेचें और लक्ष्य मूल्य\n\n`;
  if (context) prompt += `**अतिरिक्त जानकारी:** ${context}\n\n`;
  if (disclaimer) prompt += `*नोट: यह विश्लेषण केवल शैक्षिक उद्देश्यों के लिए है। निवेश से पहले SEBI-पंजीकृत वित्तीय सलाहकार से परामर्श लें।*`;
  return prompt;
}

function buildHinglishPrompt(stock, analysisLabel, horizon, profile, focus, context, detail, disclaimer) {
  let prompt = `Aap ek expert Indian stock market analyst hain.\n\n`;
  prompt += `## Task: ${stock} ka ${analysisLabel}\n\n`;
  prompt += `**Stock:** ${stock} | **Analysis:** ${analysisLabel} | **Horizon:** ${horizon}\n\n`;
  prompt += `Please in detail batao:\n\n`;
  prompt += `1. **Current Status** - ${stock} abhi kahan hai aur kya chal raha hai\n`;
  prompt += `2. **Financials** - Company ke numbers kaisa hai - revenue, profit, debt\n`;
  prompt += `3. **Technical Picture** - Chart pe kya dikh raha hai, support/resistance\n`;
  prompt += `4. **Risks** - Kya kya risks hain is stock mein\n`;
  prompt += `5. **Recommendation** - Buy/Hold/Sell aur target price kya hona chahiye\n\n`;
  if (context) prompt += `**Extra Context:** ${context}\n\n`;
  if (disclaimer) prompt += `*Disclaimer: Yeh analysis sirf educational purpose ke liye hai. Investment se pehle SEBI-registered advisor se milein.*`;
  return prompt;
}

function getSections(analysisType, detail) {
  const allSections = {
    fundamental: [
      {
        title: 'Company Overview & Business Model',
        points: ['Core business segments and revenue streams', 'Competitive moat and market position', 'Management quality and corporate governance', 'Recent strategic initiatives and expansion plans']
      },
      {
        title: 'Financial Performance',
        points: ['Revenue growth (YoY and QoQ trends)', 'EBITDA margins and net profit margins', 'Return on Equity (ROE) and Return on Capital Employed (ROCE)', 'Debt-to-equity ratio and interest coverage', 'Free cash flow generation']
      },
      {
        title: 'Valuation Analysis',
        points: ['Current P/E vs historical average and sector P/E', 'Price-to-Book (P/B) ratio analysis', 'EV/EBITDA comparison with peers', 'Dividend yield and payout ratio', 'DCF-based intrinsic value estimate']
      },
      {
        title: 'Growth Catalysts & Risks',
        points: ['Key growth drivers for next 12-24 months', 'Upcoming product launches or capacity expansion', 'Regulatory risks and policy changes', 'Competition and market share threats', 'Macro-economic sensitivity']
      },
      {
        title: 'Investment Recommendation',
        points: ['Buy/Hold/Sell recommendation with rationale', '12-month target price with upside/downside %', 'Key triggers to watch', 'Stop-loss levels for risk management']
      }
    ],
    technical: [
      {
        title: 'Price Action & Trend Analysis',
        points: ['Current trend (uptrend/downtrend/sideways)', 'Key support and resistance levels', 'Chart pattern identification (head & shoulders, cup & handle, etc.)', '52-week high/low analysis']
      },
      {
        title: 'Technical Indicators',
        points: ['RSI (14-day) - overbought/oversold status', 'MACD signal and histogram analysis', 'Moving averages (20, 50, 200 DMA) crossovers', 'Bollinger Bands position', 'Stochastic oscillator reading']
      },
      {
        title: 'Volume Analysis',
        points: ['Volume trend vs price movement', 'Delivery percentage analysis', 'Unusual volume spikes and their significance', 'OBV (On-Balance Volume) trend']
      },
      {
        title: 'Trade Setup',
        points: ['Entry price range with justification', 'Target levels (T1, T2, T3)', 'Stop-loss placement', 'Risk-reward ratio calculation', 'Suggested position sizing']
      }
    ],
    sentiment: [
      {
        title: 'News & Event Analysis',
        points: ['Recent significant news and announcements', 'Upcoming corporate events (results, AGM, dividends)', 'Regulatory filings and insider activity', 'Analyst upgrades/downgrades']
      },
      {
        title: 'Institutional Activity',
        points: ['FII net buying/selling trend (last 30 days)', 'DII activity and mutual fund holdings change', 'Promoter shareholding changes', 'Bulk/block deal activity']
      },
      {
        title: 'Market Sentiment Indicators',
        points: ['Put-Call Ratio (PCR) analysis', 'Short interest and short covering potential', 'Social media and news sentiment score', 'Retail investor participation trend']
      },
      {
        title: 'Sentiment-Based Outlook',
        points: ['Overall sentiment score (Bullish/Neutral/Bearish)', 'Key sentiment drivers', 'Contrarian opportunities if any', 'Short-term price impact assessment']
      }
    ],
    comparison: [
      {
        title: 'Peer Group Identification',
        points: ['List of direct competitors in the same sector', 'Market cap comparison', 'Business model similarities and differences']
      },
      {
        title: 'Financial Metrics Comparison',
        points: ['Revenue growth comparison (3-year CAGR)', 'Profitability margins comparison', 'Return ratios (ROE, ROCE, ROA)', 'Debt levels and leverage comparison']
      },
      {
        title: 'Valuation Comparison',
        points: ['P/E ratio vs peers', 'P/B ratio vs peers', 'EV/EBITDA vs peers', 'Dividend yield comparison', 'Premium/discount justification']
      },
      {
        title: 'Competitive Positioning',
        points: ['Market share trends', 'Operational efficiency comparison', 'Innovation and R&D investment', 'Best-in-class pick with rationale']
      }
    ],
    risk: [
      {
        title: 'Business Risk Assessment',
        points: ['Industry cyclicality and economic sensitivity', 'Customer concentration risk', 'Supply chain vulnerabilities', 'Technology disruption risk']
      },
      {
        title: 'Financial Risk Analysis',
        points: ['Debt sustainability and refinancing risk', 'Working capital management', 'Currency and commodity exposure', 'Contingent liabilities']
      },
      {
        title: 'Market & Regulatory Risk',
        points: ['Regulatory changes impacting the business', 'ESG and compliance risks', 'Geopolitical exposure', 'Litigation and legal risks']
      },
      {
        title: 'Risk-Adjusted Return',
        points: ['Beta and volatility analysis', 'Sharpe ratio estimate', 'Maximum drawdown potential', 'Risk mitigation strategies']
      }
    ],
    portfolio: [
      {
        title: 'Portfolio Fit Assessment',
        points: ['Correlation with existing portfolio holdings', 'Sector diversification impact', 'Market cap diversification', 'Geographic exposure']
      },
      {
        title: 'Risk-Return Profile',
        points: ['Expected return vs portfolio benchmark', 'Volatility contribution', 'Beta impact on portfolio', 'Sharpe ratio improvement potential']
      },
      {
        title: 'Allocation Recommendation',
        points: ['Suggested portfolio weight (%)', 'Accumulation strategy (lump sum vs SIP)', 'Rebalancing triggers', 'Exit criteria']
      }
    ]
  };

  const sections = allSections[analysisType] || allSections.fundamental;
  if (detail === 1) return sections.slice(0, 2);
  if (detail === 2) return sections.slice(0, Math.ceil(sections.length * 0.7));
  return sections;
}

// ===== DOM HELPERS =====
function $(id) { return document.getElementById(id); }
function showToast(msg, type = '') {
  const toast = $('toast');
  toast.textContent = msg;
  toast.className = `toast show ${type}`;
  setTimeout(() => { toast.className = 'toast'; }, 2500);
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', async () => {
  await loadSettings();
  await loadHistory();
  setupTabs();
  setupChips();
  setupAIPlatform();
  setupButtons();
  renderTemplates();
  renderHistory();
  detectStockFromPage();
});

// ===== SETTINGS =====
async function loadSettings() {
  return new Promise(resolve => {
    chrome.storage.local.get(['mstock_settings'], (result) => {
      if (result.mstock_settings) {
        state.settings = { ...state.settings, ...result.mstock_settings };
      }
      applySettings();
      resolve();
    });
  });
}

function applySettings() {
  const s = state.settings;
  $('settingDefaultAI').value = s.defaultAI;
  $('settingLanguage').value = s.language;
  $('settingDetailLevel').value = s.detailLevel;
  $('settingAutoDetect').checked = s.autoDetect;
  $('settingDisclaimer').checked = s.disclaimer;

  // Apply default AI platform
  state.aiPlatform = s.defaultAI;
  document.querySelectorAll('.ai-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.value === s.defaultAI);
  });
}

function saveSettings() {
  state.settings = {
    defaultAI: $('settingDefaultAI').value,
    language: $('settingLanguage').value,
    detailLevel: parseInt($('settingDetailLevel').value),
    autoDetect: $('settingAutoDetect').checked,
    disclaimer: $('settingDisclaimer').checked
  };
  chrome.storage.local.set({ mstock_settings: state.settings }, () => {
    showToast('Settings saved!', 'success');
    $('settingsPanel').style.display = 'none';
  });
}

// ===== HISTORY =====
let history = [];

async function loadHistory() {
  return new Promise(resolve => {
    chrome.storage.local.get(['mstock_history'], (result) => {
      history = result.mstock_history || [];
      resolve();
    });
  });
}

function saveToHistory(prompt, meta) {
  const entry = {
    id: Date.now(),
    stock: meta.stock || 'Unknown',
    analysisType: meta.analysisType,
    aiPlatform: meta.aiPlatform,
    prompt,
    date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
  };
  history.unshift(entry);
  if (history.length > 50) history = history.slice(0, 50);
  chrome.storage.local.set({ mstock_history: history }, () => {
    renderHistory();
    showToast('Saved to history!', 'success');
  });
}

function renderHistory() {
  const list = $('historyList');
  const count = $('historyCount');
  count.textContent = `${history.length} saved prompt${history.length !== 1 ? 's' : ''}`;

  if (history.length === 0) {
    list.innerHTML = `
      <div class="history-empty">
        <div class="history-empty-icon">📋</div>
        <p>No saved prompts yet.<br>Generate and save prompts to see them here.</p>
      </div>`;
    return;
  }

  list.innerHTML = history.map(entry => `
    <div class="history-card" data-id="${entry.id}">
      <div class="history-card-header">
        <span class="history-stock">${entry.stock}</span>
        <span class="history-date">${entry.date}</span>
      </div>
      <div class="history-preview">${entry.prompt.substring(0, 120)}...</div>
      <div class="history-actions">
        <button class="btn-icon-sm" onclick="copyHistoryPrompt(${entry.id})">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
          Copy
        </button>
        <button class="btn-icon-sm" onclick="loadHistoryPrompt(${entry.id})">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 4v6h6"/><path d="M3.51 15a9 9 0 1 0 .49-4.5"/></svg>
          Load
        </button>
        <button class="btn-icon-sm" onclick="deleteHistoryEntry(${entry.id})" style="color:#ef4444">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/></svg>
          Delete
        </button>
      </div>
    </div>
  `).join('');
}

window.copyHistoryPrompt = (id) => {
  const entry = history.find(h => h.id === id);
  if (entry) {
    navigator.clipboard.writeText(entry.prompt).then(() => showToast('Copied!', 'success'));
  }
};

window.loadHistoryPrompt = (id) => {
  const entry = history.find(h => h.id === id);
  if (entry) {
    $('stockSymbol').value = entry.stock;
    state.generatedPrompt = entry.prompt;
    showOutput(entry.prompt, entry);
    switchTab('generator');
    showToast('Prompt loaded!', 'success');
  }
};

window.deleteHistoryEntry = (id) => {
  history = history.filter(h => h.id !== id);
  chrome.storage.local.set({ mstock_history: history }, () => {
    renderHistory();
    showToast('Deleted');
  });
};

// ===== TEMPLATES =====
function renderTemplates() {
  const list = $('templatesList');
  const search = $('templateSearch').value.toLowerCase();
  const filtered = TEMPLATES.filter(t =>
    t.name.toLowerCase().includes(search) ||
    t.desc.toLowerCase().includes(search) ||
    t.tags.some(tag => tag.toLowerCase().includes(search))
  );

  if (filtered.length === 0) {
    list.innerHTML = `<div class="templates-empty"><div class="templates-empty-icon">🔍</div><p>No templates found.</p></div>`;
    return;
  }

  list.innerHTML = filtered.map(t => `
    <div class="template-card" onclick="useTemplate('${t.id}')">
      <div class="template-card-header">
        <span class="template-name">${t.name}</span>
        <span class="template-badge">${t.badge}</span>
      </div>
      <div class="template-desc">${t.desc}</div>
      <div class="template-tags">
        ${t.tags.map(tag => `<span class="template-tag">${tag}</span>`).join('')}
      </div>
    </div>
  `).join('');
}

window.useTemplate = (id) => {
  const template = TEMPLATES.find(t => t.id === id);
  if (!template) return;

  // Apply template settings
  state.analysisType = template.analysisType;
  state.timeHorizon = template.timeHorizon;
  state.focusAreas = [...template.focusAreas];

  // Update UI chips
  document.querySelectorAll('#analysisType .chip').forEach(c => {
    c.classList.toggle('active', c.dataset.value === template.analysisType);
  });
  document.querySelectorAll('#timeHorizon .chip').forEach(c => {
    c.classList.toggle('active', c.dataset.value === template.timeHorizon);
  });
  document.querySelectorAll('#focusAreas .chip').forEach(c => {
    c.classList.toggle('active', template.focusAreas.includes(c.dataset.value));
  });

  switchTab('generator');
  showToast(`Template "${template.name}" applied!`, 'success');
};

// ===== TABS =====
function setupTabs() {
  document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => switchTab(tab.dataset.tab));
  });
}

function switchTab(tabId) {
  document.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t.dataset.tab === tabId));
  document.querySelectorAll('.tab-content').forEach(c => c.classList.toggle('active', c.id === `tab-${tabId}`));
}

// ===== CHIPS =====
function setupChips() {
  // Single-select chips
  ['analysisType', 'timeHorizon'].forEach(groupId => {
    document.querySelectorAll(`#${groupId} .chip`).forEach(chip => {
      chip.addEventListener('click', () => {
        document.querySelectorAll(`#${groupId} .chip`).forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        if (groupId === 'analysisType') state.analysisType = chip.dataset.value;
        if (groupId === 'timeHorizon') state.timeHorizon = chip.dataset.value;
      });
    });
  });

  // Multi-select chips
  document.querySelectorAll('#focusAreas .chip').forEach(chip => {
    chip.addEventListener('click', () => {
      chip.classList.toggle('active');
      const val = chip.dataset.value;
      if (chip.classList.contains('active')) {
        if (!state.focusAreas.includes(val)) state.focusAreas.push(val);
      } else {
        state.focusAreas = state.focusAreas.filter(f => f !== val);
      }
    });
  });
}

// ===== AI PLATFORM =====
function setupAIPlatform() {
  document.querySelectorAll('.ai-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.ai-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.aiPlatform = btn.dataset.value;
    });
  });
}

// ===== BUTTONS =====
function setupButtons() {
  $('btnGenerate').addEventListener('click', generatePrompt);
  $('btnCopy').addEventListener('click', copyPrompt);
  $('btnOpenAI').addEventListener('click', openInAI);
  $('btnSave').addEventListener('click', () => {
    if (state.generatedPrompt) {
      saveToHistory(state.generatedPrompt, {
        stock: state.stockSymbol || $('stockSymbol').value,
        analysisType: state.analysisType,
        aiPlatform: state.aiPlatform
      });
    }
  });
  $('btnSettings').addEventListener('click', () => { $('settingsPanel').style.display = 'flex'; });
  $('btnCloseSettings').addEventListener('click', () => { $('settingsPanel').style.display = 'none'; });
  $('btnSaveSettings').addEventListener('click', saveSettings);
  $('btnAutoDetect').addEventListener('click', detectStockFromPage);
  $('btnRefreshStock').addEventListener('click', detectStockFromPage);
  $('btnClearHistory').addEventListener('click', () => {
    if (confirm('Clear all saved prompts?')) {
      history = [];
      chrome.storage.local.set({ mstock_history: [] }, () => {
        renderHistory();
        showToast('History cleared');
      });
    }
  });
  $('templateSearch').addEventListener('input', renderTemplates);
}

// ===== GENERATE PROMPT =====
function generatePrompt() {
  const stockInput = $('stockSymbol').value.trim().toUpperCase();
  if (!stockInput) {
    showToast('Please enter a stock symbol!', 'error');
    $('stockSymbol').focus();
    return;
  }

  state.stockSymbol = stockInput;
  state.investorProfile = $('investorProfile').value;
  state.additionalContext = $('additionalContext').value.trim();

  const btn = $('btnGenerate');
  btn.disabled = true;
  btn.innerHTML = `<div class="spinner"></div> Generating...`;

  setTimeout(() => {
    try {
      const prompt = buildPrompt({
        stock: state.stockSymbol,
        analysisType: state.analysisType,
        timeHorizon: state.timeHorizon,
        investorProfile: state.investorProfile,
        focusAreas: state.focusAreas,
        aiPlatform: state.aiPlatform,
        additionalContext: state.additionalContext,
        detailLevel: state.settings.detailLevel,
        language: state.settings.language,
        disclaimer: state.settings.disclaimer
      });

      state.generatedPrompt = prompt;
      showOutput(prompt, {
        stock: state.stockSymbol,
        analysisType: state.analysisType,
        aiPlatform: state.aiPlatform
      });
    } catch (e) {
      showToast('Error generating prompt. Try again.', 'error');
    }

    btn.disabled = false;
    btn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg> Generate AI Prompt`;
  }, 400);
}

function showOutput(prompt, meta) {
  const section = $('outputSection');
  const body = $('outputBody');
  const metaEl = $('outputMeta');

  body.textContent = prompt;
  metaEl.innerHTML = `
    <span>📊 ${meta.stock || 'Stock'}</span>
    <span>🤖 ${meta.aiPlatform || 'AI'}</span>
    <span>📝 ${prompt.split(' ').length} words</span>
    <span>📋 ${prompt.length} chars</span>
  `;
  section.style.display = 'block';
  section.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function copyPrompt() {
  if (!state.generatedPrompt) return;
  navigator.clipboard.writeText(state.generatedPrompt).then(() => {
    showToast('Prompt copied to clipboard!', 'success');
  }).catch(() => {
    // Fallback
    const ta = document.createElement('textarea');
    ta.value = state.generatedPrompt;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    showToast('Copied!', 'success');
  });
}

function openInAI() {
  const url = AI_URLS[state.aiPlatform] || AI_URLS.chatgpt;
  chrome.tabs.create({ url });
}

// ===== AUTO-DETECT STOCK =====
function detectStockFromPage() {
  const banner = $('stockBanner');
  const bannerText = $('stockBannerText');

  banner.className = 'stock-banner';
  bannerText.textContent = 'Detecting stock data from current page...';

  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (!tabs[0]) return;

    chrome.tabs.sendMessage(tabs[0].id, { action: 'getStockData' }, (response) => {
      if (chrome.runtime.lastError || !response) {
        banner.className = 'stock-banner error';
        bannerText.textContent = 'No stock data detected on this page.';
        return;
      }

      if (response.stock) {
        state.detectedStock = response;
        $('stockSymbol').value = response.stock;
        banner.className = 'stock-banner detected';
        bannerText.textContent = `Detected: ${response.stock}${response.price ? ` — ₹${response.price}` : ''}${response.change ? ` (${response.change})` : ''}`;
        showToast(`Stock detected: ${response.stock}`, 'success');
      } else {
        banner.className = 'stock-banner error';
        bannerText.textContent = 'No stock data detected on this page.';
      }
    });
  });
}
