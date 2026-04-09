const appData = {
  summary: {
    netWorth: 12486200,
    dailyPnL: 86540,
    monthlyIncrease: 972400,
    cash: 1250000,
    annualReturn: 12.8,
    dividendForecast: 248000,
    riskScore: 63,
    riskNote: "成長型配置偏高",
    dividendDate: "4 月 18 日",
    dividendNote: "預估股息入帳 NT$ 21,300",
  },
  ranges: {
    "1d": { growth: 0.72, points: [46, 44, 52, 49, 57, 53, 59, 55] },
    "1w": { growth: 2.36, points: [66, 63, 58, 54, 50, 47, 43, 39] },
    "1m": { growth: 8.42, points: [72, 65, 68, 55, 53, 41, 35, 25] },
    "1y": { growth: 18.64, points: [79, 74, 70, 63, 58, 49, 37, 22] },
  },
  allocations: [
    { key: "stock", label: "股票", percent: 46, value: 5740000, color: "#8deeb8" },
    { key: "etf", label: "ETF", percent: 28, value: 3490000, color: "#90cbff" },
    { key: "bond", label: "債券", percent: 16, value: 1990000, color: "#ffd27d" },
    { key: "cash", label: "現金", percent: 10, value: 1250000, color: "#f1eef7" },
  ],
  holdings: [
    {
      id: "2330",
      badge: "TS",
      name: "2330 台積電",
      type: "Taiwan Equity",
      category: "stock",
      value: 2980000,
      returnRate: 14.6,
      weight: 23.9,
      dividend: 52000,
      summary: "AI 與高效能運算需求持續支撐獲利預期，短線波動可接受，但集中度需控制。",
    },
    {
      id: "VOO",
      badge: "VO",
      name: "VOO",
      type: "S&P 500 ETF",
      category: "etf",
      value: 1860000,
      returnRate: 9.2,
      weight: 14.9,
      dividend: 21300,
      summary: "核心配置穩定，適合長期定投，波動低於科技成長股。",
    },
    {
      id: "QQQ",
      badge: "QQ",
      name: "QQQ",
      type: "Nasdaq ETF",
      category: "etf",
      value: 1240000,
      returnRate: 18.1,
      weight: 9.9,
      dividend: 9800,
      summary: "成長性最強，但與台積電的科技曝險有重疊，需注意集中度。",
    },
    {
      id: "TLT",
      badge: "TL",
      name: "TLT",
      type: "Bond ETF",
      category: "bond",
      value: 980000,
      returnRate: -2.4,
      weight: 7.8,
      dividend: 18200,
      summary: "用來平衡波動與現金流，受利率預期影響較大。",
    },
    {
      id: "0056",
      badge: "56",
      name: "0056 高股息",
      type: "Taiwan ETF",
      category: "etf",
      value: 920000,
      returnRate: 6.8,
      weight: 7.4,
      dividend: 33800,
      summary: "高股息部位提供現金流，但報酬爆發力不如成長型標的。",
    },
  ],
};

const state = {
  range: "1m",
  filter: "all",
  selectedHoldingId: "2330",
  selectedAllocationKey: "stock",
};

const netWorthEl = document.querySelector("#net-worth");
const netGrowthEl = document.querySelector("#net-growth");
const heroSubtextEl = document.querySelector("#hero-subtext");
const cashValueEl = document.querySelector("#cash-value");
const annualReturnEl = document.querySelector("#annual-return");
const dividendForecastEl = document.querySelector("#dividend-forecast");
const largestHoldingEl = document.querySelector("#largest-holding");
const largestHoldingShareEl = document.querySelector("#largest-holding-share");
const riskScoreEl = document.querySelector("#risk-score");
const riskNoteEl = document.querySelector("#risk-note");
const dividendDateEl = document.querySelector("#dividend-date");
const dividendNoteEl = document.querySelector("#dividend-note");
const allocationListEl = document.querySelector("#allocation-list");
const allocationRingEl = document.querySelector("#allocation-ring");
const allocationFocusLabelEl = document.querySelector("#allocation-focus-label");
const allocationFocusValueEl = document.querySelector("#allocation-focus-value");
const holdingListEl = document.querySelector("#holding-list");
const chartAreaEl = document.querySelector("#chart-area");
const chartLineEl = document.querySelector("#chart-line");
const chartPointsEl = document.querySelector("#chart-points");
const detailTypeEl = document.querySelector("#detail-type");
const detailNameEl = document.querySelector("#detail-name");
const detailReturnEl = document.querySelector("#detail-return");
const detailSummaryEl = document.querySelector("#detail-summary");
const detailValueEl = document.querySelector("#detail-value");
const detailWeightEl = document.querySelector("#detail-weight");
const detailDividendEl = document.querySelector("#detail-dividend");

