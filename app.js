/* ═══════════════════════════════════════════════
   MonarchAI – app.js
   Financial Education + Portfolio Simulator + AI Analysis
═══════════════════════════════════════════════ */

// ══════════════════════════════════════════
// DATA DEFINITIONS
// ══════════════════════════════════════════

const INSTRUMENTS = [
  {
    id: 'etf', name: 'Exchange-Traded Fund', abbr: 'ETF', cat: 'etf',
    icon: '📊', color: '#3b82f6',
    shortDesc: 'Tradable basket of assets tracking an index, sector, or commodity, priced in real-time on exchanges.',
    longDesc: 'An ETF (Exchange-Traded Fund) combines the diversification of a mutual fund with the trading flexibility of a stock. ETFs can track virtually any index — from the S&P 500 to niche sectors like clean energy, semiconductors, or emerging markets. They trade throughout the day on stock exchanges, making them highly liquid.',
    howItWorks: 'ETF providers buy the underlying assets and issue shares representing proportional ownership. Authorized Participants (large financial institutions) create/redeem shares to keep ETF prices aligned with the net asset value (NAV) of the underlying basket.',
    pros: ['Low expense ratios (typically 0.03%–0.75%)', 'Intraday trading flexibility', 'Tax-efficient (fewer capital gains distributions)', 'Transparent holdings disclosed daily', 'Easy diversification in a single trade'],
    cons: ['Brokerage commissions on trades', 'Bid-ask spread costs', 'Leveraged/inverse ETFs carry decay risk', 'May not match index perfectly (tracking error)'],
    examples: ['SPY (S&P 500)', 'QQQ (NASDAQ-100)', 'VTI (Total US Market)', 'GLD (Gold)', 'ARKK (Innovation)'],
    stats: { avgReturn: '10.5%', risk: 'Low–High', expense: '0.03–0.75%' },
    risk: 'medium', tags: ['passive', 'index', 'liquid', 'diversified']
  },
  {
    id: 'mutual-fund', name: 'Mutual Fund', abbr: 'MF', cat: 'funds',
    icon: '🏦', color: '#8b5cf6',
    shortDesc: 'Pooled investment vehicle managed by professionals, priced once daily at NAV.',
    longDesc: 'A mutual fund pools money from thousands of investors and deploys it across stocks, bonds, or other securities. Professional fund managers make buy/sell decisions based on the fund\'s stated objective — growth, income, or a blend. Unlike ETFs, mutual funds price only once per day after market close.',
    howItWorks: 'Investors buy/sell shares at the end-of-day NAV. The fund manager actively selects securities or passively tracks an index. Management fees (expense ratio) are charged annually from the fund\'s assets.',
    pros: ['Professional active management available', 'Automatic diversification', 'Dollar-cost averaging programs', 'Accessible with low minimums', 'Wide variety of objectives'],
    cons: ['Higher expense ratios than ETFs (0.5%–2%)', 'No intraday trading', 'Potential capital gains distributions', 'Redemption fees in some funds'],
    examples: ['Fidelity Contrafund (FCNTX)', 'Vanguard 500 Index (VFINX)', 'American Funds Growth (AGTHX)', 'PIMCO Total Return (PTTRX)'],
    stats: { avgReturn: '9.8%', risk: 'Low–High', expense: '0.5–2.0%' },
    risk: 'medium', tags: ['managed', 'diversified', 'daily-NAV']
  },
  {
    id: 'equity', name: 'Equity (Stocks)', abbr: 'EQ', cat: 'equity',
    icon: '📈', color: '#10b981',
    shortDesc: 'Ownership shares in a company, providing claims on earnings, assets, and voting rights.',
    longDesc: 'Equity represents ownership in a corporation. Stockholders are residual claimants — they receive dividends (if declared) and capital gains, but also bear the highest risk if the company fails. Stocks are the primary driver of long-term wealth creation in diversified portfolios.',
    howItWorks: 'Companies issue shares via IPOs to raise capital. Investors then trade these shares on exchanges (NYSE, NASDAQ). Stock price reflects the market\'s collective estimate of a company\'s future cash flows, discounted to present value.',
    pros: ['Highest long-term return potential', 'Voting rights and shareholder perks', 'Dividend income potential', 'Liquid market (easily bought/sold)', 'Inflation hedge over long periods'],
    cons: ['Highest volatility', 'Last in line in bankruptcy', 'Requires research and monitoring', 'Emotional decision-making risk'],
    examples: ['Apple (AAPL)', 'Microsoft (MSFT)', 'Amazon (AMZN)', 'Tesla (TSLA)', 'Berkshire Hathaway (BRK)'],
    stats: { avgReturn: '10.7%', risk: 'High', expense: 'Commission-based' },
    risk: 'high', tags: ['growth', 'volatile', 'ownership', 'dividends']
  },
  {
    id: 'index-fund', name: 'Index Fund', abbr: 'IF', cat: 'funds',
    icon: '📉', color: '#06b6d4',
    shortDesc: 'Passively managed fund tracking a market index like the S&P 500, minimizing costs.',
    longDesc: 'Index funds are the cornerstone of passive investing. Instead of trying to beat the market, they simply replicate it. By holding every stock in an index proportionally, they achieve market returns at minimal cost — a strategy consistently outperforming most active managers over 10+ year periods.',
    howItWorks: 'The fund buys all (or a representative sample) of the securities in a target index. When the index rebalances, the fund automatically adjusts. The result is a "set-it-and-forget-it" approach to broad market participation.',
    pros: ['Ultra-low expense ratios (0.03%+)', 'Consistent with market performance', 'Tax-efficient', 'Simple to understand', 'Broad diversification instantly'],
    cons: ['Never outperforms the market', 'Includes all companies (good and bad)', 'Market downturns hit fully', 'Limited to index composition'],
    examples: ['Vanguard S&P 500 (VOO)', 'Fidelity Zero Total Market (FZROX)', 'iShares Core US Aggregate Bond (AGG)'],
    stats: { avgReturn: '10.3%', risk: 'Medium', expense: '0.03–0.20%' },
    risk: 'medium', tags: ['passive', 'low-cost', 'market-return']
  },
  {
    id: 'bond', name: 'Bonds', abbr: 'BD', cat: 'fixed',
    icon: '🏛️', color: '#f59e0b',
    shortDesc: 'Debt securities paying fixed interest, offering stability and income with lower risk.',
    longDesc: 'Bonds are loans made by investors to governments or corporations. In return, the borrower (issuer) promises to pay periodic interest (coupon) and return the principal at maturity. Bonds are the bedrock of conservative portfolios and serve as ballast against equity volatility.',
    howItWorks: 'An issuer sells a bond at face value (par), promising coupon payments (e.g., 5% annually). At maturity, the face value is returned. Bonds trade in secondary markets where price inversely tracks interest rates — when rates rise, existing bond prices fall.',
    pros: ['Regular income stream', 'Capital preservation focus', 'Hedge against equity volatility', 'Priority over stockholders in bankruptcy', 'Government bonds are near risk-free'],
    cons: ['Lower returns than equities', 'Interest rate risk (price falls when rates rise)', 'Inflation can erode real returns', 'Credit risk for corporate bonds'],
    examples: ['US Treasury Bonds', 'Municipal Bonds', 'Apple Corporate Bonds', 'iShares Bond ETF (AGG)', 'TIPS (inflation-protected)'],
    stats: { avgReturn: '5.5%', risk: 'Low–Medium', expense: '0.03–1.0%' },
    risk: 'low', tags: ['income', 'fixed-rate', 'capital-preservation']
  },
  {
    id: 'reit', name: 'Real Estate Investment Trust', abbr: 'REIT', cat: 'alternative',
    icon: '🏢', color: '#ef4444',
    shortDesc: 'Companies owning income-producing real estate, required to distribute 90%+ of income as dividends.',
    longDesc: 'REITs allow individuals to invest in large-scale, income-generating real estate without physically buying property. They trade like stocks but offer yields similar to bonds. By law, REITs must distribute at least 90% of taxable income as dividends, making them among the highest-yielding instruments.',
    howItWorks: 'REITs own portfolios of properties (offices, malls, apartments, data centers) or mortgages. Rental income and property appreciation drive returns. They must file with the SEC and meet strict income/asset tests to maintain REIT status.',
    pros: ['High dividend yields (4%–8%+ typical)', 'Real estate exposure without direct ownership', 'Inflation protection (rents rise with inflation)', 'Portfolio diversification from stocks/bonds', 'Liquidity (traded on exchanges)'],
    cons: ['Sensitive to interest rate increases', 'Dividend income is taxed as ordinary income', 'Economic cycles affect occupancy', 'Less capital appreciation than equities'],
    examples: ['Vanguard Real Estate (VNQ)', 'Realty Income (O)', 'American Tower (AMT)', 'Prologis (PLD)', 'Simon Property Group (SPG)'],
    stats: { avgReturn: '8.5%', risk: 'Medium', expense: '0.10–1.5%' },
    risk: 'medium', tags: ['income', 'real-estate', 'inflation-hedge', 'dividend']
  },
  {
    id: 'money-market', name: 'Money Market Fund', abbr: 'MM', cat: 'fixed',
    icon: '💵', color: '#64748b',
    shortDesc: 'Ultra-safe, highly liquid fund investing in short-term debt instruments like T-bills and CDs.',
    longDesc: 'Money market funds are the safest pooled investment vehicles, targeting a stable $1.00 NAV ("breaking the buck" is exceedingly rare). They hold government bills, commercial paper, and certificates of deposit with maturities under 13 months, providing a secure parking spot for emergency funds or dry powder.',
    howItWorks: 'The fund manager continuously rolls over a portfolio of short-term, high-quality debt instruments. The yield tracks prevailing short-term interest rates. Shares are redeemable on demand, providing cash-like access.',
    pros: ['Near-zero capital loss risk', 'Same-day or next-day liquidity', 'Competitive yield vs. bank savings', 'FDIC-insured variants available', 'Minimal management needed'],
    cons: ['Returns barely beat inflation', 'No capital appreciation', 'Not FDIC insured (most)', 'Yield falls with interest rate cuts'],
    examples: ['Vanguard Federal Money Market (VMFXX)', 'Fidelity Government Money Market (SPAXX)', 'Schwab Value Advantage (SWVXX)'],
    stats: { avgReturn: '4.5%', risk: 'Very Low', expense: '0.01–0.50%' },
    risk: 'verylow', tags: ['cash-equivalent', 'liquid', 'safe', 'short-term']
  },
  {
    id: 'commodity', name: 'Commodities', abbr: 'CMD', cat: 'alternative',
    icon: '🛢️', color: '#d97706',
    shortDesc: 'Physical goods like gold, oil, or agricultural products, traded as futures or ETFs.',
    longDesc: 'Commodities are raw materials that are inputs to economic production. Investors access them via futures contracts, commodity ETFs, or commodity-producing company stocks. Gold acts as a safe-haven and inflation hedge; oil and agricultural commodities fluctuate with supply/demand dynamics and geopolitical events.',
    howItWorks: 'Investors rarely take physical delivery; instead, they buy futures contracts (obligations to buy/sell at a set price and date) or commodity ETFs that roll futures positions. Returns come from price appreciation and roll yield (the cost/benefit of rolling expiring futures to new contracts).',
    pros: ['Portfolio diversification (low correlation)', 'Inflation hedge (especially gold)', 'Geopolitical crisis protection', 'Speculation opportunities', 'Exposure to global demand trends'],
    cons: ['No income generated', 'Storage costs and contango drag on futures', 'High volatility (especially oil)', 'Complex futures mechanics', 'Taxed as collectibles (gold) in some cases'],
    examples: ['GLD (Gold ETF)', 'USO (Oil ETF)', 'DBA (Agriculture ETF)', 'PDBC (Diversified Commodity)', 'SLV (Silver ETF)'],
    stats: { avgReturn: '6.0%', risk: 'High', expense: '0.20–1.0%' },
    risk: 'high', tags: ['inflation-hedge', 'tangible', 'cyclical', 'volatile']
  },
  {
    id: 'hedge-fund', name: 'Hedge Fund', abbr: 'HF', cat: 'alternative',
    icon: '⚡', color: '#a855f7',
    shortDesc: 'Aggressively managed, often leveraged partnerships for accredited investors seeking absolute returns.',
    longDesc: 'Hedge funds use sophisticated strategies — long/short equity, global macro, arbitrage, derivatives — to generate "alpha" (returns above the market) regardless of market direction. Reserved for accredited investors (net worth $1M+), they charge the "2 and 20" fee structure: 2% annual management fee plus 20% of profits.',
    howItWorks: 'Fund managers have broad mandates to go long, short, use leverage, and trade derivatives. They aim for absolute returns, meaning profits in both bull and bear markets. Capital is locked up for 1–3 year periods (lock-up periods).',
    pros: ['Market-neutral strategies possible', 'Access to sophisticated instruments', 'Potential for very high returns', 'Manager alignment (skin in the game)', 'Absolute return orientation'],
    cons: ['High fees erode returns (2 and 20)', 'Accredited investors only', 'Illiquidity (lock-up periods)', 'Lack of transparency', 'Many underperform passive ETFs'],
    examples: ['Bridgewater All Weather', 'Renaissance Medallion Fund', 'Citadel Wellington', 'Two Sigma Investments'],
    stats: { avgReturn: '7.2%', risk: 'Varies', expense: '2% + 20%' },
    risk: 'high', tags: ['accredited', 'absolute-return', 'leverage', 'illiquid']
  },
  {
    id: 'crypto-etf', name: 'Crypto & Digital Assets', abbr: 'DIG', cat: 'alternative',
    icon: '🔮', color: '#6366f1',
    shortDesc: 'Digital currencies and tokens built on blockchain, accessible via spot ETFs or direct ownership.',
    longDesc: 'Cryptocurrencies like Bitcoin and Ethereum represent a new asset class built on cryptographic blockchain technology. They offer censorship resistance, programmability (DeFi), and potential store-of-value properties. With the 2024 approval of spot Bitcoin ETFs, institutional access has dramatically increased.',
    howItWorks: 'Blockchain networks validate transactions through consensus mechanisms (Proof of Work for Bitcoin, Proof of Stake for Ethereum). Investors can hold directly (self-custody), on exchanges, or via ETFs like IBIT (BlackRock Bitcoin ETF) that hold actual coins.',
    pros: ['Potential for outsized returns', 'Non-correlated to traditional assets', 'Growing institutional adoption', '24/7 liquid markets globally', 'Inflation-resistant supply caps (Bitcoin)'],
    cons: ['Extreme volatility (50%+ drawdowns)', 'Regulatory uncertainty', 'No cash flows to value against', 'Security/custody risks', 'Speculative nature of many projects'],
    examples: ['IBIT (BlackRock Bitcoin ETF)', 'FBTC (Fidelity Bitcoin ETF)', 'ETHA (Ethereum ETF)', 'GBTC (Grayscale Bitcoin Trust)'],
    stats: { avgReturn: '47%*', risk: 'Very High', expense: '0.12–2.0%' },
    risk: 'veryhigh', tags: ['speculative', 'blockchain', 'growth', 'volatile']
  },
  {
    id: 'sector-etf', name: 'Sector ETFs', abbr: 'SEC', cat: 'etf',
    icon: '🔧', color: '#14b8a6',
    shortDesc: 'ETFs targeting specific economic sectors like technology, healthcare, or energy.',
    longDesc: 'Sector ETFs allow investors to overweight specific areas of the economy they believe will outperform. The 11 GICS sectors (Technology, Healthcare, Financials, etc.) each have dedicated ETF products. They enable tactical asset allocation — rotating into sectors expected to outperform in the current economic cycle.',
    howItWorks: 'Sector ETFs track sub-indices of broad market benchmarks. For example, XLK tracks the S&P 500 Technology sector. Holdings are weighted by market cap within that sector. Investors can use them for tactical tilts alongside a core broad-market portfolio.',
    pros: ['Targeted sector exposure', 'Cost-effective thematic bets', 'Diversification within sector', 'Tactical rebalancing tool', 'Transparent holdings'],
    cons: ['Concentration risk in one sector', 'Higher volatility than broad ETFs', 'Sector cycle timing is difficult', 'Some sectors have very few large companies'],
    examples: ['XLK (Technology)', 'XLV (Healthcare)', 'XLE (Energy)', 'XLF (Financials)', 'ARKK (Disruptive Innovation)'],
    stats: { avgReturn: 'Varies 8–18%', risk: 'Medium–High', expense: '0.10–0.75%' },
    risk: 'medium', tags: ['sector', 'thematic', 'tactical', 'concentrated']
  },
  {
    id: 'target-date', name: 'Target-Date Fund', abbr: 'TDF', cat: 'funds',
    icon: '🎯', color: '#f97316',
    shortDesc: 'All-in-one fund that automatically shifts from growth to conservative as your target retirement year approaches.',
    longDesc: 'Target-date funds (also called lifecycle funds) are a "set-it-and-forget-it" retirement vehicle. A fund labeled "2050" holds an aggressive stock-heavy allocation for investors retiring around 2050, then gradually glides to bonds/stable assets as 2050 approaches. Perfect for 401(k) participants who want hands-off management.',
    howItWorks: 'The fund follows a pre-determined glide path, automatically reducing equity exposure by ~1–2% per year as the target date nears. Most use underlying index funds to keep costs low. The "through" funds continue rebalancing even after the target date for longevity protection.',
    pros: ['Completely automatic rebalancing', 'Age-appropriate risk', 'Single-fund simplicity', 'Low cost (Vanguard as low as 0.08%)', 'Ideal for 401(k)/IRA accounts'],
    cons: ['One-size-fits-all approach', 'May be too conservative/aggressive', 'All-in-one limits customization', 'Expense ratio higher than individual index funds'],
    examples: ['Vanguard Target Retirement 2050 (VFIFX)', 'Fidelity Freedom 2050 (FFFHX)', 'T. Rowe Price Retirement 2050 (TRRMX)'],
    stats: { avgReturn: '8.5%', risk: 'Decreasing', expense: '0.08–0.75%' },
    risk: 'medium', tags: ['retirement', 'glide-path', 'auto-rebalance', 'simple']
  }
];

