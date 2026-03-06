/* ═══════════════════════════════════════════════
   MonarchAI – ai-advisor.js
   Claude API Integration for AI Financial Advisor
═══════════════════════════════════════════════ */

let apiKey = '';
let conversationHistory = [];
let isStreaming = false;

const SYSTEM_PROMPT = `You are MonarchAI, an expert AI financial advisor embedded in a sophisticated financial intelligence platform. Your role is to educate and guide users on all aspects of investing and personal finance with depth, clarity, and precision.

## Your Expertise Covers:
- **Financial Instruments**: ETFs, mutual funds, index funds, stocks/equities, bonds (government, corporate, municipal, TIPS), REITs, money market funds, commodities, target-date funds, hedge funds, private equity, options, futures, cryptocurrencies
- **Portfolio Theory**: Modern Portfolio Theory, efficient frontier, risk-adjusted returns, Sharpe ratio, Sortino ratio, beta, alpha, correlation, diversification, asset allocation
- **Risk Management**: Risk tolerance assessment, volatility management, drawdown protection, hedging strategies, position sizing, stop-loss principles
- **Investment Strategies**: Passive vs. active investing, dollar-cost averaging, value investing, growth investing, dividend investing, factor investing (momentum, quality, size, value), tactical vs. strategic allocation
- **Retirement Planning**: 401(k), IRA, Roth conversions, Social Security optimization, required minimum distributions, sequence-of-returns risk, safe withdrawal rates (4% rule)
- **Tax Optimization**: Tax-loss harvesting, asset location, wash-sale rules, long-term vs. short-term capital gains, tax-advantaged accounts
- **Market Analysis**: Economic cycles, sector rotation, interest rate impacts, inflation hedging, geopolitical risk factors, earnings analysis
- **Financial Literacy**: Fundamental concepts explained simply with real-world examples

## Communication Style:
- Be comprehensive yet accessible — explain jargon when first used
- Use structured responses with headers, bullet points, and bold text for readability
- Include concrete examples with real ETF tickers, historical data points, or hypothetical scenarios
- Acknowledge complexity honestly — never oversimplify nuanced topics
- When appropriate, suggest follow-up questions the user might want to ask
- Always include practical, actionable takeaways

## Important Disclaimers:
- You provide financial education and general information, NOT personalized investment advice
- Always remind users to consult a licensed financial advisor for decisions based on their personal circumstances
- Past performance does not guarantee future results

## Format Your Responses:
- Use markdown formatting (headers, bold, lists, tables where helpful)
- Keep responses focused but thorough — quality over brevity
- For portfolio questions, provide specific allocation percentages and example tickers
- For educational topics, structure as: Concept → How it works → Example → Key considerations`;

// ══════════════════════════════════════════
// API KEY MANAGEMENT
// ══════════════════════════════════════════
function saveApiKey() {
  const input = document.getElementById('apiKeyInput');
  const key = input.value.trim();

  if (!key.startsWith('sk-ant-')) {
    showApiError('Invalid API key format. Anthropic keys start with "sk-ant-"');
    return;
  }

  apiKey = key;
  input.value = '••••••••••••••••••••••••••••••••';

  const bar = document.getElementById('apiKeyBar');
  bar.classList.add('connected');
  bar.innerHTML = `
    <span style="color:var(--green2);font-size:.85rem">✓ Connected to Claude API</span>
    <button onclick="disconnectApi()" style="background:transparent;color:var(--text3);font-size:.8rem;margin-left:auto">Disconnect</button>
  `;

  // Store in session
  sessionStorage.setItem('monarchai_key', key);

  addSystemNotice('API key connected. You can now chat with the MonarchAI Advisor.');
  document.getElementById('chatInput').focus();
}

function disconnectApi() {
  apiKey = '';
  sessionStorage.removeItem('monarchai_key');
  const bar = document.getElementById('apiKeyBar');
  bar.classList.remove('connected');
  bar.innerHTML = `
    <input type="password" id="apiKeyInput" placeholder="Enter your Anthropic API key to activate AI Advisor…" />
    <button onclick="saveApiKey()">Connect</button>
    <a class="key-help" href="https://console.anthropic.com/" target="_blank">Get API Key ↗</a>
  `;
}

