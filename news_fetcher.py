#!/usr/bin/env python3
"""
Enhanced Macroeconomic & Geopolitical News Fetcher
Aggregates news from 25+ major financial and geopolitical sources via RSS feeds.

Sources: Reuters, Financial Times, The Economist, WSJ, Bloomberg, Al Jazeera,
         BBC, CNBC, Associated Press, AFP, The Guardian, NYT, and more.
"""

import json
import os
import sys
import hashlib
import re
from datetime import datetime, timedelta, timezone
from pathlib import Path
from typing import Dict, List, Optional, Tuple
import urllib.request
import urllib.error
import xml.etree.ElementTree as ET
from html import unescape
import ssl
import time

# Configuration
SCRIPT_DIR = Path(__file__).parent
DB_PATH = SCRIPT_DIR / "data" / "macro_db.json"
MAX_NEWS_ITEMS = 150  # Keep last 150 news items
MAX_ITEMS_PER_FEED = 15  # Items to fetch per feed
FETCH_TIMEOUT = 20  # seconds
RETRY_ATTEMPTS = 2

# SSL context that accepts most certificates
SSL_CONTEXT = ssl.create_default_context()
SSL_CONTEXT.check_hostname = False
SSL_CONTEXT.verify_mode = ssl.CERT_NONE

# ============================================================================
# RSS FEED SOURCES - Comprehensive list of macro/geopolitical news
# ============================================================================

