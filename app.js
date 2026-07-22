// ---------- helpers ----------
function fmtUsd(n){
  if (n >= 1e9) return "$" + (n/1e9).toFixed(2) + "B";
  if (n >= 1e6) return "$" + (n/1e6).toFixed(2) + "M";
  return "$" + n.toFixed(2);
}
function fmtInt(n){ return n.toLocaleString("en-US"); }

function iconEl(item){
  const el = document.createElement("div");
  el.className = "app-icon";
  el.style.background = item.bg || "#22304A";
  el.innerHTML = iconMarkup(item.icon);
  return el;
}

// ---------- render: app-style rows (Wallets, DEXes, DeFi, Games, Utils, NFTs, Tools, System) ----------
function renderAppList(targetId, items){
  const ul = document.getElementById(targetId);
  ul.innerHTML = "";
  items.forEach(item => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.className = "app-row";
    a.href = item.href;
    a.target = "_blank";
    a.rel = "noopener";
    a.appendChild(iconEl(item));
    const textWrap = document.createElement("div");
    textWrap.className = "app-text";
    const name = document.createElement("div");
    name.className = "app-name";
    name.textContent = item.name;
    textWrap.appendChild(name);
    if (item.desc){
      const desc = document.createElement("div");
      desc.className = "app-desc";
      desc.textContent = item.desc;
      textWrap.appendChild(desc);
    }
    a.appendChild(textWrap);
    li.appendChild(a);
    ul.appendChild(li);
  });
}

// ---------- render: tokens ----------
function renderTokens(){
  const ul = document.getElementById("tokensList");
  ul.innerHTML = "";

  function group(title, tokens, href){
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.className = "token-group-title";
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener";
    const avatars = document.createElement("div");
    avatars.className = "token-avatars";
    tokens.forEach(t => {
      const av = document.createElement("div");
      av.className = "mini-avatar";
      av.style.background = t.color;
      av.textContent = t.symbol[0];
      avatars.appendChild(av);
    });
    const label = document.createElement("span");
    label.textContent = title;
    a.appendChild(avatars);
    a.appendChild(label);
    li.appendChild(a);
    ul.appendChild(li);
  }

  group("Most visited", MOST_VISITED_TOKENS, "https://tonviewer.com/tokens");
  group("Recently added", RECENTLY_ADDED_TOKENS, "https://tonviewer.com/tokens?section=recently");
}

// ---------- render: wallet addresses ----------
function renderAddresses(){
  const ul = document.getElementById("addressesList");
  ul.innerHTML = "";
  WALLET_ADDRESSES.forEach(d => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.className = "addr-row";
    a.href = d.href;
    a.target = "_blank";
    a.rel = "noopener";
    const label = document.createElement("div");
    label.className = "addr-label";
    label.textContent = d.label;
    const sample = document.createElement("div");
    sample.className = "addr-sample";
    sample.textContent = d.sample;
    a.appendChild(label);
    a.appendChild(sample);
    li.appendChild(a);
    ul.appendChild(li);
  });
}

// ---------- render: auctions ----------
function renderAuctions(targetId, items){
  const ul = document.getElementById(targetId);
  ul.innerHTML = "";
  items.forEach(d => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.className = "auction-row";
    a.href = d.href;
    a.target = "_blank";
    a.rel = "noopener";
    const left = document.createElement("div");
    const name = document.createElement("div");
    name.className = "auction-name";
    name.textContent = d.name;
    const meta = document.createElement("div");
    meta.className = "auction-meta";
    meta.textContent = d.meta;
    left.appendChild(name);
    left.appendChild(meta);
    const price = document.createElement("div");
    price.className = "auction-price";
    price.textContent = d.price;
    a.appendChild(left);
    a.appendChild(price);
    li.appendChild(a);
    ul.appendChild(li);
  });
}

// ---------- render: news ----------
function renderNews(){
  const ul = document.getElementById("newsList");
  ul.innerHTML = "";
  NEWS.forEach(n => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.className = "news-row";
    a.href = n.href;
    a.target = "_blank";
    a.rel = "noopener";
    const thumb = document.createElement("div");
    thumb.className = "news-thumb";
    thumb.style.background = `linear-gradient(135deg, ${n.grad[0]}, ${n.grad[1]})`;
    const textWrap = document.createElement("div");
    const title = document.createElement("div");
    title.className = "news-title";
    title.textContent = n.title;
    const meta = document.createElement("div");
    meta.className = "news-meta";
    meta.textContent = n.source + " · " + n.date;
    textWrap.appendChild(title);
    textWrap.appendChild(meta);
    a.appendChild(thumb);
    a.appendChild(textWrap);
    li.appendChild(a);
    ul.appendChild(li);
  });
}