function formatCurrency(value) {
  return `NT$ ${value.toLocaleString("zh-TW")}`;
}

function formatCompactCurrency(value) {
  if (value >= 1000000) {
    return `NT$ ${(value / 1000000).toFixed(2).replace(/\.00$/, "")}M`;
  }

  if (value >= 1000) {
    return `NT$ ${(value / 1000).toFixed(0)}K`;
  }

  return formatCurrency(value);
}

function formatPercent(value) {
  const sign = value > 0 ? "+" : "";
  return `${sign}${value.toFixed(2).replace(/\.00$/, "")}%`;
}

function renderSummary() {
  const rangeData = appData.ranges[state.range];
  const largestHolding = [...appData.holdings].sort((a, b) => b.weight - a.weight)[0];

  netWorthEl.textContent = formatCurrency(appData.summary.netWorth);
  netGrowthEl.textContent = formatPercent(rangeData.growth);
  netGrowthEl.classList.toggle("positive", rangeData.growth >= 0);
  netGrowthEl.classList.toggle("negative", rangeData.growth < 0);
  heroSubtextEl.textContent =
    `今日損益 + ${formatCurrency(appData.summary.dailyPnL)}，較上月增加 ${formatCurrency(appData.summary.monthlyIncrease)}`;
  cashValueEl.textContent = formatCompactCurrency(appData.summary.cash);
  annualReturnEl.textContent = `${appData.summary.annualReturn}%`;
  dividendForecastEl.textContent = formatCompactCurrency(appData.summary.dividendForecast);
  largestHoldingEl.textContent = largestHolding.name;
  largestHoldingShareEl.textContent = `佔總資產 ${largestHolding.weight}%`;
  riskScoreEl.textContent = `${appData.summary.riskScore} / 100`;
  riskNoteEl.textContent = appData.summary.riskNote;
  dividendDateEl.textContent = appData.summary.dividendDate;
  dividendNoteEl.textContent = appData.summary.dividendNote;
}

function buildAreaPolygon(points) {
  const steps = points.map((point, index) => {
    const x = (index / (points.length - 1)) * 100;
    return `${x}% ${point}%`;
  });

  return `polygon(${steps.join(", ")}, 100% 100%, 0% 100%)`;
}

function buildLinePolygon(points) {
  const top = points.map((point, index) => {
    const x = (index / (points.length - 1)) * 100;
    return `${x}% ${point}%`;
  });

  const bottom = [...points]
    .reverse()
    .map((point, reverseIndex) => {
      const index = points.length - 1 - reverseIndex;
      const x = (index / (points.length - 1)) * 100;
      return `${x}% ${Math.min(point + 5, 100)}%`;
    });

  return `polygon(${top.concat(bottom).join(", ")})`;
}

function renderChart() {
  const { points } = appData.ranges[state.range];
  chartAreaEl.style.clipPath = buildAreaPolygon(points);
  chartLineEl.style.clipPath = buildLinePolygon(points);
  chartPointsEl.innerHTML = "";

  points.forEach((point, index) => {
    const x = (index / (points.length - 1)) * 100;
    const pointEl = document.createElement("span");
    pointEl.className = "chart-point";
    pointEl.style.left = `${x}%`;
    pointEl.style.top = `${point}%`;
    pointEl.style.transform = "translate(-50%, -50%)";
    chartPointsEl.appendChild(pointEl);
  });
}