const GLOSSARY_TERMS = [
  { term: 'Alpha', def: 'Return in excess of a benchmark index, representing a manager\'s value-add above market performance.' },
  { term: 'Beta', def: 'Measure of an asset\'s volatility relative to the market (Beta=1 moves with market; Beta>1 more volatile).' },
  { term: 'Sharpe Ratio', def: 'Risk-adjusted return metric: (Return − Risk-Free Rate) ÷ Standard Deviation. Higher = better return per unit of risk.' },
  { term: 'Expense Ratio', def: 'Annual fee charged by a fund as a % of assets under management. Directly reduces your return.' },
  { term: 'Diversification', def: 'Spreading investments across uncorrelated assets to reduce portfolio-specific risk without sacrificing expected return.' },
  { term: 'Asset Allocation', def: 'Strategic distribution of a portfolio across asset classes (stocks, bonds, cash, alternatives) based on goals and risk.' },
  { term: 'Compound Interest', def: 'Earning returns on your returns. The "eighth wonder of the world" — the reason long-term investing dramatically outperforms.' },
  { term: 'Dollar-Cost Averaging', def: 'Investing a fixed amount at regular intervals regardless of price, reducing the impact of market volatility.' },
  { term: 'Rebalancing', def: 'Periodically buying/selling assets to restore your target allocation after market movements shift it.' },
  { term: 'Market Cap', def: 'Total market value of a company\'s shares (Price × Shares Outstanding). Used to classify stocks as large, mid, or small cap.' },
  { term: 'NAV', def: 'Net Asset Value — the per-share value of a fund calculated by dividing total assets minus liabilities by shares outstanding.' },
  { term: 'Yield', def: 'Annual income (dividends or interest) from an investment expressed as a % of its current market price.' },
  { term: 'P/E Ratio', def: 'Price-to-Earnings ratio — stock price divided by earnings per share. Used to assess whether a stock is over/undervalued.' },
  { term: 'Liquidity', def: 'How quickly and cheaply an asset can be converted to cash without significantly impacting its price.' },
  { term: 'Standard Deviation', def: 'Statistical measure of return variability around the average. Higher SD = greater volatility and uncertainty.' },
  { term: 'Correlation', def: 'Statistical measure (-1 to +1) of how two assets move relative to each other. Low/negative correlation enables diversification.' },
  { term: 'Duration', def: 'Sensitivity of a bond\'s price to interest rate changes. A bond with duration of 7 falls ~7% when rates rise 1%.' },
  { term: 'Capital Gains', def: 'Profit from selling an asset above its purchase price. Short-term (<1 year) taxed as ordinary income; long-term at lower rates.' },
  { term: 'Hedge', def: 'An investment taken to offset potential losses in another position. Options, futures, and inverse ETFs are common hedging instruments.' },
  { term: 'IPO', def: 'Initial Public Offering — when a company first sells shares to the public on a stock exchange to raise capital.' },
  { term: 'Drawdown', def: 'Peak-to-trough decline in an investment\'s value during a specific period. Maximum drawdown measures worst historical loss.' },
  { term: 'Volatility', def: 'The degree of price fluctuation in an asset over time, typically measured by standard deviation of returns.' },
  { term: 'Risk Tolerance', def: 'An investor\'s capacity and willingness to endure investment losses in pursuit of higher returns.' },
  { term: 'Reversion to Mean', def: 'The tendency for returns to move back toward their long-term average after periods of unusually high or low performance.' }
];