RSS_FEEDS = {
    # GOOGLE NEWS AGGREGATED - Most reliable source
    "Google News - Economy": [
        "https://news.google.com/rss/search?q=federal+reserve+OR+central+bank+OR+interest+rate&hl=en-US&gl=US&ceid=US:en",
        "https://news.google.com/rss/search?q=inflation+CPI+OR+GDP+growth&hl=en-US&gl=US&ceid=US:en",
        "https://news.google.com/rss/search?q=economy+economic+growth+OR+recession&hl=en-US&gl=US&ceid=US:en",
    ],
    
    "Google News - Markets": [
        "https://news.google.com/rss/search?q=stock+market+OR+S%26P+500+OR+Nasdaq&hl=en-US&gl=US&ceid=US:en",
        "https://news.google.com/rss/search?q=bond+yields+OR+treasury+OR+forex&hl=en-US&gl=US&ceid=US:en",
    ],
    
    "Google News - World": [
        "https://news.google.com/rss/search?q=geopolitical+OR+sanctions+OR+trade+war&hl=en-US&gl=US&ceid=US:en",
        "https://news.google.com/rss/search?q=world+news+OR+international+relations&hl=en-US&gl=US&ceid=US:en",
    ],
    
    # BBC - Highly reliable feeds
    "BBC": [
        "http://feeds.bbci.co.uk/news/world/rss.xml",
        "http://feeds.bbci.co.uk/news/business/rss.xml",
    ],
    
    # NPR - US public radio
    "NPR": [
        "https://feeds.npr.org/1006/rss.xml",  # Business
        "https://feeds.npr.org/1004/rss.xml",  # World
    ],
    
    # CNBC - Business news (alternative URLs)
    "CNBC": [
        "https://search.cnbc.com/rs/search/combinedcms/view.xml?partnerId=wrss01&id=10000664",
        "https://search.cnbc.com/rs/search/combinedcms/view.xml?partnerId=wrss01&id=19836768",
        "https://search.cnbc.com/rs/search/combinedcms/view.xml?partnerId=wrss01&id=100003114",
    ],
    
    # Reuters via Google
    "Reuters": [
        "https://news.google.com/rss/search?q=site:reuters.com+economy+OR+market+OR+fed&hl=en-US&gl=US&ceid=US:en",
        "https://news.google.com/rss/search?q=site:reuters.com+inflation+OR+gdp+OR+trade&hl=en-US&gl=US&ceid=US:en",
    ],
    
    # Bloomberg via Google
    "Bloomberg": [
        "https://news.google.com/rss/search?q=site:bloomberg.com+economy+OR+fed+OR+market&hl=en-US&gl=US&ceid=US:en",
        "https://news.google.com/rss/search?q=site:bloomberg.com+inflation+OR+gdp+OR+earnings&hl=en-US&gl=US&ceid=US:en",
    ],
    
    # WSJ via Google
    "WSJ": [
        "https://news.google.com/rss/search?q=site:wsj.com+economy+OR+fed+OR+market&hl=en-US&gl=US&ceid=US:en",
        "https://news.google.com/rss/search?q=site:wsj.com+business+OR+inflation+OR+trade&hl=en-US&gl=US&ceid=US:en",
    ],
    
    # Financial Times via Google
    "Financial Times": [
        "https://news.google.com/rss/search?q=site:ft.com+economy+OR+markets+OR+central+bank&hl=en-US&gl=US&ceid=US:en",
    ],
    
    # The Economist via Google
    "The Economist": [
        "https://news.google.com/rss/search?q=site:economist.com+economy+OR+finance+OR+geopolitics&hl=en-US&gl=US&ceid=US:en",
    ],
    
    # Al Jazeera
    "Al Jazeera": [
        "https://www.aljazeera.com/xml/rss/all.xml",
    ],
    
    # THE GUARDIAN - UK perspective
    "The Guardian": [
        "https://www.theguardian.com/business/economics/rss",
        "https://www.theguardian.com/business/rss",
        "https://www.theguardian.com/world/rss",
    ],
    
    # NEW YORK TIMES
    "NYT": [
        "https://rss.nytimes.com/services/xml/rss/nyt/Business.xml",
        "https://rss.nytimes.com/services/xml/rss/nyt/World.xml",
    ],
    
    # Yahoo Finance
    "Yahoo Finance": [
        "https://finance.yahoo.com/rss/topstories",
    ],
    
    # AP News via Google
    "AP": [
        "https://news.google.com/rss/search?q=site:apnews.com+economy+OR+business+OR+world&hl=en-US&gl=US&ceid=US:en",
    ],
    
    # POLITICO
    "Politico": [
        "https://www.politico.com/rss/politicopicks.xml",
        "https://www.politico.eu/feed/",
    ],
    
    # Foreign Policy via Google
    "Foreign Policy": [
        "https://news.google.com/rss/search?q=site:foreignpolicy.com+geopolitics+OR+diplomacy&hl=en-US&gl=US&ceid=US:en",
    ],
    
    # SCMP - Asia/China
    "SCMP": [
        "https://www.scmp.com/rss/91/feed",
    ],
    
    # Central bank specific searches
    "Central Banks": [
        "https://news.google.com/rss/search?q=FOMC+OR+ECB+OR+Bank+of+Japan+OR+PBOC+rate+decision&hl=en-US&gl=US&ceid=US:en",
        "https://news.google.com/rss/search?q=federal+reserve+powell+OR+lagarde+OR+ueda&hl=en-US&gl=US&ceid=US:en",
    ],
    
    # Commodities
    "Commodities": [
        "https://news.google.com/rss/search?q=oil+price+OR+gold+price+OR+commodity+markets&hl=en-US&gl=US&ceid=US:en",
        "https://news.google.com/rss/search?q=OPEC+OR+crude+oil+OR+natural+gas+prices&hl=en-US&gl=US&ceid=US:en",
    ],
    
    # Geopolitics specific
    "Geopolitics": [
        "https://news.google.com/rss/search?q=Russia+Ukraine+war+OR+China+Taiwan+tension&hl=en-US&gl=US&ceid=US:en",
        "https://news.google.com/rss/search?q=Middle+East+conflict+OR+Israel+Gaza+OR+sanctions&hl=en-US&gl=US&ceid=US:en",
        "https://news.google.com/rss/search?q=NATO+OR+military+alliance+OR+defense&hl=en-US&gl=US&ceid=US:en",
    ],
    
    # ============================================================================
    # EXPANDED INTERNATIONAL SOURCES
    # ============================================================================
    
    # ASIAN MARKETS & PERSPECTIVES
    "Nikkei Asia": [
        "https://news.google.com/rss/search?q=site:asia.nikkei.com+economy+OR+markets+OR+trade&hl=en-US&gl=US&ceid=US:en",
        "https://news.google.com/rss/search?q=site:asia.nikkei.com+Japan+OR+Asia+business&hl=en-US&gl=US&ceid=US:en",
    ],
    
    "South China Morning Post": [
        "https://www.scmp.com/rss/4/feed",  # China
        "https://www.scmp.com/rss/5/feed",  # Hong Kong
        "https://www.scmp.com/rss/2/feed",  # Business
    ],
    
    "Xinhua": [
        "https://news.google.com/rss/search?q=site:xinhuanet.com+economy+OR+trade+OR+China&hl=en-US&gl=US&ceid=US:en",
        "https://news.google.com/rss/search?q=site:english.news.cn+economy+OR+business&hl=en-US&gl=US&ceid=US:en",
    ],
    
    "Times of India": [
        "https://timesofindia.indiatimes.com/rssfeeds/1898055.cms",  # Business
        "https://timesofindia.indiatimes.com/rssfeeds/-2128936835.cms",  # World
    ],
    
    # RUSSIAN PERSPECTIVE
    "RT": [
        "https://news.google.com/rss/search?q=site:rt.com+economy+OR+russia+OR+sanctions&hl=en-US&gl=US&ceid=US:en",
    ],
    
    # MIDDLE EAST SOURCES
    "Jerusalem Post": [
        "https://news.google.com/rss/search?q=site:jpost.com+economy+OR+Israel+OR+Middle+East&hl=en-US&gl=US&ceid=US:en",
    ],
    
    "Haaretz": [
        "https://news.google.com/rss/search?q=site:haaretz.com+economy+OR+Israel+OR+business&hl=en-US&gl=US&ceid=US:en",
    ],
    
    "Middle East Eye": [
        "https://news.google.com/rss/search?q=site:middleeasteye.net+economy+OR+oil+OR+geopolitics&hl=en-US&gl=US&ceid=US:en",
    ],
    
    # AFRICA NEWS
    "Africa News": [
        "https://news.google.com/rss/search?q=Africa+economy+OR+business+OR+investment&hl=en-US&gl=US&ceid=US:en",
        "https://news.google.com/rss/search?q=site:africanews.com+economy+OR+trade&hl=en-US&gl=US&ceid=US:en",
    ],
    
    # LATIN AMERICA NEWS
    "MercoPress": [
        "https://news.google.com/rss/search?q=site:mercopress.com+economy+OR+trade+OR+Latin+America&hl=en-US&gl=US&ceid=US:en",
    ],
    
    "Buenos Aires Herald": [
        "https://news.google.com/rss/search?q=site:buenosairesherald.com+economy+OR+Argentina+OR+business&hl=en-US&gl=US&ceid=US:en",
    ],
    
    "Latin America": [
        "https://news.google.com/rss/search?q=Latin+America+economy+OR+Brazil+OR+Mexico+trade&hl=en-US&gl=US&ceid=US:en",
        "https://news.google.com/rss/search?q=South+America+economy+OR+Chile+OR+Colombia+business&hl=en-US&gl=US&ceid=US:en",
    ],
    
    # EUROPEAN NEWS SOURCES
    "Euronews": [
        "https://news.google.com/rss/search?q=site:euronews.com+economy+OR+EU+OR+eurozone&hl=en-US&gl=US&ceid=US:en",
    ],
    
    "Deutsche Welle": [
        "https://rss.dw.com/rdf/rss-en-bus",  # Business
        "https://rss.dw.com/rdf/rss-en-world",  # World
        "https://rss.dw.com/rdf/rss-en-eu",  # Europe
    ],
    
    "France 24": [
        "https://www.france24.com/en/rss",
        "https://news.google.com/rss/search?q=site:france24.com+economy+OR+business&hl=en-US&gl=US&ceid=US:en",
    ],
    
    "Sky News": [
        "https://feeds.skynews.com/feeds/rss/business.xml",
        "https://feeds.skynews.com/feeds/rss/world.xml",
    ],
    
    # ADDITIONAL FINANCIAL NEWS
    "Financial Post": [
        "https://news.google.com/rss/search?q=site:financialpost.com+economy+OR+markets+OR+Canada&hl=en-US&gl=US&ceid=US:en",
    ],
    
    "Barron's": [
        "https://news.google.com/rss/search?q=site:barrons.com+markets+OR+stocks+OR+investing&hl=en-US&gl=US&ceid=US:en",
    ],
    
    "MarketWatch": [
        "https://news.google.com/rss/search?q=site:marketwatch.com+economy+OR+fed+OR+markets&hl=en-US&gl=US&ceid=US:en",
        "https://news.google.com/rss/search?q=site:marketwatch.com+stocks+OR+bonds+OR+commodities&hl=en-US&gl=US&ceid=US:en",
    ],
    
    "Seeking Alpha": [
        "https://news.google.com/rss/search?q=site:seekingalpha.com+economy+OR+fed+OR+earnings&hl=en-US&gl=US&ceid=US:en",
    ],
    
    "Investing.com": [
        "https://news.google.com/rss/search?q=site:investing.com+economy+OR+forex+OR+commodities&hl=en-US&gl=US&ceid=US:en",
    ],
    
    "Trading Economics": [
        "https://news.google.com/rss/search?q=site:tradingeconomics.com+gdp+OR+inflation+OR+unemployment&hl=en-US&gl=US&ceid=US:en",
    ],
    
    # CRYPTOCURRENCY NEWS
    "Crypto News": [
        "https://news.google.com/rss/search?q=bitcoin+OR+ethereum+OR+crypto+market&hl=en-US&gl=US&ceid=US:en",
        "https://news.google.com/rss/search?q=cryptocurrency+regulation+OR+SEC+crypto&hl=en-US&gl=US&ceid=US:en",
    ],
}

