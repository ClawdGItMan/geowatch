/**
 * Polymarket Integration for GeoWatch
 * Fetches and displays prediction market data from Polymarket's Gamma API
 */

const PolymarketAPI = {
    GAMMA_API: 'https://gamma-api.polymarket.com',
    POLYMARKET_URL: 'https://polymarket.com/event',
    
    // Cache settings
    cache: {},
    cacheTimeout: 5 * 60 * 1000, // 5 minutes

    /**
     * Fetch markets from Gamma API with caching
     */
    async fetchMarkets(params = {}) {
        const cacheKey = JSON.stringify(params);
        const cached = this.cache[cacheKey];
        
        if (cached && Date.now() - cached.timestamp < this.cacheTimeout) {
            return cached.data;
        }

        try {
            const url = new URL(`${this.GAMMA_API}/markets`);
            Object.entries({
                closed: 'false',
                active: 'true',
                limit: 100,
                order: 'volume24hr',
                ascending: 'false',
                ...params
            }).forEach(([k, v]) => url.searchParams.append(k, v));

            const resp = await fetch(url);
            if (!resp.ok) throw new Error(`API error: ${resp.status}`);
            
            const data = await resp.json();
            this.cache[cacheKey] = { data, timestamp: Date.now() };
            return data;
        } catch (error) {
            console.error('Polymarket API error:', error);
            return [];
        }
    },

    /**
     * Parse outcomes and prices from market data
     */
    parseOutcomes(market) {
        try {
            // Handle both array and JSON string formats
            let outcomes = market.outcomes || [];
            let prices = market.outcomePrices || [];
            
            // If they're strings, parse them
            if (typeof outcomes === 'string') {
                outcomes = JSON.parse(outcomes);
            }
            if (typeof prices === 'string') {
                prices = JSON.parse(prices);
            }
            
            return outcomes.map((outcome, i) => ({
                outcome,
                price: parseFloat(prices[i] || 0)
            }));
        } catch (e) {
            console.error('Error parsing outcomes:', e);
            return [];
        }
    },

    /**
     * Get YES probability as percentage
     */
    getYesProbability(market) {
        const outcomes = this.parseOutcomes(market);
        const yes = outcomes.find(o => o.outcome.toLowerCase() === 'yes');
        return yes ? yes.price * 100 : (outcomes[0]?.price || 0) * 100;
    },

    /**
     * Format volume with K/M suffix
     */
    formatVolume(vol) {
        const v = parseFloat(vol) || 0;
        if (v >= 1_000_000) return `$${(v/1_000_000).toFixed(1)}M`;
        if (v >= 1_000) return `$${(v/1_000).toFixed(1)}K`;
        return `$${v.toFixed(0)}`;
    },

    /**
     * Get color class based on probability
     */
    getProbabilityClass(prob) {
        if (prob >= 70) return 'high-prob';
        if (prob >= 30) return 'medium-prob';
        return 'low-prob';
    },

    /**
     * Get probability color (green > yellow > red)
     */
    getProbabilityColor(prob) {
        if (prob >= 70) return '#10b981'; // green
        if (prob >= 30) return '#f59e0b'; // yellow
        return '#ef4444'; // red
    },

    // ============================================
    // CATEGORY FILTERS
    // ============================================

    /**
     * Get geopolitical markets (conflicts, diplomacy)
     */
    async getGeopoliticalMarkets() {
        const markets = await this.fetchMarkets({ limit: 200 });
        const keywords = [
            // Ukraine/Russia
            'ukraine', 'russia', 'putin', 'zelensky', 'crimea', 'donbas', 'kyiv', 'moscow',
            // Israel/Palestine
            'israel', 'palestine', 'gaza', 'hamas', 'netanyahu', 'west bank', 'hezbollah',
            // Taiwan/China
            'taiwan', 'china', 'xi jinping', 'beijing', 'strait',
            // North Korea
            'north korea', 'kim jong', 'pyongyang',
            // Iran
            'iran', 'tehran', 'nuclear deal', 'jcpoa', 'sanctions',
            // Venezuela
            'venezuela', 'maduro', 'caracas',
            // Middle East
            'syria', 'iraq', 'yemen', 'saudi', 'lebanon', 'middle east',
            // Africa
            'sudan', 'niger', 'mali', 'ethiopia', 'congo', 'coup', 'african union',
            // General geopolitical
            'nato', 'invasion', 'ceasefire', 'peace deal', 'war', 'conflict', 'troops',
            'military', 'sanctions', 'territory', 'occupation', 'annexation'
        ];
        
        return markets.filter(m => {
            const q = (m.question || '').toLowerCase();
            const desc = (m.description || '').toLowerCase();
            return keywords.some(kw => q.includes(kw) || desc.includes(kw));
        }).slice(0, 20);
    },

    /**
     * Get economic/market prediction markets
     */
    async getEconomicMarkets() {
        const markets = await this.fetchMarkets({ limit: 200 });
        const keywords = [
            // Fed/rates
            'fed', 'fomc', 'interest rate', 'powell', 'federal reserve', 'rate cut', 'rate hike',
            // Recession/GDP
            'recession', 'gdp', 'economic growth', 'economy',
            // Inflation
            'inflation', 'cpi', 'pce', 'price',
            // Stock market
            's&p', 'sp500', 'dow', 'nasdaq', 'stock market', 'all-time high',
            // Crypto
            'bitcoin', 'btc', 'ethereum', 'eth', 'crypto',
            // Commodities
            'oil', 'gold', 'silver', 'commodity', 'wti', 'brent',
            // Employment
            'unemployment', 'jobs', 'employment', 'payrolls',
            // Other
            'treasury', 'yield', 'debt ceiling', 'default'
        ];
        
        // Exclude pure political (elections handled separately)
        const excludeKeywords = ['president', 'election', 'vote', 'congress', 'senate', 'governor'];
        
        return markets.filter(m => {
            const q = (m.question || '').toLowerCase();
            const desc = (m.description || '').toLowerCase();
            const hasMatch = keywords.some(kw => q.includes(kw) || desc.includes(kw));
            const isExcluded = excludeKeywords.some(kw => q.includes(kw));
            return hasMatch && !isExcluded;
        }).slice(0, 20);
    },

    /**
     * Get election/political markets
     */
    async getElectionMarkets() {
        const markets = await this.fetchMarkets({ limit: 200 });
        const keywords = [
            'election', 'president', 'prime minister', 'vote', 'ballot',
            'congress', 'senate', 'governor', 'parliament', 'referendum',
            'democratic', 'republican', 'labour', 'conservative',
            'win', 'nominee', 'candidate', 'polling'
        ];
        
        return markets.filter(m => {
            const q = (m.question || '').toLowerCase();
            return keywords.some(kw => q.includes(kw));
        }).slice(0, 15);
    },

    /**
     * Get trending markets by 24h volume
     */
    async getTrendingMarkets(limit = 10) {
        return await this.fetchMarkets({ limit });
    },

    // ============================================
    // RENDER FUNCTIONS
    // ============================================

    /**
     * Render a single market card
     */
    renderMarketCard(market, options = {}) {
        const prob = this.getYesProbability(market);
        const probClass = this.getProbabilityClass(prob);
        const probColor = this.getProbabilityColor(prob);
        const vol24h = this.formatVolume(market.volume24hr);
        const totalVol = this.formatVolume(market.volumeNum);
        const slug = market.slug || '';
        const question = market.question || 'Unknown Market';
        const outcomes = this.parseOutcomes(market);
        
        // Format end date
        let endDate = '';
        if (market.endDateIso) {
            const date = new Date(market.endDateIso);
            endDate = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
        }

        return `
            <div class="polymarket-card ${probClass}" data-slug="${slug}">
                <div class="pm-card-header">
                    <div class="pm-probability" style="color: ${probColor}">
                        <span class="pm-prob-value">${prob.toFixed(0)}%</span>
                        <span class="pm-prob-label">YES</span>
                    </div>
                    <div class="pm-volume">
                        <span class="pm-vol-24h">${vol24h}</span>
                        <span class="pm-vol-label">24h Vol</span>
                    </div>
                </div>
                <div class="pm-question">${question}</div>
                <div class="pm-outcomes">
                    ${outcomes.slice(0, 2).map(o => `
                        <span class="pm-outcome">
                            <span class="pm-outcome-name">${o.outcome}</span>
                            <span class="pm-outcome-price">${(o.price * 100).toFixed(0)}%</span>
                        </span>
                    `).join('')}
                </div>
                <div class="pm-card-footer">
                    <span class="pm-total-vol">Total: ${totalVol}</span>
                    ${endDate ? `<span class="pm-end-date">Ends: ${endDate}</span>` : ''}
                    <a href="${this.POLYMARKET_URL}/${slug}" target="_blank" rel="noopener" class="pm-link">
                        <i class="fas fa-external-link-alt"></i>
                    </a>
                </div>
            </div>
        `;
    },

    /**
     * Render a panel of markets
     */
    renderPanel(markets, title, subtitle = '') {
        if (!markets || markets.length === 0) {
            return `
                <div class="polymarket-panel">
                    <div class="pm-panel-header">
                        <h3><i class="fas fa-chart-line"></i> ${title}</h3>
                        ${subtitle ? `<span class="pm-subtitle">${subtitle}</span>` : ''}
                    </div>
                    <div class="pm-empty">No prediction markets found</div>
                </div>
            `;
        }

        return `
            <div class="polymarket-panel">
                <div class="pm-panel-header">
                    <h3><i class="fas fa-chart-line"></i> ${title}</h3>
                    ${subtitle ? `<span class="pm-subtitle">${subtitle}</span>` : ''}
                    <a href="https://polymarket.com" target="_blank" rel="noopener" class="pm-powered-by">
                        Powered by Polymarket
                    </a>
                </div>
                <div class="pm-cards-container">
                    ${markets.map(m => this.renderMarketCard(m)).join('')}
                </div>
            </div>
        `;
    },

    /**
     * Render categorized panels (for sidebar/tab view)
     */
    renderCategorizedPanels(geoMarkets, econMarkets, electionMarkets) {
        return `
            <div class="polymarket-tabs">
                <button class="pm-tab active" data-category="geo">
                    <i class="fas fa-globe"></i> Geopolitical
                </button>
                <button class="pm-tab" data-category="econ">
                    <i class="fas fa-chart-bar"></i> Economic
                </button>
                <button class="pm-tab" data-category="elections">
                    <i class="fas fa-vote-yea"></i> Elections
                </button>
            </div>
            <div class="pm-tab-content active" data-category="geo">
                <div class="pm-cards-container">
                    ${geoMarkets.map(m => this.renderMarketCard(m)).join('')}
                </div>
            </div>
            <div class="pm-tab-content" data-category="econ">
                <div class="pm-cards-container">
                    ${econMarkets.map(m => this.renderMarketCard(m)).join('')}
                </div>
            </div>
            <div class="pm-tab-content" data-category="elections">
                <div class="pm-cards-container">
                    ${electionMarkets.map(m => this.renderMarketCard(m)).join('')}
                </div>
            </div>
        `;
    },

    /**
     * Initialize tab switching
     */
    initTabs(container) {
        const tabs = container.querySelectorAll('.pm-tab');
        const contents = container.querySelectorAll('.pm-tab-content');
        
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const category = tab.dataset.category;
                
                tabs.forEach(t => t.classList.remove('active'));
                contents.forEach(c => c.classList.remove('active'));
                
                tab.classList.add('active');
                container.querySelector(`.pm-tab-content[data-category="${category}"]`)?.classList.add('active');
            });
        });
    },

    // ============================================
    // PAGE INTEGRATION
    // ============================================

    /**
     * Load fallback data from macro_db.json
     */
    async loadFallbackData() {
        try {
            const resp = await fetch('data/macro_db.json');
            const data = await resp.json();
            return data.polymarketData || {};
        } catch (e) {
            console.error('Failed to load fallback data:', e);
            return {};
        }
    },

    /**
     * Initialize Polymarket panel on conflicts page (index.html)
     */
    async initConflictsPage(containerId = 'polymarket-geo-panel') {
        const container = document.getElementById(containerId);
        if (!container) return;

        container.innerHTML = '<div class="pm-loading"><div class="pm-spinner"></div>Loading predictions...</div>';
        
        try {
            const [geoMarkets, electionMarkets] = await Promise.all([
                this.getGeopoliticalMarkets(),
                this.getElectionMarkets()
            ]);
            
            // Show geopolitical markets primarily, with elections secondary
            const allMarkets = [...geoMarkets, ...electionMarkets.slice(0, 5)];
            const uniqueMarkets = Array.from(new Map(allMarkets.map(m => [m.slug, m])).values());
            
            if (uniqueMarkets.length > 0) {
                container.innerHTML = this.renderPanel(
                    uniqueMarkets.slice(0, 15),
                    'Geopolitical Predictions',
                    'Crowd-sourced risk assessment'
                );
            } else {
                throw new Error('No markets from API');
            }
        } catch (error) {
            console.warn('API failed, loading fallback data:', error);
            // Load fallback data
            const fallback = await this.loadFallbackData();
            const markets = [...(fallback.geopolitical || []), ...(fallback.elections || []).slice(0, 3)];
            if (markets.length > 0) {
                container.innerHTML = this.renderPanel(
                    markets,
                    'Geopolitical Predictions',
                    'Sample data (API unavailable)'
                );
            } else {
                container.innerHTML = '<div class="pm-error">No prediction data available</div>';
            }
        }
    },

    /**
     * Initialize Polymarket panel on macro page (macro.html)
     */
    async initMacroPage(containerId = 'polymarket-macro-panel') {
        const container = document.getElementById(containerId);
        if (!container) return;

        container.innerHTML = '<div class="pm-loading"><div class="pm-spinner"></div>Loading predictions...</div>';
        
        try {
            const [econMarkets, trending] = await Promise.all([
                this.getEconomicMarkets(),
                this.getTrendingMarkets(5)
            ]);
            
            // Merge and dedupe
            const allMarkets = [...econMarkets, ...trending];
            const uniqueMarkets = Array.from(new Map(allMarkets.map(m => [m.slug, m])).values());
            
            if (uniqueMarkets.length > 0) {
                container.innerHTML = this.renderPanel(
                    uniqueMarkets.slice(0, 15),
                    'Economic & Market Predictions',
                    'Fed, inflation, stocks & crypto'
                );
            } else {
                throw new Error('No markets from API');
            }
        } catch (error) {
            console.warn('API failed, loading fallback data:', error);
            // Load fallback data
            const fallback = await this.loadFallbackData();
            const markets = fallback.economic || [];
            if (markets.length > 0) {
                container.innerHTML = this.renderPanel(
                    markets,
                    'Economic & Market Predictions',
                    'Sample data (API unavailable)'
                );
            } else {
                container.innerHTML = '<div class="pm-error">No prediction data available</div>';
            }
        }
    },

    /**
     * Initialize full Polymarket sidebar (with tabs)
     */
    async initSidebar(containerId = 'polymarket-sidebar') {
        const container = document.getElementById(containerId);
        if (!container) return;

        container.innerHTML = '<div class="pm-loading"><div class="pm-spinner"></div>Loading predictions...</div>';
        
        try {
            const [geoMarkets, econMarkets, electionMarkets] = await Promise.all([
                this.getGeopoliticalMarkets(),
                this.getEconomicMarkets(),
                this.getElectionMarkets()
            ]);
            
            container.innerHTML = this.renderCategorizedPanels(geoMarkets, econMarkets, electionMarkets);
            this.initTabs(container);
        } catch (error) {
            console.error('Error loading markets:', error);
            container.innerHTML = '<div class="pm-error">Failed to load predictions</div>';
        }
    }
};

// Export for module use or attach to window
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PolymarketAPI;
} else {
    window.PolymarketAPI = PolymarketAPI;
}