// ══════════════════════════════════════════
// QUIZ DATA
// ══════════════════════════════════════════

const QUIZ_QUESTIONS = [
  {
    q: 'If your portfolio dropped 30% tomorrow, you would:',
    options: [
      { text: 'Sell everything immediately to stop more losses', score: 1 },
      { text: 'Sell some positions to reduce exposure', score: 2 },
      { text: 'Hold and wait for recovery', score: 3 },
      { text: 'Hold and consider buying more at lower prices', score: 4 },
      { text: 'Actively buy more — it\'s a rare opportunity', score: 5 }
    ]
  },
  {
    q: 'What is your primary investment goal?',
    options: [
      { text: 'Preserve my current wealth with minimal risk', score: 1 },
      { text: 'Generate steady income with modest growth', score: 2 },
      { text: 'Balance growth and capital preservation', score: 3 },
      { text: 'Maximize long-term capital growth', score: 4 },
      { text: 'Aggressive growth — I accept significant volatility', score: 5 }
    ]
  },
  {
    q: 'Your investment time horizon is:',
    options: [
      { text: 'Less than 2 years', score: 1 },
      { text: '2–5 years', score: 2 },
      { text: '5–10 years', score: 3 },
      { text: '10–20 years', score: 4 },
      { text: 'More than 20 years', score: 5 }
    ]
  },
  {
    q: 'How much of your net worth are you investing?',
    options: [
      { text: 'Most of my savings — I can\'t afford to lose it', score: 1 },
      { text: 'A significant portion with some emergency reserves', score: 2 },
      { text: 'About half my savings', score: 3 },
      { text: 'A smaller portion alongside stable savings', score: 4 },
      { text: 'A small tactical allocation from disposable income', score: 5 }
    ]
  },
  {
    q: 'How do you react when the market hits all-time highs?',
    options: [
      { text: 'Worried — a crash must be coming soon', score: 1 },
      { text: 'Cautious — reduce exposure slightly', score: 2 },
      { text: 'Neutral — stay the course with my plan', score: 3 },
      { text: 'Confident — momentum can continue', score: 4 },
      { text: 'Excited — increase positions in growth areas', score: 5 }
    ]
  },
  {
    q: 'Your investment experience level:',
    options: [
      { text: 'Beginner — new to investing', score: 1 },
      { text: 'Some experience — mostly savings accounts and CDs', score: 2 },
      { text: 'Moderate — own ETFs/mutual funds', score: 3 },
      { text: 'Experienced — diversified across asset classes', score: 4 },
      { text: 'Advanced — trade options, individual stocks, alternatives', score: 5 }
    ]
  }
];