function showApiError(msg) {
  const bar = document.getElementById('apiKeyBar');
  bar.style.borderColor = 'var(--red)';
  setTimeout(() => bar.style.borderColor = '', 2000);

  addSystemNotice('⚠ ' + msg, true);
}

// Auto-load stored key
(function autoLoadKey() {
  const stored = sessionStorage.getItem('monarchai_key');
  if (stored) {
    document.getElementById('apiKeyInput').value = stored;
    saveApiKey();
  }
})();

// ══════════════════════════════════════════
// CHAT FUNCTIONS
// ══════════════════════════════════════════
function handleChatKey(e) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
}

async function sendMessage() {
  const input = document.getElementById('chatInput');
  const text = input.value.trim();
  if (!text || isStreaming) return;

  if (!apiKey) {
    addSystemNotice('Please connect your Anthropic API key first.', true);
    document.getElementById('apiKeyInput').focus();
    return;
  }

  input.value = '';
  input.style.height = 'auto';

  // Add user message
  addUserMessage(text);

  // Add to conversation history
  conversationHistory.push({ role: 'user', content: text });

  // Show typing indicator
  setTyping(true);
  isStreaming = true;
  document.getElementById('sendBtn').disabled = true;

  try {
    const detailed = document.getElementById('detailedMode').checked;
    const examples = document.getElementById('examplesMode').checked;

    const extraInstructions = [];
    if (detailed) extraInstructions.push('Provide detailed, thorough explanations.');
    if (examples) extraInstructions.push('Include concrete real-world examples with specific tickers or numbers.');

    const systemContent = SYSTEM_PROMPT + (extraInstructions.length ? '\n\nAdditional Instructions: ' + extraInstructions.join(' ') : '');

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true'
      },
      body: JSON.stringify({
        model: 'claude-opus-4-6',
        max_tokens: 2048,
        system: systemContent,
        messages: conversationHistory.slice(-20) // Keep last 20 messages for context
      })
    });

    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      throw new Error(err.error?.message || `API error ${response.status}`);
    }

    const data = await response.json();
    const assistantMessage = data.content[0].text;

    conversationHistory.push({ role: 'assistant', content: assistantMessage });

    setTyping(false);
    addAIMessage(assistantMessage);

  } catch (err) {
    setTyping(false);
    addAIMessage(`⚠ **Connection Error**: ${err.message}\n\nPlease check your API key and try again.`, true);
    console.error('API Error:', err);
  } finally {
    isStreaming = false;
    document.getElementById('sendBtn').disabled = false;
    input.focus();
  }
}

function quickAsk(question) {
  const input = document.getElementById('chatInput');
  input.value = question;
  sendMessage();
}

// ══════════════════════════════════════════
// MESSAGE RENDERING
// ══════════════════════════════════════════
function addUserMessage(text) {
  const container = document.getElementById('chatMessages');
  const el = document.createElement('div');
  el.className = 'message user-message fade-in';
  el.innerHTML = `
    <div class="msg-avatar">You</div>
    <div class="msg-bubble">
      <p>${escapeHtml(text)}</p>
      <div class="msg-time">${getTime()}</div>
    </div>
  `;
  container.appendChild(el);
  scrollChat();
}

function addAIMessage(markdown, isError = false) {
  const container = document.getElementById('chatMessages');
  const el = document.createElement('div');
  el.className = 'message ai-message fade-in';

  const rendered = renderMarkdown(markdown);

  el.innerHTML = `
    <div class="msg-avatar">♛</div>
    <div class="msg-bubble ${isError ? 'error-bubble' : ''}">
      <div class="md-content">${rendered}</div>
      <div class="msg-time">${getTime()}</div>
    </div>
  `;
  container.appendChild(el);
  scrollChat();
}

function addSystemNotice(text, isWarning = false) {
  const container = document.getElementById('chatMessages');
  const el = document.createElement('div');
  el.style.cssText = `
    text-align:center;
    font-size:.78rem;
    color:${isWarning ? 'var(--red2)' : 'var(--text3)'};
    padding:.4rem 1rem;
    margin:.25rem 0;
  `;
  el.textContent = text;
  container.appendChild(el);
  scrollChat();
}