# ============================================================================
# CATEGORIZATION KEYWORDS
# ============================================================================

# Macro economic categories
MACRO_CATEGORY_KEYWORDS = {
    "rates": [
        "interest rate", "central bank", "fed", "federal reserve", "ecb", "boj", "boe", 
        "pboc", "rbi", "rate hike", "rate cut", "monetary policy", "policy rate", 
        "basis points", "bps", "hawkish", "dovish", "fomc", "quantitative", "tapering"
    ],
    "inflation": [
        "inflation", "cpi", "consumer price", "pce", "deflation", "price index",
        "cost of living", "price growth", "core inflation", "stagflation", "hyperinflation"
    ],
    "gdp": [
        "gdp", "gross domestic", "economic growth", "recession", "expansion",
        "pmi", "manufacturing", "industrial production", "economic output", "contraction"
    ],
    "employment": [
        "unemployment", "jobs", "payroll", "labor market", "employment",
        "jobless", "hiring", "layoffs", "workforce", "wage", "nonfarm"
    ],
    "trade": [
        "trade", "tariff", "export", "import", "trade deficit", "trade surplus",
        "trade war", "supply chain", "shipping", "commodities", "oil", "crude",
        "currency", "exchange rate", "forex", "dollar", "yuan", "euro", "yen"
    ],
    "fiscal": [
        "fiscal", "budget", "deficit", "spending", "stimulus", "debt", "bonds",
        "treasury", "government spending", "tax", "taxation"
    ],
}

# Geopolitical categories
GEO_CATEGORY_KEYWORDS = {
    "conflict": [
        "war", "conflict", "military", "attack", "strike", "invasion", "troops",
        "missile", "bombing", "casualties", "combat", "fighting", "offensive"
    ],
    "diplomacy": [
        "summit", "treaty", "agreement", "talks", "negotiation", "diplomat",
        "embassy", "sanction", "bilateral", "alliance"
    ],
    "sanctions": [
        "sanction", "embargo", "restriction", "blacklist", "ban", "freeze assets"
    ],
    "elections": [
        "election", "vote", "polling", "ballot", "campaign", "referendum"
    ],
    "security": [
        "terrorism", "security", "intelligence", "cyber", "hack", "espionage"
    ],
}

# ============================================================================
# REGION & COUNTRY DETECTION
# ============================================================================