// ---------- render: footer links ----------
function renderFooterLinks(){
  const nav = document.getElementById("footerLinks");
  nav.innerHTML = "";
  FOOTER_LINKS.forEach(f => {
    const a = document.createElement("a");
    a.href = f.href;
    a.target = "_blank";
    a.rel = "noopener";
    a.textContent = f.label;
    nav.appendChild(a);
  });
}

// ---------- render: bar split + legend ----------
function renderSplit(barId, legendId, dataArr){
  const bar = document.getElementById(barId);
  bar.innerHTML = "";
  dataArr.forEach(d => {
    const span = document.createElement("span");
    span.style.width = d.pct + "%";
    span.style.background = d.color;
    bar.appendChild(span);
  });

  const legend = document.getElementById(legendId);
  legend.innerHTML = "";
  dataArr.forEach(d => {
    const li = document.createElement("li");
    const dot = document.createElement("span");
    dot.className = "dot";
    dot.style.background = d.color;
    const label = document.createElement("span");
    label.textContent = d.label;
    const pct = document.createElement("span");
    pct.className = "pct";
    pct.textContent = d.pct + "%";
    li.appendChild(dot);
    li.appendChild(label);
    li.appendChild(pct);
    legend.appendChild(li);
  });
}

// ---------- sparkline (price) ----------
function drawSparkline(values){
  const svg = document.getElementById("priceSpark");
  svg.innerHTML = "";
  if (!values || values.length < 2) return;

  const w = 300, h = 70, pad = 4;
  const min = Math.min(...values), max = Math.max(...values);
  const range = (max - min) || 1;

  const pts = values.map((v, i) => {
    const x = pad + (i / (values.length - 1)) * (w - pad * 2);
    const y = h - pad - ((v - min) / range) * (h - pad * 2);
    return [x, y];
  });

  const linePath = pts.map((p, i) => (i === 0 ? "M" : "L") + p[0].toFixed(1) + "," + p[1].toFixed(1)).join(" ");
  const areaPath = linePath + ` L${pts[pts.length-1][0].toFixed(1)},${h} L${pts[0][0].toFixed(1)},${h} Z`;

  const ns = "http://www.w3.org/2000/svg";

  const defs = document.createElementNS(ns, "defs");
  const grad = document.createElementNS(ns, "linearGradient");
  grad.setAttribute("id", "sparkFill");
  grad.setAttribute("x1", "0"); grad.setAttribute("y1", "0");
  grad.setAttribute("x2", "0"); grad.setAttribute("y2", "1");
  const stop1 = document.createElementNS(ns, "stop");
  stop1.setAttribute("offset", "0%");
  stop1.setAttribute("stop-color", "#4E8EFF");
  stop1.setAttribute("stop-opacity", "0.35");
  const stop2 = document.createElementNS(ns, "stop");
  stop2.setAttribute("offset", "100%");
  stop2.setAttribute("stop-color", "#4E8EFF");
  stop2.setAttribute("stop-opacity", "0");
  grad.appendChild(stop1); grad.appendChild(stop2);
  defs.appendChild(grad);
  svg.appendChild(defs);

  const area = document.createElementNS(ns, "path");
  area.setAttribute("d", areaPath);
  area.setAttribute("fill", "url(#sparkFill)");
  area.setAttribute("stroke", "none");
  svg.appendChild(area);

  const line = document.createElementNS(ns, "path");
  line.setAttribute("d", linePath);
  line.setAttribute("fill", "none");
  line.setAttribute("stroke", "#4E8EFF");
  line.setAttribute("stroke-width", "2");
  line.setAttribute("stroke-linejoin", "round");
  line.setAttribute("stroke-linecap", "round");
  svg.appendChild(line);
}