function renderAllocations() {
  allocationListEl.innerHTML = "";

  appData.allocations.forEach((item) => {
    const article = document.createElement("article");
    article.className = "allocation-item";
    if (item.key === state.selectedAllocationKey) {
      article.classList.add("active");
    }
    article.dataset.key = item.key;
    article.innerHTML = `
      <div class="asset-line">
        <span class="dot ${item.key}"></span>
        <strong>${item.label}</strong>
      </div>
      <span>${formatCompactCurrency(item.value)}</span>
    `;
    article.addEventListener("click", () => {
      state.selectedAllocationKey = item.key;
      renderAllocations();
    });
    allocationListEl.appendChild(article);
  });

  const selected = appData.allocations.find((item) => item.key === state.selectedAllocationKey);
  allocationFocusLabelEl.textContent = selected.label;
  allocationFocusValueEl.textContent = `${selected.percent}%`;
  allocationRingEl.style.background = `
    radial-gradient(circle, rgba(19, 13, 28, 1) 44%, transparent 45%),
    conic-gradient(
      #8deeb8 0 46%,
      #90cbff 46% 74%,
      #ffd27d 74% 90%,
      rgba(255, 255, 255, 0.2) 90% 100%
    )
  `;
}

function getFilteredHoldings() {
  if (state.filter === "all") {
    return appData.holdings;
  }

  return appData.holdings.filter((holding) => holding.category === state.filter);
}

function renderHoldingDetail() {
  const selected = appData.holdings.find((holding) => holding.id === state.selectedHoldingId) || appData.holdings[0];
  detailTypeEl.textContent = selected.type;
  detailNameEl.textContent = selected.name;
  detailReturnEl.textContent = formatPercent(selected.returnRate);
  detailReturnEl.classList.toggle("positive", selected.returnRate >= 0);
  detailReturnEl.classList.toggle("negative", selected.returnRate < 0);
  detailSummaryEl.textContent = selected.summary;
  detailValueEl.textContent = formatCompactCurrency(selected.value);
  detailWeightEl.textContent = `${selected.weight}%`;
  detailDividendEl.textContent = formatCompactCurrency(selected.dividend);
}

function renderHoldings() {
  const filtered = getFilteredHoldings();
  holdingListEl.innerHTML = "";

  if (!filtered.some((holding) => holding.id === state.selectedHoldingId)) {
    state.selectedHoldingId = filtered[0]?.id || appData.holdings[0].id;
  }

  filtered.forEach((holding) => {
    const article = document.createElement("article");
    article.className = "holding-row";
    if (holding.id === state.selectedHoldingId) {
      article.classList.add("active");
    }
    article.innerHTML = `
      <div class="holding-main">
        <div class="asset-badge">${holding.badge}</div>
        <div>
          <strong>${holding.name}</strong>
          <p>${holding.type}</p>
        </div>
      </div>
      <div class="holding-side">
        <strong>${formatCompactCurrency(holding.value)}</strong>
        <span class="${holding.returnRate >= 0 ? "positive" : "negative"}">${formatPercent(holding.returnRate)}</span>
      </div>
    `;
    article.addEventListener("click", () => {
      state.selectedHoldingId = holding.id;
      renderHoldings();
    });
    holdingListEl.appendChild(article);
  });

  renderHoldingDetail();
}

function bindEvents() {
  document.querySelectorAll(".range-tab").forEach((button) => {
    button.addEventListener("click", () => {
      state.range = button.dataset.range;
      document.querySelectorAll(".range-tab").forEach((tab) => tab.classList.remove("active"));
      button.classList.add("active");
      renderSummary();
      renderChart();
    });
  });

  document.querySelectorAll(".filter-chip").forEach((button) => {
    button.addEventListener("click", () => {
      state.filter = button.dataset.filter;
      document.querySelectorAll(".filter-chip").forEach((chip) => chip.classList.remove("active"));
      button.classList.add("active");
      renderHoldings();
    });
  });
}

function init() {
  renderSummary();
  renderChart();
  renderAllocations();
  renderHoldings();
  bindEvents();
}

init();
