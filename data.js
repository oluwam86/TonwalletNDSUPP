// Content modeled directly on tonviewer.com / tonkeeper.com (fetched July 2026).
// Every item links out to the REAL site/app — this keeps the clone lightweight
// (no backend, no routing) while still being fully "clickable" like the original.

const SECTION_LINKS = {
  wallets: "https://tonviewer.com/catalog?section=wallets",
  dexes: "https://tonviewer.com/catalog?section=dexes",
  defi: "https://tonviewer.com/catalog?section=defi",
  games: "https://tonviewer.com/catalog?section=games",
  utils: "https://tonviewer.com/catalog?section=utils",
  catalogAll: "https://tonviewer.com/catalog",
  tokens: "https://tonviewer.com/tokens",
  nfts: "https://tonviewer.com/nfts",
  addresses: "https://tonviewer.com/addresses",
  auctionsDomains: "https://tonviewer.com/auctions",
  auctionsUsernames: "https://tonviewer.com/auctions?section=t.me",
  stats: "https://tonviewer.com/stats",
  news: "https://tonkeeper.com/blog",
  tools: "https://tonviewer.com/tools/builder"
};

const WALLETS = [
  { name: "Tonkeeper", desc: "The leading non-custodial wallet on TON, delivering the best set of features", icon: "diamond", bg: "#12213B", href: "https://tonkeeper.com" },
  { name: "Tonkeeper Pro", desc: "Your personal wallet on desktop. Receive, buy and spend crypto with ease", icon: "diamond", bg: "#1B1730", href: "https://tonkeeper.com/pro" },
  { name: "Wallet", desc: "Purchase cryptocurrency by bank card, exchange, and transfer to other wallets", icon: "walletcard", bg: "#2AABEE", href: "https://t.me/wallet" },
  { name: "My Wallet", desc: "Next-generation crypto wallet with multi-wallet support", icon: "chartmark", bg: "#111827", href: "https://mywallet.io" },
  { name: "Tonhub", desc: "Simple alternative mobile wallet that allows you to send or receive Gram", icon: "diamond", bg: "#141414", href: "https://tonhub.com" }
];

const DEXES = [
  { name: "STON.fi", desc: "Cross-chain DEX built on TON", icon: "bolt-zigzag", bg: "#0B87F7", href: "https://app.ston.fi/swap?ft=EQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAM9c&tt=EQCxE6mUtQJKFnGfaROTKOt1lZbDiiX1kCixRv7Nw2Id_sDs&utm_source=tonviewer" },
  { name: "swap.coffee", desc: "Advanced DEX Aggregator", icon: "swirl", bg: "#171717", href: "https://swap.coffee/dex?ref=tonkeeper" },
  { name: "Bidask", desc: "Concentrated Liquidity DEX", icon: "mountain-m", bg: "#7B4CF0", href: "https://app.bidask.finance/?utm_source=dapp" },
  { name: "DeDust", desc: "DEX with AMM to swap any token seamlessly with minimal fees", icon: "duo-drop", bg: "#0E1B33", href: "https://dedust.io/" }
];

const DEFI = [
  { name: "Storm Trade", desc: "Trade everything with up to 150x leverage in TON, NOT, and USDT", icon: "bolt", bg: "#111111", href: "https://app.storm.tg/?ref=4A9K2BxoZb" },
  { name: "Evaa", desc: "Deposit, earn or select a loan amount, and enjoy fast, and simple lending on TON and Telegram", icon: "layers-e", bg: "#6C4CF7", href: "https://app.evaa.finance" },
  { name: "Tonstakers", desc: "Lowest deposit, best yields, and always accessible assets", icon: "blob", bg: "#EDEAE2", href: "https://app.tonstakers.com/" }
];

const GAMES = [
  { name: "Cubes", desc: "Mine and get a chance to win $punk (30 000 USD rewards pool)", icon: "cube3d", bg: "#5B3DF5", href: "https://play.cubeslabs.xyz/?from=tonviewer&locale=en" },
  { name: "TON Battleground", desc: "The first multi-player FPS game built on Telegram and TON", icon: "diamond-sword", bg: "#F4B63C", href: "https://t.me/TON_BATTLEGROUND_bot?startapp=ad=68" }
];