REGION_KEYWORDS = {
    "North America": [
        "us", "usa", "united states", "america", "american", "fed", "federal reserve",
        "canada", "canadian", "mexico", "mexican", "wall street", "nasdaq", "dow jones"
    ],
    "Europe": [
        "europe", "european", "eurozone", "eu", "ecb", "germany", "german", "france", 
        "french", "uk", "britain", "british", "england", "italy", "italian", "spain", 
        "spanish", "boe", "bank of england", "brussels", "frankfurt", "paris", "london"
    ],
    "Asia": [
        "china", "chinese", "japan", "japanese", "india", "indian", "korea", "korean",
        "asia", "asian", "boj", "pboc", "singapore", "taiwan", "vietnam", "indonesia",
        "hong kong", "shanghai", "tokyo", "beijing", "rbi", "nikkei"
    ],
    "Middle East": [
        "saudi", "uae", "emirates", "iran", "iranian", "israel", "israeli", "opec",
        "middle east", "gulf", "qatar", "kuwait", "iraq", "syria", "yemen", "lebanon",
        "turkey", "turkish", "erdogan"
    ],
    "South America": [
        "brazil", "brazilian", "argentina", "argentine", "chile", "chilean", 
        "latin america", "south america", "colombia", "peru", "venezuela"
    ],
    "Africa": [
        "africa", "african", "nigeria", "nigerian", "south africa", "egypt", 
        "egyptian", "kenya", "morocco", "ethiopia"
    ],
    "Oceania": [
        "australia", "australian", "new zealand", "rba", "pacific"
    ],
    "Global": [
        "global", "world", "worldwide", "imf", "world bank", "international", 
        "g7", "g20", "wto", "un", "united nations"
    ],
}

COUNTRY_MAPPING = {
    # North America
    "united states": "United States", "us ": "United States", "u.s.": "United States",
    "america": "United States", "american": "United States", "washington": "United States",
    "fed ": "United States", "federal reserve": "United States",
    "canada": "Canada", "canadian": "Canada", "ottawa": "Canada",
    "mexico": "Mexico", "mexican": "Mexico",
    
    # Europe
    "germany": "Germany", "german": "Germany", "berlin": "Germany", "bundesbank": "Germany",
    "france": "France", "french": "France", "paris": "France", "macron": "France",
    "united kingdom": "United Kingdom", "uk ": "United Kingdom", "britain": "United Kingdom",
    "british": "United Kingdom", "england": "United Kingdom", "london": "United Kingdom",
    "italy": "Italy", "italian": "Italy", "rome": "Italy",
    "spain": "Spain", "spanish": "Spain", "madrid": "Spain",
    "netherlands": "Netherlands", "dutch": "Netherlands", "amsterdam": "Netherlands",
    "switzerland": "Switzerland", "swiss": "Switzerland", "snb": "Switzerland",
    "sweden": "Sweden", "swedish": "Sweden", "riksbank": "Sweden",
    "norway": "Norway", "norwegian": "Norway",
    "poland": "Poland", "polish": "Poland", "warsaw": "Poland",
    "austria": "Austria", "austrian": "Austria", "vienna": "Austria",
    "belgium": "Belgium", "belgian": "Belgium", "brussels": "Belgium",
    "greece": "Greece", "greek": "Greece", "athens": "Greece",
    "portugal": "Portugal", "portuguese": "Portugal", "lisbon": "Portugal",
    "ireland": "Ireland", "irish": "Ireland", "dublin": "Ireland",
    "finland": "Finland", "finnish": "Finland",
    "denmark": "Denmark", "danish": "Denmark", "copenhagen": "Denmark",
    "czech": "Czech Republic", "prague": "Czech Republic",
    "hungary": "Hungary", "hungarian": "Hungary", "budapest": "Hungary",
    "romania": "Romania", "romanian": "Romania",
    "eurozone": "Eurozone", "euro area": "Eurozone", "ecb": "Eurozone",
    "russia": "Russia", "russian": "Russia", "moscow": "Russia", "kremlin": "Russia", "putin": "Russia",
    "ukraine": "Ukraine", "ukrainian": "Ukraine", "kyiv": "Ukraine", "zelensky": "Ukraine",
    
    # Asia
    "china": "China", "chinese": "China", "beijing": "China", "pboc": "China", "shanghai": "China", "xi jinping": "China",
    "japan": "Japan", "japanese": "Japan", "tokyo": "Japan", "boj": "Japan", "yen": "Japan", "nikkei": "Japan",
    "india": "India", "indian": "India", "delhi": "India", "mumbai": "India", "rbi": "India", "modi": "India",
    "south korea": "South Korea", "korea": "South Korea", "korean": "South Korea", "seoul": "South Korea",
    "taiwan": "Taiwan", "taiwanese": "Taiwan", "taipei": "Taiwan",
    "singapore": "Singapore", "mas": "Singapore",
    "indonesia": "Indonesia", "indonesian": "Indonesia", "jakarta": "Indonesia",
    "malaysia": "Malaysia", "malaysian": "Malaysia", "kuala lumpur": "Malaysia",
    "thailand": "Thailand", "thai": "Thailand", "bangkok": "Thailand",
    "vietnam": "Vietnam", "vietnamese": "Vietnam", "hanoi": "Vietnam",
    "philippines": "Philippines", "filipino": "Philippines", "manila": "Philippines",
    "hong kong": "Hong Kong",
    "pakistan": "Pakistan", "pakistani": "Pakistan", "islamabad": "Pakistan",
    "bangladesh": "Bangladesh",
    
    # Middle East
    "saudi": "Saudi Arabia", "riyadh": "Saudi Arabia",
    "uae": "United Arab Emirates", "emirates": "United Arab Emirates", "dubai": "United Arab Emirates", "abu dhabi": "United Arab Emirates",
    "iran": "Iran", "iranian": "Iran", "tehran": "Iran",
    "israel": "Israel", "israeli": "Israel", "tel aviv": "Israel", "netanyahu": "Israel",
    "turkey": "Turkey", "turkish": "Turkey", "ankara": "Turkey", "erdogan": "Turkey", "istanbul": "Turkey",
    "qatar": "Qatar", "doha": "Qatar",
    "kuwait": "Kuwait",
    "iraq": "Iraq", "iraqi": "Iraq", "baghdad": "Iraq",
    "syria": "Syria", "syrian": "Syria", "damascus": "Syria",
    "lebanon": "Lebanon", "lebanese": "Lebanon", "beirut": "Lebanon",
    "egypt": "Egypt", "egyptian": "Egypt", "cairo": "Egypt",
    
    # South America
    "brazil": "Brazil", "brazilian": "Brazil", "brasilia": "Brazil", "sao paulo": "Brazil",
    "argentina": "Argentina", "argentine": "Argentina", "buenos aires": "Argentina", "milei": "Argentina",
    "chile": "Chile", "chilean": "Chile", "santiago": "Chile",
    "colombia": "Colombia", "colombian": "Colombia", "bogota": "Colombia",
    "peru": "Peru", "peruvian": "Peru", "lima": "Peru",
    "venezuela": "Venezuela", "venezuelan": "Venezuela", "caracas": "Venezuela",
    
    # Africa
    "south africa": "South Africa", "johannesburg": "South Africa", "sarb": "South Africa",
    "nigeria": "Nigeria", "nigerian": "Nigeria", "lagos": "Nigeria",
    "kenya": "Kenya", "kenyan": "Kenya", "nairobi": "Kenya",
    "morocco": "Morocco", "moroccan": "Morocco",
    "ethiopia": "Ethiopia", "ethiopian": "Ethiopia",
    
    # Oceania
    "australia": "Australia", "australian": "Australia", "sydney": "Australia", "rba": "Australia",
    "new zealand": "New Zealand", "rbnz": "New Zealand", "auckland": "New Zealand",
}