// ---------- bars (TPS) ----------
function drawTpsBars(values){
  const svg = document.getElementById("tpsBars");
  svg.innerHTML = "";
  const ns = "http://www.w3.org/2000/svg";
  const w = 300, h = 70;
  const gap = 2;
  const barW = (w / values.length) - gap;
  const max = Math.max(...values);

  values.forEach((v, i) => {
    const barH = Math.max(3, (v / max) * h);
    const rect = document.createElementNS(ns, "rect");
    rect.setAttribute("x", (i * (barW + gap)).toFixed(1));
    rect.setAttribute("y", (h - barH).toFixed(1));
    rect.setAttribute("width", barW.toFixed(1));
    rect.setAttribute("height", barH.toFixed(1));
    rect.setAttribute("rx", "1.5");
    rect.setAttribute("fill", "#4E8EFF");
    rect.setAttribute("opacity", (0.35 + (i / values.length) * 0.65).toFixed(2));
    svg.appendChild(rect);
  });
}

function seededTpsSeries(n){
  let v = 8, out = [];
  for (let i = 0; i < n; i++){
    v += (Math.sin(i * 1.3) * 6) + (i / n) * 18 + (Math.random() * 4 - 2);
    out.push(Math.max(2, v));
  }
  return out;
}

// ---------- search bar paste ----------
document.getElementById("pasteBtn").addEventListener("click", async () => {
  try{
    const text = await navigator.clipboard.readText();
    document.getElementById("searchInput").value = text;
    document.getElementById("searchInput").focus();
  }catch(e){
    document.getElementById("searchInput").focus();
  }
});

document.getElementById("searchInput").addEventListener("keydown", (e) => {
  if (e.key === "Enter" && e.target.value.trim()){
    window.open("https://tonviewer.com/" + encodeURIComponent(e.target.value.trim()), "_blank", "noopener");
  }
});

// ---------- live data ----------
async function loadLivePrice(){
  const statusEl = document.getElementById("liveStatus");
  const dotEl = document.getElementById("liveDot");
  try{
    const [simpleRes, chartRes] = await Promise.all([
      fetch("https://api.coingecko.com/api/v3/simple/price?ids=the-open-network&vs_currencies=usd&include_market_cap=true"),
      fetch("https://api.coingecko.com/api/v3/coins/the-open-network/market_chart?vs_currency=usd&days=1")
    ]);
    if (!simpleRes.ok || !chartRes.ok) throw new Error("bad response");

    const simple = await simpleRes.json();
    const chart = await chartRes.json();

    const price = simple["the-open-network"].usd;
    const marketCap = simple["the-open-network"].usd_market_cap;

    document.getElementById("tonPrice").textContent = "$" + price.toFixed(2);
    document.getElementById("marketCap").textContent = fmtUsd(marketCap);

    const prices = chart.prices.map(p => p[1]);
    drawSparkline(prices.slice(-60));

    statusEl.textContent = "live";
  }catch(e){
    document.getElementById("tonPrice").textContent = "$" + FALLBACK_STATS.price.toFixed(2);
    document.getElementById("marketCap").textContent = fmtUsd(FALLBACK_STATS.marketCap);
    drawSparkline([1.51,1.49,1.5,1.47,1.44,1.42,1.4,1.41,1.38,1.36,1.37,1.35,1.36,1.38,1.4,1.39,1.41,1.43]);
    statusEl.textContent = "offline (showing sample data)";
    dotEl.style.background = "#8B96AA";
  }
}

// ---------- init ----------
function init(){
  renderAppList("walletsList", WALLETS);
  renderAppList("dexesList", DEXES);
  renderAppList("defiList", DEFI);
  renderAppList("gamesList", GAMES);
  renderAppList("utilsList", UTILS);
  renderAppList("nftList", NFTS);
  renderAppList("toolsList", TOOLS);
  renderAppList("systemList", SYSTEM);
  renderTokens();
  renderAddresses();
  renderAuctions("domainAuctionsList", DOMAIN_AUCTIONS);
  renderAuctions("usernameAuctionsList", USERNAME_AUCTIONS);
  renderNews();
  renderFooterLinks();
  renderSplit("accountsSplit", "accountsLegend", ACCOUNT_TYPES);
  renderSplit("txSplit", "txLegend", TX_TYPES);

  document.getElementById("currentTps").textContent = FALLBACK_STATS.tps.toFixed(2);
  document.getElementById("jettonsTransfer").textContent = fmtInt(FALLBACK_STATS.jettonsTransfer);
  document.getElementById("nftTransfer").textContent = fmtInt(FALLBACK_STATS.nftTransfer);

  drawTpsBars(seededTpsSeries(48));
  setInterval(() => drawTpsBars(seededTpsSeries(48)), 4000);

  loadLivePrice();
  setInterval(loadLivePrice, 30000);
}

init();