const UTILS = [
  { name: "TonMobile eSIM", desc: "Travel internet for any country", icon: "chartline", bg: "#2E6BFF", href: "https://t.me/tonmobile/app?startapp=tonviewer" },
  { name: "Ton VPN", desc: "The fast, secure, affordable and more VPN Service with TON payments", icon: "shield-diamond", bg: "#2E9BFF", href: "https://www.tonvpn.me/en/tonviewer" },
  { name: "Husky AI", desc: "The 1st AI powered by Telegram content", icon: "husky", bg: "#3E8CF5", href: "https://app.husky.gg/?startapp=tonkeeper" },
  { name: "Outline VPN", desc: "Access to the free and open Internet", icon: "ring", bg: "#12352B", href: "https://www.getoutlinevpn.com/?utm=tonviewer" }
];

const NFTS = [
  { name: "Lost Dogs", desc: "We were here first.", icon: "dogface", bg: "#E9A0A0", href: "https://getgems.io/collection/EQAl_hUCAeEv-fKtGxYtITAS6PPxuMRaQwHj0QAHeWe6ZSD0" },
  { name: "TON DNS", desc: "Digital Identity on TON", icon: "diamond-outline", bg: "#0B0B0B", href: "https://dns.ton.org" },
  { name: "Anonymous Telegram Numbers", desc: "Logging into Telegram with your blockchain account", icon: "telegram", bg: "#1B2A3D", href: "https://fragment.com/numbers" },
  { name: "Telegram Usernames", desc: "Secure your name with blockchain", icon: "telegram-at", bg: "#1B2A3D", href: "https://fragment.com" }
];

const MOST_VISITED_TOKENS = [
  { symbol: "TON", color: "#4E8EFF" },
  { symbol: "NOT", color: "#0B0B0B" },
  { symbol: "DOGS", color: "#C97A3A" }
];
const RECENTLY_ADDED_TOKENS = [
  { symbol: "HMSTR", color: "#FF8A3D" },
  { symbol: "MAJOR", color: "#7C5CFF" },
  { symbol: "GRAM", color: "#3AC97A" }
];

const WALLET_ADDRESSES = [
  { label: "Suspended", sample: "Uf_m…BPEE, Uf8Z…2-8p, Uf9m…vnRz", href: "https://tonviewer.com/addresses?section=suspended" },
  { label: "Exchanges", sample: "Binance …t Wallet, MEXC 3, Coinspot", href: "https://tonviewer.com/addresses?section=exchanges" },
  { label: "Validators", sample: "Ef9M…SjVW, Ef8R…Li6Y, Ef84…qZwg", href: "https://tonviewer.com/addresses?section=validators" }
];

const DOMAIN_AUCTIONS = [
  { name: "lolz.ton", meta: "Auction end · 7h 35m", price: "100 GRAM", href: "https://tonviewer.com/auctions/lolz.ton" },
  { name: "cazi.ton", meta: "Auction end · 7h 41m", price: "100 GRAM", href: "https://tonviewer.com/auctions/cazi.ton" },
  { name: "hubz.ton", meta: "Auction end · 8h 10m", price: "100 GRAM", href: "https://tonviewer.com/auctions/hubz.ton" }
];

const USERNAME_AUCTIONS = [
  { name: "feds.t.me", meta: "Auction end · 163d 16h", price: "6,666 GRAM", href: "https://tonviewer.com/auctions/feds.t.me" },
  { name: "husk.t.me", meta: "Auction end · 4d 20h", price: "5,621 GRAM", href: "https://tonviewer.com/auctions/husk.t.me" },
  { name: "okpa.t.me", meta: "Auction end · 3d 22h", price: "5,597 GRAM", href: "https://tonviewer.com/auctions/okpa.t.me" }
];