# ============================================================================
# IMPACT AND SENTIMENT KEYWORDS
# ============================================================================

HIGH_IMPACT_KEYWORDS = [
    "rate decision", "fed", "ecb", "gdp", "employment report", "nonfarm",
    "inflation data", "cpi", "crisis", "recession", "crash", "default",
    "war", "invasion", "attack", "emergency", "collapse", "surge", "plunge"
]

MEDIUM_IMPACT_KEYWORDS = [
    "pmi", "retail sales", "housing", "consumer", "earnings", "forecast",
    "policy", "meeting", "guidance", "outlook", "tension", "dispute"
]

POSITIVE_SENTIMENT = [
    "growth", "rises", "gains", "surge", "boost", "improves", "recovery",
    "beats", "positive", "strong", "rally", "climbs", "jumps", "soars",
    "optimism", "breakthrough", "success", "deal", "agreement", "peace"
]

NEGATIVE_SENTIMENT = [
    "falls", "drops", "decline", "crisis", "recession", "crash", "slump",
    "weak", "negative", "losses", "plunges", "cuts", "fears", "concerns",
    "war", "conflict", "attack", "collapse", "default", "miss", "below"
]

# ============================================================================
# HELPER FUNCTIONS
# ============================================================================

def generate_id(headline: str, source: str, date: str) -> str:
    """Generate a unique ID for a news item."""
    content = f"{headline[:100]}{source}{date[:10]}"
    return f"news-{hashlib.md5(content.encode()).hexdigest()[:10]}"


def clean_html(text: str) -> str:
    """Remove HTML tags and decode entities."""
    if not text:
        return ""
    text = unescape(text)
    text = re.sub(r'<[^>]+>', '', text)
    text = re.sub(r'\s+', ' ', text).strip()
    # Remove common RSS artifacts
    text = re.sub(r'\[…\]|\[\.\.\.\]|Continue reading.*$', '', text)
    return text[:500]  # Limit length


def categorize_news(headline: str, summary: str) -> Tuple[str, str]:
    """
    Categorize news as geopolitical or macro, and determine sub-category.
    Returns: (type, category)
    """
    text = (headline + " " + summary).lower()
    
    # Check geopolitical categories first
    geo_scores = {}
    for category, keywords in GEO_CATEGORY_KEYWORDS.items():
        score = sum(1 for kw in keywords if kw in text)
        geo_scores[category] = score
    
    # Check macro categories
    macro_scores = {}
    for category, keywords in MACRO_CATEGORY_KEYWORDS.items():
        score = sum(1 for kw in keywords if kw in text)
        macro_scores[category] = score
    
    max_geo = max(geo_scores.values()) if geo_scores else 0
    max_macro = max(macro_scores.values()) if macro_scores else 0
    
    # Determine type and category
    if max_geo > max_macro and max_geo > 0:
        category = max(geo_scores, key=geo_scores.get)
        return "geopolitical", category
    elif max_macro > 0:
        category = max(macro_scores, key=macro_scores.get)
        return "macro", category
    
    return "macro", "general"


def detect_region(headline: str, summary: str) -> str:
    """Detect region from news content."""
    text = (headline + " " + summary).lower()
    
    scores = {}
    for region, keywords in REGION_KEYWORDS.items():
        score = sum(1 for kw in keywords if kw in text)
        scores[region] = score
    
    if max(scores.values()) > 0:
        return max(scores, key=scores.get)
    return "Global"


def detect_country(headline: str, summary: str) -> str:
    """Extract specific country mention."""
    text = (headline + " " + summary).lower()
    
    for keyword, country in COUNTRY_MAPPING.items():
        if keyword in text:
            return country
    return "Global"