const RISK_PROFILES = {
  conservative:     { label: 'Conservative',      color: '#10b981', position: 10, desc: 'You prioritize capital preservation and steady income over growth. A bond-heavy allocation with limited equity exposure suits your profile.' },
  moderatelyConservative: { label: 'Moderately Conservative', color: '#22c55e', position: 30, desc: 'You seek modest growth with significant downside protection. A balanced tilt toward income with some equity exposure works for you.' },
  moderate:         { label: 'Moderate',           color: '#f59e0b', position: 50, desc: 'You want balanced growth and income, accepting moderate fluctuations. A classic 60/40 stock-bond split aligns with your goals.' },
  moderatelyAggressive: { label: 'Moderately Aggressive', color: '#f97316', position: 70, desc: 'You lean toward growth, can withstand downturns, and have a medium-long time horizon. A growth-focused portfolio fits.' },
  aggressive:       { label: 'Aggressive',         color: '#ef4444', position: 90, desc: 'You seek maximum long-term returns and accept significant short-term volatility. An equity-heavy, growth-oriented portfolio is appropriate.' }
};

const ASSET_CLASSES = [
  { id: 'us_equity',   name: 'US Equity',          color: '#3b82f6', expectedReturn: 0.105, stdDev: 0.18 },
  { id: 'intl_equity', name: 'International Equity', color: '#8b5cf6', expectedReturn: 0.085, stdDev: 0.20 },
  { id: 'bonds',       name: 'Bonds',               color: '#f59e0b', expectedReturn: 0.055, stdDev: 0.07 },
  { id: 'real_estate', name: 'Real Estate (REIT)',  color: '#ef4444', expectedReturn: 0.090, stdDev: 0.15 },
  { id: 'commodities', name: 'Commodities',         color: '#d97706', expectedReturn: 0.060, stdDev: 0.22 },
  { id: 'cash',        name: 'Cash & MM',           color: '#64748b', expectedReturn: 0.045, stdDev: 0.01 }
];

// ══════════════════════════════════════════
// GLOBAL STATE
// ══════════════════════════════════════════
let currentTab = 'education';
let quizStep = 0;
let quizAnswers = [];
let userRiskScore = 0;
let userRiskProfile = 'moderate';
let userAllocation = {};
let allocChart = null;
let growthChart = null;
let benchChart = null;
let currentScenario = 'base';
let simulationData = null;
let currentFilter = 'all';

// ══════════════════════════════════════════
// NAVIGATION
// ══════════════════════════════════════════
document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const tab = btn.dataset.tab;
    switchTab(tab);
  });
});

function switchTab(tab) {
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('tab-' + tab).classList.add('active');
  document.querySelector(`[data-tab="${tab}"]`).classList.add('active');
  currentTab = tab;

  // Close mobile menu
  document.getElementById('mainNav').classList.remove('open');

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Hamburger
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('mainNav').classList.toggle('open');
});

// ══════════════════════════════════════════
// TAB 1 – FINANCIAL EDUCATION
// ══════════════════════════════════════════
function renderInstruments(filter = 'all', search = '') {
  const grid = document.getElementById('instrumentGrid');
  let items = INSTRUMENTS;

  if (filter !== 'all') items = items.filter(i => i.cat === filter);
  if (search) {
    const q = search.toLowerCase();
    items = items.filter(i =>
      i.name.toLowerCase().includes(q) ||
      i.abbr.toLowerCase().includes(q) ||
      i.shortDesc.toLowerCase().includes(q) ||
      i.tags.some(t => t.includes(q))
    );
  }

  grid.innerHTML = items.map(instr => `
    <div class="instr-card fade-in" style="--card-color:${instr.color}" onclick="openInstrumentModal('${instr.id}')">
      <div class="instr-card-icon">${instr.icon}</div>
      <div class="instr-card-name">${instr.name}</div>
      <div class="instr-card-abbr">${instr.abbr}</div>
      <div class="instr-card-desc">${instr.shortDesc}</div>
      <div class="instr-risk">
        <div class="risk-pip" style="background:${riskColor(instr.risk)}"></div>
        ${capitalizeRisk(instr.risk)} Risk
      </div>
      <div class="instr-card-tags">
        ${instr.tags.slice(0,3).map(t => `<span class="instr-tag">${t}</span>`).join('')}
      </div>
    </div>
  `).join('');

  if (!items.length) {
    grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;color:var(--text2);padding:3rem">No instruments match your search.</div>';
  }
}

function riskColor(risk) {
  const map = { verylow: '#64748b', low: '#10b981', medium: '#f59e0b', high: '#ef4444', veryhigh: '#dc2626' };
  return map[risk] || '#f59e0b';
}
function capitalizeRisk(risk) {
  const map = { verylow: 'Very Low', low: 'Low', medium: 'Medium', high: 'High', veryhigh: 'Very High' };
  return map[risk] || risk;
}