const ACCOUNT_TYPES = [
  { label: "undetected", pct: 14, color: "#4E8EFF" },
  { label: "wallet_v4r2", pct: 12, color: "#6FA8FF" },
  { label: "jetton_wallet_v2", pct: 11, color: "#8FC1FF" },
  { label: "nft_item", pct: 10, color: "#8A7BFF" },
  { label: "jetton_wallet", pct: 8, color: "#B39CFF" },
  { label: "other", pct: 45, color: "#2C3650" }
];

const TX_TYPES = [
  { label: "SimpleTransfer", pct: 14, color: "#3AC97A" },
  { label: "TextComment", pct: 10, color: "#63D89A" },
  { label: "unknown", pct: 9, color: "#8FE3B6" },
  { label: "Excess", pct: 9, color: "#E0B15C" },
  { label: "WalletSignedExtern…", pct: 8, color: "#EDCB8C" },
  { label: "other", pct: 50, color: "#2C3650" }
];

const NEWS = [
  { title: "Using a Wallet Beyond Holding Tokens", source: "Tonkeeper News", date: "18 Feb", href: "https://tonkeeper.com/en/article/using-a-wallet-beyond-holding-tokens", grad: ["#3A6BE0", "#7B4CF0"] },
  { title: "Spend TON on Bitrefill with Tonkeeper", source: "Tonkeeper News", date: "15 Sep", href: "https://tonkeeper.com/en/article/spend-ton-on-bitrefill-with-tonkeeper", grad: ["#E0503A", "#F0A44C"] },
  { title: "Peer-to-Peer Trading with Anzo in Tonkeeper", source: "Tonkeeper News", date: "17 Sep", href: "https://tonkeeper.com/en/article/peer-to-peer-trading-with-anzo-in-tonkeeper", grad: ["#3AC97A", "#4E8EFF"] }
];

const TOOLS = [
  { name: "Transaction Builder", desc: "Build and emulate your transactions", icon: "chat-build", bg: "#2E6BFF", href: "https://tonviewer.com/tools/builder" },
  { name: "Wallet Address", desc: "Shows different wallet versions for a single address", icon: "walletcard", bg: "#7B4CF0", href: "https://tonviewer.com/tools/wallet" },
  { name: "BoC Printer", desc: "Decodes a BoC string and displays its cell structure", icon: "nodes", bg: "#E0507E", href: "https://tonviewer.com/tools/boc" },
  { name: "Universal BoC decoder", desc: "", icon: "arrow-out", bg: "#2E9BFF", href: "https://ton-cell-abi-viewer.vercel.app/" }
];

const SYSTEM = [
  { name: "Radar", desc: "140,089 transaction processed in the last hour", icon: "radar", bg: "#1E4A32", href: "https://tonviewer.com/stats" },
  { name: "Blockchain Config", desc: "", icon: "gear", bg: "#2E6BFF", href: "https://tonviewer.com/config" },
  { name: "Staking", desc: "", icon: "layers-stack", bg: "#1E4A32", href: "https://tonviewer.com/rewards" },
  { name: "Last Block", desc: "", icon: "block-stack", bg: "#7A5A1E", href: "https://tonviewer.com/last" },
  { name: "Last Blocks", desc: "", icon: "block-stack", bg: "#7A2E4A", href: "https://tonviewer.com/blocks" },
  { name: "Last Transactions", desc: "", icon: "arrows-updown", bg: "#5B3DF5", href: "https://tonviewer.com/transactions" }
];

const FOOTER_LINKS = [
  { label: "Terms", href: "https://tonviewer.com/terms" },
  { label: "Privacy", href: "https://tonviewer.com/privacy" },
  { label: "Legal Statement", href: "https://tonviewer.com/documents/LegalStatement.pdf" },
  { label: "Report Issue", href: "https://t.me/tonviewer_support_bot" },
  { label: "Install Tonkeeper", href: "https://tonkeeper.com" }
];

const FALLBACK_STATS = {
  price: 1.43,
  marketCap: 3.64e9,
  tps: 43.43,
  jettonsTransfer: 207288,
  nftTransfer: 26390
};