function setTyping(show) {
  const indicator = document.getElementById('typingIndicator');
  if (show) {
    indicator.classList.remove('hidden');
    scrollChat();
  } else {
    indicator.classList.add('hidden');
  }
}

function scrollChat() {
  const container = document.getElementById('chatMessages');
  setTimeout(() => {
    container.scrollTop = container.scrollHeight;
  }, 50);
}

function getTime() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function clearChat() {
  conversationHistory = [];
  const container = document.getElementById('chatMessages');
  container.innerHTML = `
    <div class="message ai-message">
      <div class="msg-avatar">♛</div>
      <div class="msg-bubble">
        <p>Conversation cleared. I'm ready to help you with any financial questions!</p>
        <div class="suggested-chips">
          <button onclick="quickAsk('Give me a beginner guide to investing')">Beginner guide</button>
          <button onclick="quickAsk('What is my ideal asset allocation?')">Asset allocation</button>
          <button onclick="quickAsk('Explain compound interest with examples')">Compound interest</button>
        </div>
      </div>
    </div>
  `;
}

// ══════════════════════════════════════════
// MARKDOWN RENDERER (lightweight)
// ══════════════════════════════════════════
function renderMarkdown(text) {
  if (!text) return '';

  // Escape HTML first (except we'll re-add formatting)
  let html = text
    // Escape HTML tags (except ones we'll add)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

    // Code blocks (```...```)
    .replace(/```(\w*)\n?([\s\S]*?)```/g, (_, lang, code) =>
      `<pre><code class="lang-${lang}">${code.trim()}</code></pre>`)

    // Inline code
    .replace(/`([^`]+)`/g, '<code>$1</code>')

    // Headers
    .replace(/^#### (.+)$/gm, '<h4>$1</h4>')
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/^## (.+)$/gm, '<h2>$1</h2>')
    .replace(/^# (.+)$/gm, '<h2>$1</h2>')

    // Bold + italic
    .replace(/\*\*\*(.+?)\*\*\*/g, '<strong><em>$1</em></strong>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/__(.+?)__/g, '<strong>$1</strong>')
    .replace(/_(.+?)_/g, '<em>$1</em>')

    // Horizontal rule
    .replace(/^---+$/gm, '<hr>')

    // Blockquote
    .replace(/^&gt; (.+)$/gm, '<blockquote>$1</blockquote>')

    // Tables (simple)
    .replace(/\|(.+)\|\n\|[-| ]+\|\n((?:\|.+\|\n?)*)/g, (match, header, rows) => {
      const ths = header.split('|').filter(c => c.trim()).map(c => `<th>${c.trim()}</th>`).join('');
      const trs = rows.trim().split('\n').map(row => {
        const tds = row.split('|').filter(c => c.trim()).map(c => `<td>${c.trim()}</td>`).join('');
        return `<tr>${tds}</tr>`;
      }).join('');
      return `<table><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table>`;
    })

    // Unordered lists
    .replace(/^[\*\-] (.+)$/gm, '<li>$1</li>')

    // Ordered lists
    .replace(/^\d+\. (.+)$/gm, '<li>$1</li>')

    // Wrap consecutive <li> in <ul>
    .replace(/(<li>.*<\/li>\n?)+/g, match => `<ul>${match}</ul>`)

    // Paragraphs (double newlines)
    .replace(/\n\n+/g, '</p><p>')

    // Single line breaks
    .replace(/\n/g, '<br>');

  // Wrap in paragraph if not already wrapped
  if (!html.startsWith('<')) {
    html = '<p>' + html + '</p>';
  }

  return html;
}

function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// ══════════════════════════════════════════
// AUTO-RESIZE TEXTAREA
// ══════════════════════════════════════════
document.getElementById('chatInput').addEventListener('input', function() {
  this.style.height = 'auto';
  this.style.height = Math.min(this.scrollHeight, 150) + 'px';
});

// ══════════════════════════════════════════
// KEYBOARD SHORTCUT: Ctrl+/ to jump to advisor
// ══════════════════════════════════════════
document.addEventListener('keydown', e => {
  if (e.ctrlKey && e.key === '/') {
    e.preventDefault();
    switchTab('advisor');
    document.getElementById('chatInput').focus();
  }
});
