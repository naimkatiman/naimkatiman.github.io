// Content for the five tool pages. Edit here, then run: node trading/_src/build.mjs
// Folders that start with "_" are not published by GitHub Pages.

export const SITE = "https://naimkatiman.github.io";
export const GH = "https://github.com/naimkatiman";

export const TOOLS = [
  {
    slug: "tradingrail",
    n: 3,
    name: "TradingRail",
    tag: "Cost checker, CI gate and MCP server",
    step: "Check costs",
    title: "TradingRail: check a signal feed after spread, slippage and delay",
    description:
      "Replay trading signals after spread, slippage and delay, measure what your broker really quoted, and fail a CI build when a strategy loses after costs. Browser, CLI and MCP. Local-first, places no orders.",
    headline: "Check whether a signal feed still makes money after costs.",
    lede: "Replay signals after spread, slippage and delay, measure what your broker actually quoted, and stop a strategy that loses after costs before it reaches your account. In the browser, the terminal or an AI agent. Your files stay on your device.",
    repo: "tradingrail",
    cmd: "npx -y github:naimkatiman/tradingrail audit --demo XAUUSD --format text",
    cmdNote: "Needs git and Node.js 22 or newer. Zero dependencies, no account, places no orders.",
    // How the daily check knows the start command works: a page that answers, or what it prints.
    smoke: { expect: ["Verdict", "Net after costs  +44.75 R"], timeout: 300 },
    open: { href: "https://tradingrail.com/", label: "Open TradingRail" },
    media: {
      video: "demo.mp4",
      poster: "signalproof.webp",
      w: 960,
      h: 600,
      alt: "SignalProof on a synthetic gold example drops from +44.75R to +36.69R when spread and slippage double, then Checkup, Strategy Lab and FX exposure",
      caption:
        "Synthetic gold example. Doubling spread and slippage takes the result from +44.75R to +36.69R. One R is the planned entry-to-stop distance.",
    },
    proofTitle: "The answer in your terminal",
    proof: {
      kind: "terminal",
      label: "npx -y github:naimkatiman/tradingrail audit --demo XAUUSD --format text",
      text: "TradingRail audit · XAUUSD · signals · synthetic data\n\n  Verdict          PASS\n  Signals scored   126  (win rate 61.1%)\n  Gross result     +57.35 R\n  Modeled costs    -12.60 R  (22.0% of gross)\n  Net after costs  +44.75 R\n  Per signal       +0.355 R\n  Max drawdown     12.30 R\n  Profit factor    2.00\n  Holdout (unseen) +14.78 R over 38 signals\n  Luck test        Unlikely to be luck: no-edge signals look\n                   this good at most 0.8% of the time",
      note: "The example is synthetic, and the output is shortened. Point it at your own price and signal files, or turn a Telegram channel export into a signal file with the telegram command.",
    },
    features: [
      [
        "Checkup for your own trades",
        "Bring an MT5 report, an MT4 Detailed Statement or a trades CSV and see which hours, sizes and charges cost you money.",
      ],
      [
        "Telegram channel check",
        "Export the channel, add MT5 bars for the same market, and see whether the calls made money after spread.",
      ],
      [
        "CI cost gate",
        "A GitHub Action that fails the build when a strategy loses after costs. The init command sets it up for you.",
      ],
      [
        "MCP server for AI agents",
        "Agents call the same checks over MCP before they act on a signal. It never places orders.",
      ],
    ],
    gallery: [
      [
        "checkup.webp",
        "TraderDNA checkup showing net result by entry hour, with the 04:00 to 08:00 UTC window losing money",
        "Checkup by entry hour",
      ],
    ],
    faq: [
      [
        "Which trading statements does it read?",
        "An MT5 Positions report, an MT4 Detailed Statement or a trades CSV. Everything is read in your browser and never uploaded.",
      ],
      [
        "Is a positive result proof of an edge?",
        "No. A strategy with no edge still ends above zero about half the time, so every audit runs a luck test and says PASS, UNPROVEN or LOSES AFTER COSTS.",
      ],
      [
        "Does it place orders or need my broker login?",
        "No. It reads files and quotes you give it and places no orders.",
      ],
      [
        "Can it stop a bad strategy in CI?",
        "Yes. Its GitHub Action fails the build when a strategy loses after costs, and the init command sets it up.",
      ],
    ],
    limits: [
      "Costs are modeled from the spread and slippage you give it, or from quotes you export. They are not broker fills.",
      "The built-in examples use synthetic data so you can see the report before importing anything.",
      "Research software. Past and simulated results cannot predict future returns.",
    ],
  },
  {
    slug: "holygrail",
    n: 4,
    name: "Holy Grail",
    tag: "Browser workbench",
    step: "Replay",
    title: "Holy Grail: replay trading signals at the price you could act on",
    description:
      "A browser workbench with five tools: SignalProof, Strategy Lab, TraderDNA, CopyRisk and MarketReplay. Replay time-stamped signals after costs. No login, no broker connection, no orders.",
    headline: "Replay published signals at the price you could actually act on.",
    lede: "Would a published trade have worked at the price available when you could act? Holy Grail replays time-stamped signals against a price history so you can see the cost of execution and inspect each trade at its recorded time. No login, no broker connection, no orders.",
    repo: "holygrail",
    cmd: "git clone https://github.com/naimkatiman/holygrail\ncd holygrail\nnpm start",
    cmdNote: "Needs git and Node.js 22.13 or newer, no package installs. Opens on http://127.0.0.1:4173.",
    // How the daily check knows the start command works: a page that answers, or what it prints.
    smoke: { serves: 4173, timeout: 300 },
    open: {
      href: "https://naimkatiman.github.io/holygrail/",
      label: "Open Holy Grail in your browser",
      short: "Open Holy Grail",
    },
    media: {
      img: "signalproof.webp",
      w: 1440,
      h: 900,
      alt: "SignalProof on synthetic gold data: +57.35R before costs becomes +44.75R after 12.60R of costs",
      caption: "SignalProof on the synthetic gold example: 22% of the gross result goes to costs.",
    },
    proofTitle: "Five tools, one workbench",
    proof: {
      kind: "table",
      head: ["Tool", "What it answers", "What to bring"],
      rows: [
        [
          "SignalProof",
          "Which signals had an entry after publication?",
          "Candles or ticks plus a signal CSV or Telegram JSON",
        ],
        [
          "Strategy Lab",
          "Do results hold up in a later period, after costs?",
          "Candles, or prices with your own signals",
        ],
        ["TraderDNA", "How often did size go up after a loss?", "Completed trades as CSV or an MT5 report"],
        ["CopyRisk", "Did the closed balance hide open losses?", "Equity, balance and cash flows"],
        ["MarketReplay", "What would I do before the next bar?", "Candle or tick history"],
      ],
    },
    features: [
      [
        "Try 2x spread and slippage",
        "One click doubles the costs and shows the result next to the original, signal by signal.",
      ],
      [
        "Reproducible reports",
        "Save a PNG to share or a JSON with a fingerprint that the command line can verify later.",
      ],
      [
        "Check public records",
        "Re-check published signal archives, including TradeClaw's, against their own claimed results.",
      ],
      ["Works offline", "Download one self-contained HTML file, or use Lite mode on machines without WebGL."],
    ],
    gallery: [],
    faq: [
      [
        "Do I need to install anything?",
        "No. Open it in your browser, or run npm start from a clone with Node.js 22.13 or newer. No packages are installed.",
      ],
      [
        "Will my files leave my computer?",
        "No. Everything runs in your browser, with no login and no broker connection.",
      ],
      [
        "How is it related to TradingRail?",
        "Holy Grail is the original browser workbench. Its command line, CI gate and agent tools continue in TradingRail.",
      ],
    ],
    limits: [
      "The included examples use artificial price paths.",
      "A sum of R is not an account return, and not every cost is modeled.",
      "Holy Grail is the original 21-version workbench. Its command-line and agent tools continue in TradingRail.",
    ],
  },
  {
    slug: "mini-bloomberg",
    n: 1,
    name: "Mini Bloomberg",
    tag: "Market terminal",
    step: "Look",
    title: "Mini Bloomberg: a free 3D market terminal you run in one command",
    description:
      "A 3D-first market terminal: market map, yield curve, world sessions and Bursa Malaysia, driven by typed commands. Free, open source, no API keys. Start it with one npx command.",
    headline: "See the whole market at a glance.",
    lede: "A 3D-first market terminal you run with one command. A market map, the US yield curve, world sessions and Bursa Malaysia, all driven by typed commands. Free public data, no API keys, no account.",
    repo: "mini-bloomberg",
    cmd: "npx github:naimkatiman/mini-bloomberg",
    cmdNote: "Needs git and Node.js 20 or newer. It builds once, then opens in your browser.",
    // How the daily check knows the start command works: a page that answers, or what it prints.
    smoke: { serves: 5173, timeout: 900 },
    open: { href: "demo/", label: "Try the demo in your browser", short: "Try the demo" },
    media: {
      video: "tour.mp4",
      poster: "city.webp",
      w: 1120,
      h: 708,
      alt: "The market map turns into a 3D city and the camera flies over it, towers rising with gains and sinking with losses",
      caption: "Type tour and the market map becomes a city you fly over. Recorded on the built-in demo data.",
    },
    proofTitle: "Type what you want to see",
    proof: {
      kind: "terminal",
      label: "Command bar examples",
      text: "NVDA                   chart and headlines for one stock\nshow me banks          highlight the banks on the map\ntop losers             biggest fallers today\ncompare aapl msft      two charts on one axis\nalert btc above 100k   desktop or phone alert\nmalaysia               switch to Bursa Malaysia in ringgit\nbrief                  what changed since you last looked",
      note: "Bloomberg-style codes or plain English. No AI key needed.",
    },
    features: [
      [
        "Market map in 2D or 3D",
        "101 large caps sized by market cap and coloured by today's move. Press 3D and towers rise with gains and sink below the glass with losses.",
      ],
      [
        "Bursa Malaysia built in",
        "The 39 biggest Bursa names in ringgit, with KLCI, USD/MYR, palm oil, Brent and gold, DOSM releases and Bank Negara rate dates.",
      ],
      [
        "Since you last looked",
        "Open it in the morning and see your biggest watchlist moves, alerts that fired and how your holdings did. Holdings stay in your browser.",
      ],
      [
        "Your watchlist on your phone",
        "Type phone to see your watchlist on any phone on your home Wi-Fi, view only, or get price alerts and a morning brief through ntfy or Telegram. Off until you turn it on.",
      ],
    ],
    gallery: [
      [
        "bursa.webp",
        "Bursa Malaysia market map: the biggest Bursa names sized by market cap in ringgit",
        "Bursa Malaysia",
      ],
      ["curve.webp", "Ninety days of the US Treasury yield curve drawn as a surface", "US yield curve"],
    ],
    faq: [
      [
        "Is it really free?",
        "Yes. It is MIT licensed, needs no account and no API key, and every data source it uses is free.",
      ],
      [
        "What if a price source is down?",
        "It falls back to CNBC's public quotes for symbols Yahoo misses or has only an old price for. If both fail, you see the last saved prices, marked as saved, or labelled demo data. Neither is passed off as live.",
      ],
      [
        "Can I see my watchlist on my phone?",
        "Yes. Type phone in the command bar and scan the code. A phone on the same home Wi-Fi gets your watchlist and alerts, and can only look, never change anything.",
      ],
      ["Can I trade from it?", "No. It shows markets and places no orders."],
    ],
    limits: [
      "Free sources are delayed and unofficial. Don't trade off them.",
      "No licensed real-time exchange data, no order execution, no messaging network.",
      "An independent project, not affiliated with Bloomberg L.P.",
    ],
  },
  {
    slug: "mini-hedge-fund",
    n: 2,
    name: "Mini Hedge Fund",
    tag: "Paper-trading fund",
    step: "Test",
    title: "Mini Hedge Fund: does a simple strategy beat buy-and-hold?",
    description:
      "Two simple strategies trade $10,000 of paper money on live prices of Bitcoin, Ether, Solana and a gold token, against buy-and-hold, with fees and slippage charged. Plain Python, no keys, no packages to install.",
    headline: "Find out if a simple strategy beats buy-and-hold.",
    lede: "Two simple strategies trade $10,000 of paper money on live prices of Bitcoin, Ether, Solana and a gold token, side by side with just buying and holding. No account, no API key, no packages to install.",
    repo: "mini-hedge-fund",
    cmd: "git clone https://github.com/naimkatiman/mini-hedge-fund\ncd mini-hedge-fund\npython3 fund.py",
    cmdNote: "Needs git and Python 3.10 or newer. On Windows type py instead of python3. No internet? Add --demo.",
    // How the daily check knows the start command works: a page that answers, or what it prints.
    smoke: { serves: 8765, timeout: 300 },
    open: { href: "demo/", label: "Try the demo in your browser", short: "Try the demo" },
    media: {
      img: "dashboard.webp",
      w: 1440,
      h: 900,
      alt: "Mini Hedge Fund dashboard on made-up demo prices: an 18-month replay ends 18.09 percent behind buy-and-hold, with a line chart of the fund, holding and the gap between them",
      caption:
        "The dashboard leads with one number: how far ahead of or behind buy-and-hold the fund is. Here it is behind, and it says so. The picture and the browser demo use made-up prices.",
    },
    proofTitle: "One short test tells you almost nothing",
    proof: {
      kind: "image",
      src: "long-replay.svg",
      w: 1200,
      h: 630,
      alt: "Both strategies against buy-and-hold over 6 days, 3 weeks, 3 months and 1.5 years on real Kraken prices",
      note: "The same rules replayed over four periods on real Kraken prices, 22 Dec 2026. A green bar beat holding. Holding fell in three of the four, so a green bar can still be a loss. In rising markets the two robots have made less than holding. Run python3 fund.py --long-replay for today's table.",
    },
    features: [
      [
        "An answer in 10 seconds",
        "A replay of about 1.5 years on real daily prices straight away, so you see a result before the live fund has made a trade.",
      ],
      [
        "Does it hold up?",
        "The same code on 15-minute, hourly and 4-hour candles too, each against buy-and-hold, with a plain verdict.",
      ],
      [
        "A live forward test",
        "The paper fund trades once a day on prices it has never seen and survives restarts. That is the real test of any backtest.",
      ],
      [
        "Costs always charged",
        "Fees and slippage on every trade. A feed outage shows as an outage, never as made-up prices.",
      ],
    ],
    gallery: [],
    faq: [
      [
        "Do I need to use a terminal?",
        "No. Download the ZIP from GitHub, unzip it and double-click start.bat on Windows or start.command on a Mac.",
      ],
      [
        "Is any real money involved?",
        "No. The fund trades $10,000 of paper money and never connects to a broker or exchange account.",
      ],
      [
        "Something didn't start. What now?",
        "Run python3 fund.py --doctor. It checks Python, the folder, the port, the clock and each price source, and changes nothing.",
      ],
      [
        "Can I try my own settings?",
        "Yes. Under the replay table, Try your own settings replays a daily robot with your rules beside its usual ones and holding, and splits the replay in half to show settings fitted to one stretch of prices.",
      ],
    ],
    limits: [
      "Paper money only. It never connects to a broker or exchange account.",
      "Results use public prices with modeled fees and slippage, not real fills.",
      "Gold is the PAXG token, which is not the spot gold price.",
      "Two simple strategies, not a recommendation to trade them.",
    ],
  },
  {
    slug: "tradeclaw",
    n: 5,
    name: "TradeClaw",
    tag: "Signal channel auditor",
    step: "Audit",
    title: "TradeClaw: audit a Telegram signal channel before you pay for it",
    description:
      "Replay every call in a Telegram signal channel export and compare the results as posted with what a follower filling 60 seconds later gets, after costs. Flags missing stops, edits and deleted posts. Nothing uploaded.",
    headline: "Audit a Telegram signal channel before you pay for it.",
    lede: "Export a channel, run one command, and see what its calls look like as posted against what a follower filling 60 seconds later actually got, after costs. It flags missing stops, late entries, edited calls and deleted posts. Your file never leaves your machine.",
    repo: "tradeclaw",
    cmd: "git clone --depth 1 https://github.com/naimkatiman/tradeclaw\nnode tradeclaw/packages/signal-audit/bin/audit.mjs --demo",
    cmdNote: "Needs Node.js 18.17 or newer, no installs. Swap --demo for your channel's result.json export.",
    // How the daily check knows the start command works: a page that answers, or what it prints.
    smoke: { expect: ["As posted", "Red flags"], timeout: 600 },
    open: {
      href: "https://tradeclaw.win/track-record",
      label: "See TradeClaw's own track record",
      short: "Track record",
    },
    media: {
      kind: "terminal",
      label: "node tradeclaw/packages/signal-audit/bin/audit.mjs --demo",
      text: 'TradeClaw signal audit: Demo Gold Signals (synthetic)\n153 calls found in 284 messages, 2026-01-05 to 2026-03-19\n\n                               As posted   As a follower\n  Win rate (target first)            70%             70%\n  Avg result, after costs         +0.38R           0.00R\n  1%-risk account                   +59%              0%\n\nRed flags\n  - 18% of calls had no stop loss\n  - a follower\'s entry was more than 0.25R worse than\n    the posted entry on 61% of calls\n  - 12 calls were edited after posting\n  - 19 message ids are missing, which usually means deleted posts\n  - 64 "target hit" updates against 45 measured losses',
      caption:
        "The built-in demo: an invented channel on generated prices. The calls look profitable as posted and earn nothing for the people copying them.",
    },
    proofTitle: "It holds its own signals to the same standard",
    proof: {
      kind: "image",
      src: "ledger.webp",
      w: 1280,
      h: 800,
      alt: "The tradeclaw.win homepage on 24 Dec 2026: the running total of its own signals stays near zero before modeled costs and falls steadily after them",
      note: "TradeClaw also runs its own signal engine and publishes every result. Its average modeled trade lost after costs, and the ledger shows that openly.",
    },
    features: [
      [
        "As posted against as a follower",
        "Every call is replayed twice: at the posted price and at what someone copying it 60 seconds later could get.",
      ],
      [
        "Reads real channel formats",
        "Multi-line calls with emoji, entry zones, several targets and Malay calls such as Gold beli sekarang. Chatter and promos are skipped.",
      ],
      ["Shareable report", "Each run writes report.html, audit.json with every number, and a badge you can post."],
      [
        "Nothing uploaded",
        "Only a symbol and a time window go out, to fetch candles from Binance or Yahoo Finance. No keys, no dependencies.",
      ],
    ],
    gallery: [],
    faq: [
      [
        "Do I need a Telegram export?",
        "Not for a public channel. Pass its link, such as t.me/channelname, in place of --demo and the audit reads the newest posts. Private channels and invite links need an export.",
      ],
      [
        'What does "as a follower" mean?',
        "Each call is replayed at the price someone copying it 60 seconds later could get, after costs. That is usually where a channel's results fall apart.",
      ],
      [
        "Is my file uploaded anywhere?",
        "No. Only a symbol and a time window go out, to fetch candles from Binance or Yahoo Finance.",
      ],
      [
        "Could a good result be luck?",
        "It might be. A channel with no skill ends above zero about half the time, so the report says \"could be luck\" until luck alone would explain the result less than 5% of the time.",
      ],
    ],
    limits: [
      "Prices come from free public sources, not your broker's feed.",
      "The demo channel is invented. Run it on a real export for a real answer.",
      "Research and education, not financial advice.",
    ],
  },
];
