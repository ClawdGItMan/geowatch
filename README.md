# GeoWatch - Global Intelligence Hub

An interactive platform for tracking geopolitical conflicts and macroeconomic trends with real-time data visualization.

**Live:** https://geopolitical-tracker.vercel.app

![GeoWatch](https://img.shields.io/badge/Status-Active-brightgreen)
![Version](https://img.shields.io/badge/Version-2.0.0-blue)

## 🌍 Two Integrated Trackers

### 1. 🔥 Conflict Tracker (`index.html`)
- **Interactive World Map** - Click on any country to see detailed conflict information
- **Color-Coded Intensity** - Countries colored from green (stable) to red (critical)
- **Multi-Source News Integration** - Aggregates headlines from Reuters, BBC, Al Jazeera, and more
- **Sentiment Analysis** - Automatic severity detection

### 2. 📊 Macro Tracker (`macro.html`) - NEW
- **Economic Health Map** - Visualize GDP growth, inflation, and economic health by country
- **Central Bank Panel** - Real-time rates from Fed, ECB, BOJ, BOE, PBOC
- **Macro News Feed** - Economic news from Reuters, Bloomberg, FT, WSJ, CNBC, The Economist
- **Commodity & Currency Tracking** - Oil, gold, forex strength heatmap
- **Cross-Border Effects Analysis** - See how macro events ripple across regions
- **Economic Calendar** - Upcoming FOMC, CPI, GDP releases

## 🎨 Design

- **Dark futuristic theme** with cyan/gold accents
- **Smooth animations** and transitions
- **Fully responsive** - desktop, tablet, mobile
- **Consistent UI** across both trackers

## 📁 File Structure

```
geopolitical-tracker/
├── index.html              # Conflict Tracker
├── macro.html              # Macro Economic Tracker
├── news_fetcher.py         # News aggregation script
├── data/
│   └── macro_db.json       # Macro news database
├── css/
│   └── style.css           # Shared styles
├── js/
│   ├── app.js              # Main application controller
│   ├── map.js              # Leaflet map handling
│   ├── news.js             # News aggregation
│   └── data.js             # Country data
├── README.md               # This file
└── FEATURES.md             # Feature documentation
```

## 🚀 Quick Start

### View the Trackers
```bash
# Open directly in browser
open index.html    # Conflict Tracker
open macro.html    # Macro Tracker

# Or serve locally
python3 -m http.server 8000
# Then visit http://localhost:8000
```

### Update Macro News Database
```bash
# Fetch latest macro news (run every other day)
python3 news_fetcher.py

# View recent news items
python3 news_fetcher.py recent

# Show 20 recent items
python3 news_fetcher.py recent 20
```

## 📊 Macro Tracker Features

### Economic Indicators Tracked
| Category | Indicators |
|----------|------------|
| **Rates** | Central bank policy rates, yield curves |
| **Inflation** | CPI, PPI, Core inflation |
| **GDP** | Growth rates, PMI, industrial production |
| **Employment** | Unemployment, NFP, wage growth |
| **Trade** | Trade balance, exports/imports, tariffs |

### Color Coding (Economic Health)
| Score | Status | Color |
|-------|--------|-------|
| 70+ | Strong Growth | 🟢 Green |
| 55-70 | Moderate Growth | 🟢 Light Green |
| 40-55 | Stagnant | 🟡 Orange |
| 25-40 | Recession | 🔴 Light Red |
| <25 | Crisis | 🔴 Dark Red |

### Central Banks Tracked
- 🇺🇸 Federal Reserve (Fed)
- 🇪🇺 European Central Bank (ECB)
- 🇯🇵 Bank of Japan (BOJ)
- 🇬🇧 Bank of England (BOE)
- 🇨🇳 People's Bank of China (PBOC)

### Data Sources
| Source | Coverage |
|--------|----------|
| Reuters | Business, Economy RSS |
| Bloomberg | Markets (via proxies) |
| Financial Times | Global Economy |
| The Economist | Finance & Business |
| WSJ | Markets & Business |
| CNBC | Economy & Markets |

## 🗄️ Database Schema

The `macro_db.json` contains:

```json
{
  "metadata": { "lastUpdated": "ISO date", "version": "1.0" },
  "news": [
    {
      "id": "unique-id",
      "headline": "News headline",
      "source": "Reuters",
      "date": "ISO date",
      "region": "North America",
      "country": "United States",
      "category": "rates|inflation|gdp|employment|trade",
      "impactLevel": "high|medium|low",
      "summary": "Brief summary",
      "sentiment": "positive|neutral|negative"
    }
  ],
  "centralBankRates": {
    "Federal Reserve": { "rate": 4.375, "direction": "hold|hike|cut" }
  },
  "countryData": {
    "United States": {
      "gdpGrowth": 2.8,
      "inflation": 2.9,
      "unemployment": 4.1,
      "economicHealth": 72,
      "trend": "growing|stable|mixed|declining|crisis"
    }
  },
  "commodityPrices": { "Brent Crude": { "price": 82.45, "change": 5.2 } },
  "economicCalendar": [
    { "date": "2025-02-05", "event": "FOMC Minutes", "impact": "high" }
  ]
}
```

## 🔄 Automation

### Scheduled Updates (cron)
```bash
# Add to crontab for every-other-day updates
0 9 */2 * * cd /path/to/geopolitical-tracker && python3 news_fetcher.py
```

### Manual Refresh
The news_fetcher.py script:
1. Fetches RSS feeds from configured sources
2. Parses and filters for macro-relevant content
3. Categorizes by region, indicator type, impact
4. Deduplicates against existing entries
5. Saves to `data/macro_db.json`

## 🛠 Technical Stack

- **Mapping**: Leaflet.js with CartoDB dark tiles
- **Charts**: Chart.js for visualizations
- **Data**: JSON database with Python fetcher
- **RSS Parsing**: Python xml.etree.ElementTree
- **Fonts**: System fonts for performance

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🔗 Navigation

Both trackers are cross-linked via the navigation bar at the top:
- Click "🔥 Conflicts" to view the conflict tracker
- Click "📊 Macro" to view the macro tracker

## 📝 License

MIT License - Feel free to use and modify.

---

Built with 🌐 for global intelligence tracking