// Filter chips
document.querySelectorAll('.chip').forEach(chip => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    currentFilter = chip.dataset.cat;
    renderInstruments(currentFilter, document.getElementById('eduSearch').value);
  });
});

function filterEdu() {
  renderInstruments(currentFilter, document.getElementById('eduSearch').value);
}

document.getElementById('eduSearch').addEventListener('keyup', e => {
  if (e.key === 'Enter') filterEdu();
});

// Instrument Modal
function openInstrumentModal(id) {
  const instr = INSTRUMENTS.find(i => i.id === id);
  if (!instr) return;

  document.getElementById('modalContent').innerHTML = `
    <div class="modal-header">
      <div class="modal-icon">${instr.icon}</div>
      <div>
        <div class="modal-title">${instr.name}</div>
        <div class="modal-abbr">${instr.abbr} · ${capitalizeRisk(instr.risk)} Risk</div>
      </div>
    </div>
    <div class="modal-stats">
      <div class="stat-box"><div class="stat-val">${instr.stats.avgReturn}</div><div class="stat-label">Avg Annual Return</div></div>
      <div class="stat-box"><div class="stat-val">${instr.stats.risk}</div><div class="stat-label">Risk Level</div></div>
      <div class="stat-box"><div class="stat-val">${instr.stats.expense}</div><div class="stat-label">Expense Ratio</div></div>
    </div>
    <div class="modal-section">
      <h4>Overview</h4>
      <p>${instr.longDesc}</p>
    </div>
    <div class="modal-section">
      <h4>How It Works</h4>
      <p>${instr.howItWorks}</p>
    </div>
    <div class="modal-section">
      <h4>Pros</h4>
      <ul>${instr.pros.map(p => `<li>${p}</li>`).join('')}</ul>
    </div>
    <div class="modal-section">
      <h4>Cons</h4>
      <ul>${instr.cons.map(c => `<li>${c}</li>`).join('')}</ul>
    </div>
    <div class="modal-section">
      <h4>Real-World Examples</h4>
      <div style="display:flex;flex-wrap:wrap;gap:.4rem">
        ${instr.examples.map(e => `<span class="instr-tag" style="background:rgba(${hexToRgb(instr.color)},.1);border-color:rgba(${hexToRgb(instr.color)},.3);color:${instr.color}">${e}</span>`).join('')}
      </div>
    </div>
  `;
  document.getElementById('instrModal').classList.add('open');
}

function closeModal() {
  document.getElementById('instrModal').classList.remove('open');
}
document.getElementById('instrModal').addEventListener('click', e => {
  if (e.target === document.getElementById('instrModal')) closeModal();
});

function hexToRgb(hex) {
  const r = parseInt(hex.slice(1,3),16);
  const g = parseInt(hex.slice(3,5),16);
  const b = parseInt(hex.slice(5,7),16);
  return `${r},${g},${b}`;
}

// Glossary
function renderGlossary() {
  document.getElementById('glossaryGrid').innerHTML = GLOSSARY_TERMS.map(t => `
    <div class="glossary-item fade-in">
      <div class="glossary-term">${t.term}</div>
      <div class="glossary-def">${t.def}</div>
    </div>
  `).join('');
}

// ══════════════════════════════════════════
// TAB 2 – PORTFOLIO SIMULATOR (QUIZ)
// ══════════════════════════════════════════
function renderQuizStep() {
  const q = QUIZ_QUESTIONS[quizStep];
  const progress = ((quizStep + 1) / QUIZ_QUESTIONS.length) * 100;
  document.getElementById('quizBar').style.width = progress + '%';

  document.getElementById('quizContent').innerHTML = `
    <div class="quiz-question">${quizStep + 1}. ${q.q}</div>
    <div class="quiz-options">
      ${q.options.map((opt, i) => `
        <button class="quiz-option ${quizAnswers[quizStep] === i ? 'selected' : ''}"
          onclick="selectQuizOption(${i})">${opt.text}</button>
      `).join('')}
    </div>
  `;

  document.getElementById('quizPrev').style.display = quizStep === 0 ? 'none' : 'inline-flex';
  document.getElementById('quizNext').textContent = quizStep === QUIZ_QUESTIONS.length - 1 ? 'Get Results →' : 'Next →';
}

function selectQuizOption(i) {
  quizAnswers[quizStep] = i;
  renderQuizStep();
}

function quizNav(dir) {
  if (dir === 1) {
    if (quizAnswers[quizStep] === undefined) {
      // highlight with shake
      document.querySelectorAll('.quiz-option').forEach(el => {
        el.style.borderColor = 'var(--red)';
        setTimeout(() => el.style.borderColor = '', 600);
      });
      return;
    }
    if (quizStep < QUIZ_QUESTIONS.length - 1) {
      quizStep++;
      renderQuizStep();
    } else {
      showRiskResult();
    }
  } else {
    if (quizStep > 0) { quizStep--; renderQuizStep(); }
  }
}

function showRiskResult() {
  const total = quizAnswers.reduce((sum, ai, qi) => sum + QUIZ_QUESTIONS[qi].options[ai].score, 0);
  userRiskScore = total;
  const max = QUIZ_QUESTIONS.length * 5;
  const pct = total / max;

  if (pct < 0.25)       userRiskProfile = 'conservative';
  else if (pct < 0.45)  userRiskProfile = 'moderatelyConservative';
  else if (pct < 0.65)  userRiskProfile = 'moderate';
  else if (pct < 0.80)  userRiskProfile = 'moderatelyAggressive';
  else                  userRiskProfile = 'aggressive';

  const profile = RISK_PROFILES[userRiskProfile];

  document.getElementById('riskQuizCard').classList.add('hidden');
  const resultCard = document.getElementById('riskResultCard');
  resultCard.classList.remove('hidden');

  document.getElementById('riskLabel').textContent = profile.label;
  document.getElementById('riskLabel').style.color = profile.color;
  document.getElementById('riskDesc').textContent = profile.desc;

  const meter = document.getElementById('riskMeter');
  meter.innerHTML = `<div class="risk-needle" id="riskNeedle"></div>`;
  setTimeout(() => {
    document.getElementById('riskNeedle').style.left = profile.position + '%';
  }, 100);
}

function proceedToAllocation() {
  document.getElementById('riskResultCard').classList.add('hidden');
  document.getElementById('allocationCard').classList.remove('hidden');
  initAllocationSliders();
}

// ══════════════════════════════════════════
// ALLOCATION SLIDERS
// ══════════════════════════════════════════
const SUGGESTED_ALLOCATIONS = {
  conservative:           { us_equity: 20, intl_equity: 10, bonds: 50, real_estate: 5, commodities: 5, cash: 10 },
  moderatelyConservative: { us_equity: 30, intl_equity: 15, bonds: 35, real_estate: 10, commodities: 5, cash: 5 },
  moderate:               { us_equity: 40, intl_equity: 20, bonds: 25, real_estate: 10, commodities: 5, cash: 0 },
  moderatelyAggressive:   { us_equity: 55, intl_equity: 25, bonds: 10, real_estate: 10, commodities: 5, cash: -5 },
  aggressive:             { us_equity: 60, intl_equity: 25, bonds: 5, real_estate: 7, commodities: 3, cash: 0 }
};

