# TradeView Pro

A static, mobile-friendly market dashboard with an embedded TradingView chart and a local-only paper-trading simulator.

## Run locally
Open `index.html` in a modern browser. For PWA/service-worker testing, serve the folder over localhost (for example, VS Code Live Server).

## Publish free with Cloudflare Pages
1. Create a GitHub repository and upload all files in this folder.
2. In Cloudflare, open Workers & Pages → Create → Pages → Connect to Git.
3. Select the repository and deploy. For a plain static site, no build command is needed; set the output directory to `/`.
4. Cloudflare will provide a `*.pages.dev` address.

## Notes
- The chart is embedded from TradingView and requires an internet connection. Symbol coverage, exchange sessions and data delays are controlled by TradingView/data providers.
- The paper-trading panel is only a front-end practice ledger. It does not calculate profit/loss, connect to a broker, send orders, or store a permanent account.
- The website is not affiliated with TradingView. Do not use TradingView logos or imply endorsement.
- Google indexing is not guaranteed. Add the deployed URL to Google Search Console and publish original, useful content.
- Play Store publishing is separate and may have fees and eligibility requirements. This PWA is not automatically a Play Store app.