def assess_impact(headline: str, summary: str) -> str:
    """Assess the impact level of news."""
    text = (headline + " " + summary).lower()
    
    if any(kw in text for kw in HIGH_IMPACT_KEYWORDS):
        return "high"
    elif any(kw in text for kw in MEDIUM_IMPACT_KEYWORDS):
        return "medium"
    return "low"


def assess_sentiment(headline: str, summary: str) -> str:
    """Simple sentiment analysis."""
    text = (headline + " " + summary).lower()
    
    pos_score = sum(1 for w in POSITIVE_SENTIMENT if w in text)
    neg_score = sum(1 for w in NEGATIVE_SENTIMENT if w in text)
    
    if pos_score > neg_score + 1:
        return "positive"
    elif neg_score > pos_score + 1:
        return "negative"
    return "neutral"


def parse_date(date_str: str) -> str:
    """Parse various RSS date formats to ISO format."""
    if not date_str:
        return datetime.now(timezone.utc).isoformat() + "Z"
    
    date_str = date_str.strip()
    
    formats = [
        "%a, %d %b %Y %H:%M:%S %z",
        "%a, %d %b %Y %H:%M:%S GMT",
        "%a, %d %b %Y %H:%M:%S +0000",
        "%Y-%m-%dT%H:%M:%SZ",
        "%Y-%m-%dT%H:%M:%S%z",
        "%Y-%m-%dT%H:%M:%S.%fZ",
        "%Y-%m-%d %H:%M:%S",
        "%d %b %Y %H:%M:%S %z",
    ]
    
    for fmt in formats:
        try:
            parsed = datetime.strptime(date_str, fmt)
            return parsed.isoformat()
        except ValueError:
            continue
    
    return datetime.now(timezone.utc).isoformat() + "Z"


def is_relevant_news(headline: str, summary: str) -> bool:
    """Check if news is relevant for macro/geopolitical tracking."""
    text = (headline + " " + summary).lower()
    
    # Broad relevance keywords - be inclusive
    relevance_keywords = [
        # Economics
        "economy", "economic", "gdp", "inflation", "rate", "central bank",
        "fed", "federal reserve", "trade", "employment", "growth", "market",
        "currency", "fiscal", "monetary", "government", "policy", "budget",
        "deficit", "surplus", "stimulus", "recession", "expansion",
        # Markets
        "stock", "bond", "yield", "investor", "trading", "wall street",
        "nasdaq", "s&p", "dow", "ftse", "nikkei", "index", "equities",
        # Central banks
        "ecb", "boj", "pboc", "rbi", "boe", "fomc", "powell", "lagarde",
        "interest", "hike", "cut", "hawkish", "dovish",
        # Commodities
        "oil", "crude", "gas", "gold", "silver", "copper", "commodity",
        "opec", "energy", "prices",
        # Geopolitics
        "war", "conflict", "military", "diplomatic", "geopolitical",
        "sanction", "tariff", "tension", "alliance", "nato", "treaty",
        "election", "vote", "summit", "negotiations",
        # Countries/regions
        "china", "russia", "ukraine", "europe", "asia", "middle east",
        "israel", "iran", "india", "japan", "germany", "britain", "uk",
        "france", "brazil", "mexico", "australia", "canada",
        # Business
        "earnings", "revenue", "profit", "loss", "company", "corporate",
        "merger", "acquisition", "ipo", "tech", "bank", "financial",
        # General news
        "breaking", "report", "data", "forecast", "outlook", "analysis",
        "crisis", "collapse", "surge", "plunge", "rally", "slump"
    ]
    
    return any(kw in text for kw in relevance_keywords)


def normalize_headline(headline: str) -> str:
    """Normalize headline for deduplication."""
    # Lowercase, remove punctuation, extra spaces
    normalized = headline.lower()
    normalized = re.sub(r'[^\w\s]', '', normalized)
    normalized = re.sub(r'\s+', ' ', normalized).strip()
    return normalized[:100]


# ============================================================================
# RSS FETCHING
# ============================================================================