function initAllocationSliders() {
  const suggested = SUGGESTED_ALLOCATIONS[userRiskProfile];
  // Clamp negative values
  ASSET_CLASSES.forEach(a => { userAllocation[a.id] = Math.max(0, suggested[a.id] || 0); });

  const col = document.getElementById('slidersCol');
  col.innerHTML = ASSET_CLASSES.map(ac => `
    <div class="alloc-row">
      <div class="alloc-label-row">
        <span class="alloc-name" style="color:${ac.color}">${ac.name}</span>
        <span class="alloc-pct" id="pct_${ac.id}">${userAllocation[ac.id]}%</span>
      </div>
      <input type="range" class="alloc-slider" id="slider_${ac.id}"
        min="0" max="100" step="5" value="${userAllocation[ac.id]}"
        oninput="updateAlloc('${ac.id}', this.value)"
        style="accent-color:${ac.color}" />
    </div>
  `).join('');

  renderAllocChart();
  updateTotalIndicator();
}

function updateAlloc(id, val) {
  userAllocation[id] = parseInt(val);
  document.getElementById('pct_' + id).textContent = val + '%';
  updateTotalIndicator();
  renderAllocChart();
}

function updateTotalIndicator() {
  const total = Object.values(userAllocation).reduce((a, b) => a + b, 0);
  const el = document.getElementById('totalIndicator');
  el.textContent = `Total: ${total}%`;
  el.className = 'total-indicator' + (total === 100 ? ' ok' : total > 100 ? ' over' : '');
  document.getElementById('simulateBtn').disabled = (total !== 100);
}

function renderAllocChart() {
  const ctx = document.getElementById('allocChart').getContext('2d');
  const data = ASSET_CLASSES.map(a => userAllocation[a.id] || 0);
  const labels = ASSET_CLASSES.map(a => a.name);
  const colors = ASSET_CLASSES.map(a => a.color);

  if (allocChart) allocChart.destroy();
  allocChart = new Chart(ctx, {
    type: 'doughnut',
    data: { labels, datasets: [{ data, backgroundColor: colors, borderColor: 'rgba(0,0,0,.2)', borderWidth: 2 }] },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: ctx => `${ctx.label}: ${ctx.raw}%`
          }
        }
      },
      cutout: '65%'
    }
  });
}

// ══════════════════════════════════════════
// SIMULATION
// ══════════════════════════════════════════
const SCENARIO_ADJUSTMENTS = {
  base:  { returnMod: 0,    stdMod: 0 },
  bull:  { returnMod: 0.03, stdMod: -0.02 },
  bear:  { returnMod: -0.04, stdMod: 0.05 }
};

function runSimulation() {
  const total = Object.values(userAllocation).reduce((a, b) => a + b, 0);
  if (total !== 100) return;

  // Compute portfolio expected return and std dev
  let portReturn = 0, portVariance = 0;
  ASSET_CLASSES.forEach(ac => {
    const w = (userAllocation[ac.id] || 0) / 100;
    portReturn += w * ac.expectedReturn;
    portVariance += Math.pow(w * ac.stdDev, 2);
  });
  const portStdDev = Math.sqrt(portVariance);

  simulationData = { portReturn, portStdDev };

  document.getElementById('allocationCard').classList.add('hidden');
  document.getElementById('simResultCard').classList.remove('hidden');
  currentScenario = 'base';
  drawGrowthChart('base');
}

function drawGrowthChart(scenario) {
  if (!simulationData) return;
  const { portReturn, portStdDev } = simulationData;
  const adj = SCENARIO_ADJUSTMENTS[scenario];
  const r = portReturn + adj.returnMod;
  const sd = portStdDev + adj.stdMod;
  const initial = 10000;
  const years = 10;

  const labels = Array.from({length: years + 1}, (_, i) => i === 0 ? 'Now' : `Yr ${i}`);
  const baseVals = labels.map((_, i) => Math.round(initial * Math.pow(1 + r, i)));
  const upperVals = labels.map((_, i) => Math.round(initial * Math.pow(1 + r + sd, i)));
  const lowerVals = labels.map((_, i) => Math.round(initial * Math.pow(1 + Math.max(r - sd, -0.15), i)));

  const finalVal = baseVals[years];
  const gain = finalVal - initial;
  const gainPct = ((gain / initial) * 100).toFixed(1);
  const annRet = ((r) * 100).toFixed(2);
  const maxDD = (sd * 2 * 100).toFixed(1);

  document.getElementById('simStats').innerHTML = `
    <div class="sim-stat"><div class="sim-stat-val">$${finalVal.toLocaleString()}</div><div class="sim-stat-label">Projected Value</div></div>
    <div class="sim-stat"><div class="sim-stat-val">+${gainPct}%</div><div class="sim-stat-label">Total Return</div></div>
    <div class="sim-stat"><div class="sim-stat-val">${annRet}%</div><div class="sim-stat-label">Annual Return</div></div>
    <div class="sim-stat"><div class="sim-stat-val">~${maxDD}%</div><div class="sim-stat-label">Est. Max Drawdown</div></div>
  `;

  const ctx = document.getElementById('growthChart').getContext('2d');
  if (growthChart) growthChart.destroy();
  growthChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [
        {
          label: 'Base Growth',
          data: baseVals,
          borderColor: '#c9a227',
          backgroundColor: 'rgba(201,162,39,.1)',
          fill: false,
          tension: 0.3,
          borderWidth: 3,
          pointRadius: 4,
          pointBackgroundColor: '#c9a227'
        },
        {
          label: 'Upside Scenario',
          data: upperVals,
          borderColor: '#10b981',
          backgroundColor: 'rgba(16,185,129,.05)',
          fill: false,
          tension: 0.3,
          borderWidth: 1.5,
          borderDash: [6,3],
          pointRadius: 0
        },
        {
          label: 'Downside Scenario',
          data: lowerVals,
          borderColor: '#ef4444',
          backgroundColor: 'rgba(239,68,68,.05)',
          fill: false,
          tension: 0.3,
          borderWidth: 1.5,
          borderDash: [6,3],
          pointRadius: 0
        }
      ]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { labels: { color: '#94a3b8', font: { size: 11 } } },
        tooltip: {
          callbacks: {
            label: ctx => `${ctx.dataset.label}: $${ctx.raw.toLocaleString()}`
          }
        }
      },
      scales: {
        x: { grid: { color: 'rgba(255,255,255,.05)' }, ticks: { color: '#64748b' } },
        y: {
          grid: { color: 'rgba(255,255,255,.05)' },
          ticks: {
            color: '#64748b',
            callback: v => '$' + (v/1000).toFixed(0) + 'k'
          }
        }
      }
    }
  });
}

function setScenario(s, btn) {
  currentScenario = s;
  document.querySelectorAll('.scenario-btns .btn-chip').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  drawGrowthChart(s);
}

function goToAIAnalysis() {
  // Pre-fill analysis form with risk profile
  const select = document.getElementById('riskSelect');
  const riskMap = {
    conservative: 'conservative',
    moderatelyConservative: 'conservative',
    moderate: 'moderate',
    moderatelyAggressive: 'aggressive',
    aggressive: 'very-aggressive'
  };
  if (select) select.value = riskMap[userRiskProfile] || 'moderate';
  switchTab('analysis');
}

// ══════════════════════════════════════════
// TAB 3 – AI ANALYSIS
// ══════════════════════════════════════════

