# Tonviewer Clone (School UI Project)

A front-end look-alike of the [Tonviewer](https://tonviewer.com) homepage, built with plain HTML/CSS/JS (no frameworks or build step needed).

## What's included
- Centered logo + search bar with a paste-from-clipboard button
- Live-updating Gram (TON) price, market cap, and price sparkline pulled from the public CoinGecko API
- Animated "Current TPS" bar chart
- **Column 1:** Wallets, DEXes, DeFi, Games, Utils
- **Column 2:** Tokens, NFTs, Wallet Addresses, Domains Auctions, Usernames Auctions
- **Column 3:** Stats (transfer counts + account/transaction type breakdowns), News, Tools, System
- Footer: Terms / Privacy / Legal Statement / Report Issue / Install Tonkeeper + "#1 Explorer in TON App" badge + copyright

Every section header and every list item is a real `<a>` link out to the actual tonviewer.com / tonkeeper.com / partner-app page — clicking "Wallets" opens `tonviewer.com/catalog?section=wallets`, clicking "Tonkeeper" opens `tonkeeper.com`, clicking a news item opens the real Tonkeeper blog post, etc. This keeps the clone a pure front-end page (no routing, no backend) while still feeling fully "clickable" like the original.

Icons are hand-built inline SVGs (`icons.js`) styled to echo each service's real icon (shape + color), not copies of the actual brand artwork.

## Run it
Just open `index.html` in a browser, or serve the folder locally:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Files
- `index.html` — page structure
- `style.css` — dark theme styling matching the reference site
- `icons.js` — small inline SVG icon library, one glyph per app/service
- `data.js` — static catalog content + real outbound links (wallets/dexes/defi/games/utils/tokens/nfts/addresses/auctions/stats/news/tools/system)
- `app.js` — rendering logic + live CoinGecko price fetch + charts

## Notes
This is an educational, unaffiliated look-alike built for a school assignment. It is not associated with Tonkeeper or the TON Foundation. Live price data comes from CoinGecko's free public API; if that request fails (e.g. no internet in your grading environment), the page falls back to static sample numbers automatically.

## Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit: Tonviewer UI clone"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```