def fetch_rss_feed(url: str, source: str) -> List[Dict]:
    """Fetch and parse an RSS feed."""
    news_items = []
    
    for attempt in range(RETRY_ATTEMPTS):
        try:
            req = urllib.request.Request(
                url,
                headers={
                    'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) MacroNewsBot/2.0',
                    'Accept': 'application/rss+xml, application/xml, text/xml, */*',
                }
            )
            
            with urllib.request.urlopen(req, timeout=FETCH_TIMEOUT, context=SSL_CONTEXT) as response:
                content = response.read()
                
                # Try parsing as XML
                try:
                    root = ET.fromstring(content)
                except ET.ParseError:
                    # Try removing invalid chars
                    content_str = content.decode('utf-8', errors='ignore')
                    content_str = re.sub(r'[\x00-\x08\x0b\x0c\x0e-\x1f]', '', content_str)
                    root = ET.fromstring(content_str.encode())
                
                # Handle different RSS/Atom formats
                namespaces = {
                    'atom': 'http://www.w3.org/2005/Atom',
                    'content': 'http://purl.org/rss/1.0/modules/content/',
                    'dc': 'http://purl.org/dc/elements/1.1/',
                }
                
                # Find items
                items = root.findall('.//item')
                if len(items) == 0:
                    items = root.findall('.//{http://www.w3.org/2005/Atom}entry')
                if len(items) == 0:
                    items = root.findall('.//entry')
                
                for item in items[:MAX_ITEMS_PER_FEED]:
                    # Get title - check each possibility
                    title_elem = item.find('title')
                    if title_elem is None:
                        title_elem = item.find('{http://www.w3.org/2005/Atom}title')
                    
                    # Get description - check each possibility
                    desc_elem = item.find('description')
                    if desc_elem is None:
                        desc_elem = item.find('summary')
                    if desc_elem is None:
                        desc_elem = item.find('{http://www.w3.org/2005/Atom}summary')
                    if desc_elem is None:
                        desc_elem = item.find('{http://purl.org/rss/1.0/modules/content/}encoded')
                    
                    # Get date - check each possibility
                    date_elem = item.find('pubDate')
                    if date_elem is None:
                        date_elem = item.find('published')
                    if date_elem is None:
                        date_elem = item.find('{http://www.w3.org/2005/Atom}published')
                    if date_elem is None:
                        date_elem = item.find('{http://www.w3.org/2005/Atom}updated')
                    if date_elem is None:
                        date_elem = item.find('{http://purl.org/dc/elements/1.1/}date')
                    
                    if title_elem is not None and title_elem.text:
                        headline = clean_html(title_elem.text)
                        summary = clean_html(desc_elem.text if desc_elem is not None and desc_elem.text else "")
                        
                        if not summary:
                            summary = headline
                        
                        # Truncate summary
                        if len(summary) > 350:
                            summary = summary[:347] + "..."
                        
                        # Parse date
                        date_str = date_elem.text if date_elem is not None and date_elem.text else None
                        date_iso = parse_date(date_str)
                        
                        # Check relevance
                        if not is_relevant_news(headline, summary):
                            continue
                        
                        # Categorize
                        news_type, category = categorize_news(headline, summary)
                        
                        news_item = {
                            "id": generate_id(headline, source, date_iso),
                            "headline": headline,
                            "source": source,
                            "date": date_iso,
                            "region": detect_region(headline, summary),
                            "country": detect_country(headline, summary),
                            "type": news_type,  # "macro" or "geopolitical"
                            "category": category,
                            "impactLevel": assess_impact(headline, summary),
                            "summary": summary,
                            "sentiment": assess_sentiment(headline, summary),
                        }
                        news_items.append(news_item)
                
                break  # Success, exit retry loop
                
        except urllib.error.URLError as e:
            if attempt < RETRY_ATTEMPTS - 1:
                time.sleep(1)
                continue
            print(f"  ⚠️  Failed to fetch {url}: {e}", file=sys.stderr)
        except ET.ParseError as e:
            print(f"  ⚠️  Failed to parse {url}: {e}", file=sys.stderr)
            break
        except Exception as e:
            if attempt < RETRY_ATTEMPTS - 1:
                time.sleep(1)
                continue
            print(f"  ⚠️  Error processing {url}: {e}", file=sys.stderr)
    
    return news_items


# ============================================================================
# DATABASE OPERATIONS
# ============================================================================

def load_database() -> Dict:
    """Load existing database or create new one."""
    if DB_PATH.exists():
        try:
            with open(DB_PATH, 'r', encoding='utf-8') as f:
                return json.load(f)
        except json.JSONDecodeError:
            print("⚠️  Database corrupted, creating new one")
    
    return {
        "metadata": {
            "lastUpdated": None,
            "version": "2.0",
            "sources": list(RSS_FEEDS.keys()),
            "countryCount": 0,
            "newsCount": 0
        },
        "news": [],
        "centralBankRates": {},
        "countryData": {},
        "commodityPrices": {},
        "economicCalendar": []
    }


def save_database(db: Dict) -> None:
    """Save database to disk."""
    DB_PATH.parent.mkdir(parents=True, exist_ok=True)
    
    with open(DB_PATH, 'w', encoding='utf-8') as f:
        json.dump(db, f, indent=2, ensure_ascii=False)


def deduplicate_news(news_items: List[Dict]) -> List[Dict]:
    """Remove duplicate news items by normalized headline similarity."""
    seen_headlines = set()
    seen_ids = set()
    unique_items = []
    
    for item in news_items:
        # Check ID
        if item['id'] in seen_ids:
            continue
        
        # Check normalized headline
        normalized = normalize_headline(item['headline'])
        if normalized in seen_headlines:
            continue
        
        # Check for very similar headlines (first 50 chars normalized)
        short_normalized = normalized[:50]
        similar = False
        for seen in seen_headlines:
            if seen.startswith(short_normalized) or short_normalized.startswith(seen[:50]):
                similar = True
                break
        
        if similar:
            continue
        
        seen_ids.add(item['id'])
        seen_headlines.add(normalized)
        unique_items.append(item)
    
    return unique_items


# ============================================================================
# MAIN FUNCTIONS
# ============================================================================

def fetch_all_news(verbose: bool = True) -> List[Dict]:
    """Fetch news from all configured sources."""
    all_news = []
    total_sources = len(RSS_FEEDS)
    
    for idx, (source, feeds) in enumerate(RSS_FEEDS.items(), 1):
        if not feeds:
            continue
        
        if verbose:
            print(f"📰 [{idx}/{total_sources}] Fetching from {source}...")
        
        source_items = []
        for feed_url in feeds:
            items = fetch_rss_feed(feed_url, source)
            source_items.extend(items)
            if verbose and items:
                print(f"   ✓ Found {len(items)} items from feed")
        
        all_news.extend(source_items)
        if verbose:
            print(f"   → Total: {len(source_items)} relevant items from {source}")
    
    return all_news