function runAIAnalysis() {
  const amount = parseFloat(document.getElementById('investAmount').value) || 10000;
  const horizon = parseInt(document.getElementById('horizon').value);
  const risk = document.getElementById('riskSelect').value;
  const outlook = document.getElementById('marketOutlook').value;

  const output = document.getElementById('analysisOutput');
  output.innerHTML = `
    <div class="placeholder-state">
      <div style="font-size:2rem" class="spin">⚙️</div>
      <p>Analyzing portfolio parameters…</p>
    </div>
  `;

  // Simulate AI analysis with a delay
  setTimeout(() => {
    const allocation = getOptimalAllocation(risk, outlook);
    const projectedReturn = calculateProjectedReturn(allocation, horizon);
    const projectedValue = amount * projectedReturn.multiplier;
    const riskScore = getRiskScore(risk);
    const recommendations = generateRecommendations(risk, outlook, horizon, amount);

    output.innerHTML = `
      <div class="analysis-results fade-in">
        <div class="analysis-hero-stat">
          <div class="ah-stat">
            <div class="ah-val" style="color:var(--green)">$${Math.round(projectedValue).toLocaleString()}</div>
            <div class="ah-label">Projected Value (${horizon}yr)</div>
          </div>
          <div class="ah-stat">
            <div class="ah-val" style="color:var(--accent)">${projectedReturn.annualReturn}%</div>
            <div class="ah-label">Expected Annual Return</div>
          </div>
          <div class="ah-stat">
            <div class="ah-val" style="color:var(--blue2)">${projectedReturn.sharpe}</div>
            <div class="ah-label">Est. Sharpe Ratio</div>
          </div>
        </div>

        <div class="ai-recommendation">
          <div class="ai-rec-header">
            <div class="ai-rec-icon">♛</div>
            <div>
              <div class="ai-rec-title">MonarchAI Recommendation</div>
              <div class="ai-rec-subtitle">${capitalizeStr(risk)} • ${capitalizeStr(outlook)} Outlook • ${horizon}-Year Horizon</div>
            </div>
          </div>
          <div class="ai-rec-body">${recommendations}</div>
        </div>

        <div class="allocation-breakdown">
          <h4>Optimal Allocation</h4>
          ${Object.entries(allocation).map(([name, data]) => `
            <div class="alloc-bar-item">
              <div class="alloc-bar-label">
                <span>${name}</span>
                <strong style="color:${data.color}">${data.pct}%</strong>
              </div>
              <div class="alloc-bar-track">
                <div class="alloc-bar-fill" style="width:${data.pct}%;background:${data.color}"></div>
              </div>
            </div>
          `).join('')}
        </div>

        <div class="risk-score-display">
          <div class="risk-gauge">
            <svg viewBox="0 0 80 80">
              <circle cx="40" cy="40" r="34" fill="none" stroke="rgba(255,255,255,.1)" stroke-width="6"/>
              <circle cx="40" cy="40" r="34" fill="none"
                stroke="${riskScore.color}"
                stroke-width="6"
                stroke-dasharray="${2*Math.PI*34}"
                stroke-dashoffset="${2*Math.PI*34 * (1 - riskScore.val/100)}"
                transform="rotate(-90 40 40)"
                stroke-linecap="round"/>
            </svg>
            <div class="risk-gauge-val" style="color:${riskScore.color}">${riskScore.val}</div>
          </div>
          <div class="risk-score-info">
            <h4>Risk Score: ${riskScore.label}</h4>
            <p>${riskScore.desc}</p>
          </div>
        </div>
      </div>
    `;

    renderBenchmarkChart(allocation, projectedReturn.annualReturn, horizon);
    document.getElementById('benchSection').style.display = 'block';
  }, 1400);
}

function getOptimalAllocation(risk, outlook) {
  const base = {
    conservative: {
      'US Equity':        { pct: 20, color: '#3b82f6' },
      'Intl Equity':      { pct: 10, color: '#8b5cf6' },
      'Bonds':            { pct: 45, color: '#f59e0b' },
      'Real Estate':      { pct: 10, color: '#ef4444' },
      'Commodities':      { pct: 5,  color: '#d97706' },
      'Cash & MM':        { pct: 10, color: '#64748b' }
    },
    moderate: {
      'US Equity':        { pct: 40, color: '#3b82f6' },
      'Intl Equity':      { pct: 20, color: '#8b5cf6' },
      'Bonds':            { pct: 25, color: '#f59e0b' },
      'Real Estate':      { pct: 10, color: '#ef4444' },
      'Commodities':      { pct: 5,  color: '#d97706' },
      'Cash & MM':        { pct: 0,  color: '#64748b' }
    },
    aggressive: {
      'US Equity':        { pct: 55, color: '#3b82f6' },
      'Intl Equity':      { pct: 25, color: '#8b5cf6' },
      'Bonds':            { pct: 5,  color: '#f59e0b' },
      'Real Estate':      { pct: 10, color: '#ef4444' },
      'Commodities':      { pct: 5,  color: '#d97706' },
      'Cash & MM':        { pct: 0,  color: '#64748b' }
    },
    'very-aggressive': {
      'US Equity':        { pct: 60, color: '#3b82f6' },
      'Intl Equity':      { pct: 25, color: '#8b5cf6' },
      'Bonds':            { pct: 0,  color: '#f59e0b' },
      'Real Estate':      { pct: 10, color: '#ef4444' },
      'Commodities':      { pct: 5,  color: '#d97706' },
      'Cash & MM':        { pct: 0,  color: '#64748b' }
    }
  };

  const alloc = JSON.parse(JSON.stringify(base[risk] || base.moderate));

  // Adjust for market outlook
  if (outlook === 'bullish') {
    adjustAlloc(alloc, 'US Equity', 5);
    adjustAlloc(alloc, 'Cash & MM', -5);
  } else if (outlook === 'bearish') {
    adjustAlloc(alloc, 'Bonds', 5);
    adjustAlloc(alloc, 'US Equity', -5);
  }

  return alloc;
}

function adjustAlloc(alloc, name, delta) {
  if (alloc[name]) alloc[name].pct = Math.max(0, alloc[name].pct + delta);
}

function calculateProjectedReturn(alloc, horizon) {
  const returnMap = {
    'US Equity': 0.105, 'Intl Equity': 0.085, 'Bonds': 0.055,
    'Real Estate': 0.09, 'Commodities': 0.06, 'Cash & MM': 0.045
  };
  const stdMap = {
    'US Equity': 0.18, 'Intl Equity': 0.20, 'Bonds': 0.07,
    'Real Estate': 0.15, 'Commodities': 0.22, 'Cash & MM': 0.01
  };

  let portReturn = 0, portVariance = 0;
  Object.entries(alloc).forEach(([name, data]) => {
    const w = data.pct / 100;
    portReturn += w * (returnMap[name] || 0.07);
    portVariance += Math.pow(w * (stdMap[name] || 0.15), 2);
  });

  const annualReturn = (portReturn * 100).toFixed(2);
  const multiplier = Math.pow(1 + portReturn, horizon);
  const sharpe = (portReturn / Math.sqrt(portVariance)).toFixed(2);

  return { annualReturn, multiplier, sharpe };
}

