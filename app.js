const SYMBOLS = {
  "OANDA:XAUUSD": {title:"Gold / US Dollar", short:"XAUUSD"},
  "BINANCE:BTCUSDT": {title:"Bitcoin / Tether", short:"BTCUSDT"},
  "FX:EURUSD": {title:"Euro / US Dollar", short:"EURUSD"},
  "NASDAQ:AAPL": {title:"Apple Inc.", short:"AAPL"},
  "NASDAQ:NVDA": {title:"NVIDIA Corporation", short:"NVDA"},
  "BINANCE:ETHUSDT": {title:"Ethereum / Tether", short:"ETHUSDT"}
};
let currentSymbol = "OANDA:XAUUSD";
let widgetTimer;

function renderChart(symbol) {
  currentSymbol = SYMBOLS[symbol] ? symbol : "OANDA:XAUUSD";
  const item = SYMBOLS[currentSymbol];
  document.getElementById("chartTitle").innerHTML = `${item.title} <span class="symbol-pill">${item.short}</span>`;
  document.getElementById("symbolSelect").value = currentSymbol;
  document.querySelectorAll(".market-card").forEach(card => card.classList.toggle("selected", card.dataset.symbol === currentSymbol));
  const container = document.getElementById("tradingview_chart");
  container.innerHTML = '<div class="chart-loading"><div class="loader"></div><span>Loading chart…</span></div>';
  clearTimeout(widgetTimer);
  widgetTimer = setTimeout(() => {
    const params = new URLSearchParams({
      symbol: currentSymbol,
      interval: "15",
      timezone: "Etc/UTC",
      theme: document.body.classList.contains("light") ? "light" : "dark",
      style: "1",
      locale: "en",
      enable_publishing: "false",
      allow_symbol_change: "true",
      calendar: "false",
      hide_top_toolbar: "false",
      hide_legend: "false",
      save_image: "false",
      studies: "[]",
      withdateranges: "true",
      details: "true",
      hotlist: "false",
      hide_side_toolbar: "false",
      support_host: "https://www.tradingview.com"
    });
    const iframe = document.createElement("iframe");
    iframe.title = `${item.title} interactive chart`;
    iframe.loading = "lazy";
    iframe.referrerPolicy = "origin";
    iframe.src = `https://www.tradingview.com/widgetembed/?${params.toString()}`;
    container.replaceChildren(iframe);
  }, 120);
}

document.querySelectorAll("[data-symbol]").forEach(el => {
  el.addEventListener("click", () => {
    const symbol = el.dataset.symbol;
    if (SYMBOLS[symbol]) renderChart(symbol);
    document.getElementById("chartPanel").scrollIntoView({behavior:"smooth",block:"start"});
  });
});
document.getElementById("symbolSelect").addEventListener("change", e => renderChart(e.target.value));

document.getElementById("themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("light");
  renderChart(currentSymbol);
});

const today = new Date();
document.getElementById("todayLabel").textContent = today.toLocaleDateString(undefined,{weekday:"short",month:"short",day:"numeric"}).toUpperCase();
document.getElementById("year").textContent = today.getFullYear();

let virtualBalance = 10000;
let trades = [];
const balanceEl = document.getElementById("balance");
const historyEl = document.getElementById("tradeHistory");
function updatePaper() {
  balanceEl.textContent = virtualBalance.toLocaleString("en-US",{style:"currency",currency:"USD"});
  if (!trades.length) {
    historyEl.innerHTML = '<p class="empty-state">No practice trades yet.</p>';
    return;
  }
  historyEl.innerHTML = trades.slice(0,5).map(t => `
    <div class="history-row">
      <span><b class="${t.side === "BUY" ? "buy-text" : "sell-text"}">${t.side}</b> · ${escapeHtml(t.symbol)}</span>
      <span>${t.amount.toLocaleString("en-US",{style:"currency",currency:"USD"})}</span>
    </div>`).join("");
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
document.getElementById("tradeForm").addEventListener("submit", e => {
  e.preventDefault();
  const amount = Number(document.getElementById("tradeAmount").value);
  const side = document.getElementById("tradeSide").value;
  const symbol = document.getElementById("tradeSymbol").value;
  const msg = document.getElementById("formMessage");
  if (!Number.isFinite(amount) || amount <= 0 || amount > virtualBalance) {
    msg.textContent = "Enter an amount greater than $0 and no more than your virtual balance.";
    msg.style.color = "#ff9aa4";
    return;
  }
  virtualBalance -= amount;
  trades.unshift({amount,side,symbol,time:Date.now()});
  msg.textContent = "Practice entry recorded. No real order was sent.";
  msg.style.color = "#55d6ad";
  updatePaper();
});
document.getElementById("resetPaper").addEventListener("click", () => {
  virtualBalance = 10000;
  trades = [];
  document.getElementById("formMessage").textContent = "Simulator reset to $10,000 virtual funds.";
  document.getElementById("formMessage").style.color = "";
  updatePaper();
});
document.querySelectorAll(".nav-item").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const target = btn.dataset.panel;
    const el = target === "chart" ? document.getElementById("chartPanel") : target === "watchlist" ? document.getElementById("watchPanel") : document.getElementById("paperPanel");
    el.scrollIntoView({behavior:"smooth",block:"start"});
  });
});
renderChart(currentSymbol);
updatePaper();