def update_database(verbose: bool = True) -> Dict:
    """Main function to update the news database."""
    if verbose:
        print("=" * 60)
        print("🌐 Enhanced Macro & Geopolitical News Fetcher v2.0")
        print(f"📅 {datetime.now(timezone.utc).strftime('%Y-%m-%d %H:%M:%S')} UTC")
        print(f"📰 Sources: {len(RSS_FEEDS)} providers")
        print("=" * 60)
    
    # Load existing database
    db = load_database()
    existing_news = db.get('news', [])
    existing_ids = {item['id'] for item in existing_news}
    
    if verbose:
        print(f"\n📊 Current database: {len(existing_news)} news items")
        print(f"\n🔄 Fetching latest news from {len(RSS_FEEDS)} sources...\n")
    
    # Fetch new news
    new_news = fetch_all_news(verbose)
    
    # Filter out duplicates
    fresh_news = [item for item in new_news if item['id'] not in existing_ids]
    
    if verbose:
        print(f"\n✨ Found {len(fresh_news)} new unique items (from {len(new_news)} total fetched)")
    
    # Combine and deduplicate
    all_news = fresh_news + existing_news
    all_news = deduplicate_news(all_news)
    
    # Sort by date (newest first)
    all_news.sort(key=lambda x: x.get('date', ''), reverse=True)
    
    # Keep only the most recent items
    all_news = all_news[:MAX_NEWS_ITEMS]
    
    # Update database
    db['news'] = all_news
    db['metadata']['lastUpdated'] = datetime.now(timezone.utc).isoformat() + "Z"
    db['metadata']['newsCount'] = len(all_news)
    db['metadata']['sources'] = list(RSS_FEEDS.keys())
    
    # Count by type
    macro_count = sum(1 for n in all_news if n.get('type') == 'macro')
    geo_count = sum(1 for n in all_news if n.get('type') == 'geopolitical')
    
    # Save
    save_database(db)
    
    if verbose:
        print(f"\n✅ Database updated: {len(all_news)} total items")
        print(f"   📈 Macro news: {macro_count}")
        print(f"   🌍 Geopolitical news: {geo_count}")
        print(f"💾 Saved to: {DB_PATH}")
        
        # Summary by category
        categories = {}
        for item in fresh_news:
            cat = item.get('category', 'general')
            categories[cat] = categories.get(cat, 0) + 1
        
        if categories:
            print("\n📈 New items by category:")
            for cat, count in sorted(categories.items(), key=lambda x: -x[1]):
                print(f"   • {cat}: {count}")
        
        # Summary by source
        sources = {}
        for item in fresh_news:
            src = item.get('source', 'Unknown')
            sources[src] = sources.get(src, 0) + 1
        
        if sources:
            print("\n📰 New items by source:")
            for src, count in sorted(sources.items(), key=lambda x: -x[1])[:10]:
                print(f"   • {src}: {count}")
    
    return db


def show_recent(n: int = 15) -> None:
    """Display recent news items."""
    db = load_database()
    news = db.get('news', [])[:n]
    
    print(f"\n📰 Most Recent {n} News Items:")
    print("-" * 70)
    
    for item in news:
        date = item.get('date', '')[:10]
        source = item.get('source', 'Unknown')[:12].ljust(12)
        headline = item.get('headline', 'No headline')[:60]
        impact = item.get('impactLevel', 'low')
        news_type = item.get('type', 'macro')
        
        impact_icon = {'high': '🔴', 'medium': '🟡', 'low': '🟢'}.get(impact, '⚪')
        type_icon = '📈' if news_type == 'macro' else '🌍'
        
        print(f"{impact_icon}{type_icon} [{date}] {source} | {headline}")
    
    print("-" * 70)
    print(f"Total in database: {len(db.get('news', []))} items")


def get_news_summary() -> Dict:
    """Get summary statistics of the news database."""
    db = load_database()
    news = db.get('news', [])
    
    summary = {
        "total": len(news),
        "lastUpdated": db.get('metadata', {}).get('lastUpdated'),
        "byType": {},
        "byCategory": {},
        "byRegion": {},
        "bySource": {},
        "byImpact": {},
        "bySentiment": {},
    }
    
    for item in news:
        # By type
        t = item.get('type', 'unknown')
        summary['byType'][t] = summary['byType'].get(t, 0) + 1
        
        # By category
        c = item.get('category', 'general')
        summary['byCategory'][c] = summary['byCategory'].get(c, 0) + 1
        
        # By region
        r = item.get('region', 'Global')
        summary['byRegion'][r] = summary['byRegion'].get(r, 0) + 1
        
        # By source
        s = item.get('source', 'Unknown')
        summary['bySource'][s] = summary['bySource'].get(s, 0) + 1
        
        # By impact
        i = item.get('impactLevel', 'low')
        summary['byImpact'][i] = summary['byImpact'].get(i, 0) + 1
        
        # By sentiment
        sent = item.get('sentiment', 'neutral')
        summary['bySentiment'][sent] = summary['bySentiment'].get(sent, 0) + 1
    
    return summary


# ============================================================================
# CLI
# ============================================================================

if __name__ == "__main__":
    import argparse
    
    parser = argparse.ArgumentParser(description="Enhanced Macro & Geopolitical News Fetcher")
    parser.add_argument("command", nargs="?", default="update", 
                       choices=["update", "recent", "summary", "help"],
                       help="Command to run")
    parser.add_argument("-n", "--count", type=int, default=15,
                       help="Number of items to show for 'recent' command")
    parser.add_argument("-q", "--quiet", action="store_true",
                       help="Suppress verbose output")
    
    args = parser.parse_args()
    
    if args.command == "update":
        update_database(verbose=not args.quiet)
    elif args.command == "recent":
        show_recent(args.count)
    elif args.command == "summary":
        summary = get_news_summary()
        print(json.dumps(summary, indent=2))
    elif args.command == "help":
        parser.print_help()
    else:
        update_database(verbose=not args.quiet)