function getRiskScore(risk) {
  const map = {
    conservative: { val: 25, label: 'Conservative', color: '#10b981', desc: 'Low volatility, capital preservation focus.' },
    moderate: { val: 55, label: 'Moderate', color: '#f59e0b', desc: 'Balanced growth and downside protection.' },
    aggressive: { val: 75, label: 'Aggressive', color: '#f97316', desc: 'Growth-oriented, accepts significant swings.' },
    'very-aggressive': { val: 92, label: 'Very Aggressive', color: '#ef4444', desc: 'Maximum growth potential with high volatility.' }
  };
  return map[risk] || map.moderate;
}

function generateRecommendations(risk, outlook, horizon, amount) {
  const recs = {
    conservative: `Given your <strong>conservative risk profile</strong>, we recommend anchoring your portfolio in high-quality bonds (Treasuries + investment-grade corporates) complemented by dividend-paying US equities. With a ${horizon}-year horizon, your ${formatAmount(amount)} can compound steadily while maintaining low volatility. Consider <strong>Vanguard Total Bond (BND)</strong> as a core fixed-income position alongside <strong>Dividend Appreciation ETF (VIG)</strong> for equity exposure.`,
    moderate: `Your <strong>moderate risk profile</strong> suits a classic growth-income blend. With ${horizon} years and a ${capitalizeStr(outlook)} market outlook, we recommend a 60/40 core with tactical tilts — overweight international equity for valuation upside and maintain a 25% bond sleeve for rebalancing optionality. <strong>VTI + VXUS + BND</strong> provide a low-cost, globally diversified foundation for your ${formatAmount(amount)} portfolio.`,
    aggressive: `Your <strong>aggressive profile</strong> and ${horizon}-year horizon support a growth-dominant allocation. With a ${capitalizeStr(outlook)} outlook, maximize equity concentration across US mega-cap and emerging market exposure. Consider <strong>QQQ (NASDAQ-100)</strong> for tech-driven growth, <strong>VWO</strong> for emerging markets upside, and a small real estate sleeve via <strong>VNQ</strong>. Your ${formatAmount(amount)} has strong compounding potential over ${horizon} years.`,
    'very-aggressive': `Your <strong>very aggressive profile</strong> calls for maximum equity allocation with satellite positions in high-growth segments. With ${horizon} years of runway, sector ETFs (semiconductors, AI, clean energy) alongside a core <strong>SPY/QQQ</strong> position can drive outsized returns. Consider 5% in <strong>crypto ETFs (IBIT)</strong> for asymmetric exposure. This ${formatAmount(amount)} portfolio targets the highest risk-adjusted return over your horizon.`
  };
  return recs[risk] || recs.moderate;
}

function formatAmount(n) { return '$' + parseFloat(n).toLocaleString(); }
function capitalizeStr(s) { return s.charAt(0).toUpperCase() + s.slice(1).replace('-', ' '); }

function renderBenchmarkChart(alloc, annReturn, horizon) {
  const ctx = document.getElementById('benchChart').getContext('2d');
  const years = parseInt(horizon);
  const labels = Array.from({length: years+1}, (_, i) => i === 0 ? 'Now' : `Yr${i}`);

  const r = parseFloat(annReturn) / 100;
  const portfolioVals = labels.map((_, i) => Math.round(10000 * Math.pow(1+r, i)));
  const sp500Vals    = labels.map((_, i) => Math.round(10000 * Math.pow(1.103, i)));
  const bondVals     = labels.map((_, i) => Math.round(10000 * Math.pow(1.055, i)));

  if (benchChart) benchChart.destroy();
  benchChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [
        { label: 'Your Portfolio', data: portfolioVals, borderColor: '#c9a227', backgroundColor: 'rgba(201,162,39,.08)', fill: true, tension: 0.3, borderWidth: 2.5 },
        { label: 'S&P 500',       data: sp500Vals,    borderColor: '#3b82f6', fill: false, tension: 0.3, borderWidth: 1.5, borderDash: [5,3] },
        { label: 'Bonds Only',    data: bondVals,     borderColor: '#64748b', fill: false, tension: 0.3, borderWidth: 1.5, borderDash: [3,3] }
      ]
    },
    options: {
      responsive: true,
      plugins: { legend: { labels: { color: '#94a3b8', font: { size: 11 } } } },
      scales: {
        x: { grid: { color: 'rgba(255,255,255,.04)' }, ticks: { color: '#64748b' } },
        y: { grid: { color: 'rgba(255,255,255,.04)' }, ticks: { color: '#64748b', callback: v => '$'+(v/1000).toFixed(0)+'k' } }
      }
    }
  });
}

// ══════════════════════════════════════════
// MARKET INSIGHTS
// ══════════════════════════════════════════
const MARKET_INSIGHTS = [
  { cat: 'Equities', title: 'AI & Semiconductor Supercycle', body: 'Demand for AI infrastructure (data centers, GPUs, networking) continues to accelerate, driving above-market returns in the tech and semiconductor sectors. NVDA, AMD, and TSM remain key beneficiaries.', badge: 'Positive', badgeClass: 'badge-positive', impact: '↑ Technology & Growth ETFs' },
  { cat: 'Fixed Income', title: 'Rate Cut Cycle Underway', body: 'Central banks have pivoted to easing, with multiple cuts expected. Duration extension in bond portfolios should benefit prices as yields normalize toward long-term averages.', badge: 'Positive', badgeClass: 'badge-positive', impact: '↑ Long-Duration Bonds' },
  { cat: 'International', title: 'EM Rebound on Dollar Weakness', body: 'A weaker US dollar boosts emerging market returns for USD-based investors. India and Southeast Asia show particularly strong growth fundamentals vs. developed markets.', badge: 'Positive', badgeClass: 'badge-positive', impact: '↑ VWO, EEM ETFs' },
  { cat: 'Real Estate', title: 'Data Center REITs Outperform', body: 'AI infrastructure buildout has created unprecedented demand for data center capacity. Digital REITs like AMT and EQIX are benefiting from multi-year lease commitments from hyperscalers.', badge: 'Positive', badgeClass: 'badge-positive', impact: '↑ Digital REIT Sector' },
  { cat: 'Commodities', title: 'Gold Near All-Time Highs', body: 'Central bank gold purchases and safe-haven demand amid geopolitical uncertainty have pushed gold above $2,500/oz. Serves as portfolio hedge against inflation and systemic risk.', badge: 'Neutral', badgeClass: 'badge-neutral', impact: '↔ GLD, IAU ETFs' },
  { cat: 'Risk', title: 'Geopolitical Uncertainty Elevated', body: 'Ongoing conflicts and trade tensions create volatility tail risks. Consider maintaining bond allocation as ballast and avoiding excessive concentration in geopolitically exposed sectors.', badge: 'Caution', badgeClass: 'badge-negative', impact: '↓ Emerging Markets (selective)' }
];

function renderInsights() {
  document.getElementById('insightsGrid').innerHTML = MARKET_INSIGHTS.map(ins => `
    <div class="insight-card fade-in">
      <div class="insight-header">
        <span class="insight-category">${ins.cat}</span>
        <span class="insight-badge ${ins.badgeClass}">${ins.badge}</span>
      </div>
      <div class="insight-title">${ins.title}</div>
      <div class="insight-body">${ins.body}</div>
      <div class="insight-impact">${ins.impact}</div>
    </div>
  `).join('');
}

// ══════════════════════════════════════════
// INIT
// ══════════════════════════════════════════
(function init() {
  renderInstruments();
  renderGlossary();
  renderQuizStep();
  renderInsights();
})();
