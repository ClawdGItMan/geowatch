/**
 * GeoWatch - Main Application Controller
 * Premium Interactive Dashboard
 * Orchestrates all modules and handles UI interactions
 */

const App = {
    // State
    state: {
        currentTab: 'trending',
        selectedCountry: null,
        newsSource: 'all',
        timelineFilter: 'all',
        sidebarOpen: true,
        chartsInitialized: false,
        animatedElements: new Set()
    },
    
    // Animation utilities
    animations: {
        // Animate number counting up
        countUp(element, target, duration = 1000, suffix = '') {
            const start = 0;
            const startTime = performance.now();
            
            const animate = (currentTime) => {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                
                // Easing function (ease-out-expo)
                const eased = 1 - Math.pow(1 - progress, 3);
                const current = Math.floor(start + (target - start) * eased);
                
                element.textContent = current.toLocaleString() + suffix;
                
                if (progress < 1) {
                    requestAnimationFrame(animate);
                } else {
                    element.textContent = target.toLocaleString() + suffix;
                }
            };
            
            requestAnimationFrame(animate);
        },
        
        // Staggered entrance animation for cards
        staggeredEntrance(container, selector, delay = 50) {
            const items = container.querySelectorAll(selector);
            items.forEach((item, index) => {
                item.style.opacity = '0';
                item.style.transform = 'translateY(20px)';
                
                setTimeout(() => {
                    item.style.transition = 'opacity 0.4s cubic-bezier(0.16, 1, 0.3, 1), transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
                    item.style.opacity = '1';
                    item.style.transform = 'translateY(0)';
                }, index * delay);
            });
        },
        
        // Ripple effect for buttons
        addRipple(event) {
            const button = event.currentTarget;
            const ripple = document.createElement('span');
            const rect = button.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = event.clientX - rect.left - size / 2;
            const y = event.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%);
                border-radius: 50%;
                transform: scale(0);
                animation: rippleEffect 0.6s ease-out;
                pointer-events: none;
            `;
            
            button.style.position = 'relative';
            button.style.overflow = 'hidden';
            button.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        }
    },
    
    // Initialize application
    async init() {
        console.log('[App] Starting GeoWatch...');
        
        // Safety timeout - always hide loading screen after 8 seconds
        setTimeout(() => {
            console.log('[App] Safety timeout - forcing app visible');
            this.hideLoadingScreen();
        }, 8000);
        
        try {
            // Show loading progress
            await this.simulateLoading();
            
            // Initialize modules
            await this.initializeModules();
            
            // Setup UI
            this.setupUI();
            this.setupEventListeners();
            
            // Update displays
            this.updateDateTime();
            this.updateStats();
            this.renderTrendingNews();
            this.renderRegions();
            this.renderTimeline();
            
            // Start auto-updates
            setInterval(() => this.updateDateTime(), 1000);
            setInterval(() => this.updateStats(), 30000);
        } catch (error) {
            console.error('[App] Initialization error:', error);
        }
        
        // Hide loading screen
        this.hideLoadingScreen();
        
        console.log('[App] GeoWatch ready');
    },
    
    // Simulate loading progress
    async simulateLoading() {
        return new Promise(resolve => {
            setTimeout(resolve, 2000);
        });
    },
    
    // Initialize all modules
    async initializeModules() {
        try {
            await MapController.init();
            await NewsService.init();
        } catch (error) {
            console.error('[App] Module initialization error:', error);
        }
    },
    
    // Hide loading screen
    hideLoadingScreen() {
        const loadingScreen = document.getElementById('loading-screen');
        const app = document.getElementById('app');
        const navBar = document.getElementById('nav-bar');
        
        loadingScreen.classList.add('fade-out');
        app.classList.remove('hidden');
        if (navBar) navBar.classList.remove('hidden');
        
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    },
    
    // Setup UI components
    setupUI() {
        // Initialize tooltips, etc.
    },
    
    // Setup all event listeners
    setupEventListeners() {
        // Tab switching
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const tab = e.currentTarget.dataset.tab;
                this.switchTab(tab);
            });
        });
        
        // Sidebar toggle
        document.getElementById('toggle-sidebar')?.addEventListener('click', () => {
            this.toggleSidebar();
        });
        
        // Stats modal
        document.getElementById('toggle-stats')?.addEventListener('click', () => {
            this.openStatsModal();
        });
        
        // Fullscreen toggle
        document.getElementById('toggle-fullscreen')?.addEventListener('click', () => {
            this.toggleFullscreen();
        });
        
        // Search input
        const searchInput = document.getElementById('search-input');
        searchInput?.addEventListener('input', (e) => {
            this.handleSearch(e.target.value);
        });
        searchInput?.addEventListener('focus', () => {
            this.showSearchResults();
        });
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.search-container')) {
                this.hideSearchResults();
            }
        });
        
        // Modal close buttons
        document.getElementById('close-modal')?.addEventListener('click', () => {
            this.closeCountryModal();
        });
        document.getElementById('close-stats-modal')?.addEventListener('click', () => {
            this.closeStatsModal();
        });
        
        // Modal backdrop click
        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.classList.remove('visible');
                    modal.classList.add('hidden');
                }
            });
        });
        
        // News refresh
        document.getElementById('refresh-news')?.addEventListener('click', async (e) => {
            const btn = e.currentTarget;
            btn.classList.add('spinning');
            await NewsService.fetchNews();
            this.renderTrendingNews();
            btn.classList.remove('spinning');
            this.showToast('News updated', 'Latest headlines loaded', 'success');
        });
        
        // News source filter in modal
        document.querySelectorAll('.source-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.source-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.state.newsSource = e.target.dataset.source;
                this.renderCountryNews();
            });
        });
        
        // Timeline filter
        document.getElementById('timeline-filter')?.addEventListener('change', (e) => {
            this.state.timelineFilter = e.target.value;
            this.renderTimeline();
        });
        
        // Country selected from map
        window.addEventListener('countrySelected', (e) => {
            this.openCountryModal(e.detail);
        });
        
        // News updated
        window.addEventListener('newsUpdated', () => {
            this.renderTrendingNews();
            this.updateStats();
        });
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeCountryModal();
                this.closeStatsModal();
            }
        });
    },
    
    // Switch sidebar tab
    switchTab(tabName) {
        this.state.currentTab = tabName;
        
        // Update tab buttons
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.tab === tabName);
        });
        
        // Update tab content
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.toggle('active', content.id === `${tabName}-tab`);
        });
    },
    
    // Toggle sidebar
    toggleSidebar() {
        const sidebar = document.getElementById('sidebar');
        this.state.sidebarOpen = !this.state.sidebarOpen;
        
        if (window.innerWidth <= 992) {
            sidebar.classList.toggle('open');
        } else {
            sidebar.classList.toggle('collapsed');
        }
    },
    
    // Toggle fullscreen
    toggleFullscreen() {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen();
        } else {
            document.exitFullscreen();
        }
    },
    
    // Update date/time display
    updateDateTime() {
        const now = new Date();
        const timeEl = document.getElementById('current-time');
        const dateEl = document.getElementById('current-date');
        
        if (timeEl) {
            timeEl.textContent = now.toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                hour12: false
            });
        }
        
        if (dateEl) {
            dateEl.textContent = now.toLocaleDateString('en-US', {
                weekday: 'short',
                month: 'short',
                day: 'numeric'
            });
        }
    },
    
    // Update global statistics with animated counters
    updateStats() {
        // Count active conflicts
        let activeConflicts = 0;
        let crisisZones = 0;
        
        Object.values(GeoData.countryData).forEach(country => {
            if (country.conflicts > 0) activeConflicts++;
            if (country.stability <= 20) crisisZones++;
        });
        
        const conflictsEl = document.getElementById('active-conflicts');
        const crisisEl = document.getElementById('crisis-zones');
        const newsEl = document.getElementById('news-today');
        const newsCount = NewsService.cache.news?.length || 0;
        
        // Animate the counters on first load
        if (!this.state.animatedElements.has('stats')) {
            this.state.animatedElements.add('stats');
            
            if (conflictsEl) this.animations.countUp(conflictsEl, activeConflicts, 800);
            if (crisisEl) this.animations.countUp(crisisEl, crisisZones, 800);
            if (newsEl) this.animations.countUp(newsEl, newsCount, 800);
        } else {
            // Just update without animation on subsequent calls
            if (conflictsEl) conflictsEl.textContent = activeConflicts;
            if (crisisEl) crisisEl.textContent = crisisZones;
            if (newsEl) newsEl.textContent = newsCount;
        }
    },
    
    // Handle search input
    handleSearch(query) {
        if (query.length < 2) {
            this.hideSearchResults();
            return;
        }
        
        const results = MapController.searchCountry(query);
        this.renderSearchResults(results);
        this.showSearchResults();
    },
    
    // Render search results
    renderSearchResults(results) {
        const container = document.getElementById('search-results');
        
        if (results.length === 0) {
            container.innerHTML = '<div class="search-result-item"><span>No countries found</span></div>';
            return;
        }
        
        container.innerHTML = results.map(result => `
            <div class="search-result-item" data-code="${result.code}">
                <img src="${GeoData.getFlagUrlByISO3(result.code)}" alt="${result.name}" onerror="this.style.display='none'">
                <span>${result.name}</span>
                <span style="color: ${GeoData.getStabilityColor(result.stability)}; font-size: 0.8rem;">
                    ${GeoData.getStabilityLabel(result.stability)}
                </span>
            </div>
        `).join('');
        
        // Add click handlers
        container.querySelectorAll('.search-result-item').forEach(item => {
            item.addEventListener('click', () => {
                const code = item.dataset.code;
                MapController.focusCountry(code);
                this.hideSearchResults();
                document.getElementById('search-input').value = '';
            });
        });
    },
    
    showSearchResults() {
        document.getElementById('search-results')?.classList.remove('hidden');
    },
    
    hideSearchResults() {
        document.getElementById('search-results')?.classList.add('hidden');
    },
    
    // Render trending news with clickable links
    renderTrendingNews() {
        const container = document.getElementById('trending-list');
        const news = NewsService.getTrendingNews(15);
        
        container.innerHTML = news.map(item => {
            const source = NewsService.getSourceConfig(item.source);
            const reliabilityStars = '★'.repeat(source.reliability || 3) + '☆'.repeat(5 - (source.reliability || 3));
            const countriesStr = item.countries ? item.countries.join(',') : '';
            return `
                <div class="event-card" data-countries="${countriesStr}" data-url="${item.url || '#'}">
                    <div class="event-header">
                        <div class="event-source">
                            <div class="source-icon" style="color: ${source.color}">${source.icon}</div>
                            <span class="source-name">${source.name}</span>
                            <span class="reliability-indicator" title="${source.reliabilityLabel || 'High'}">${reliabilityStars}</span>
                        </div>
                        <span class="event-time">${item.timeAgo}</span>
                    </div>
                    <div class="event-title">${item.title || item.headline}</div>
                    <div class="event-footer">
                        <div class="event-location">
                            <i class="fas fa-map-marker-alt"></i>
                            <span>${item.countries && item.countries.length > 0 ? item.countries.map(c => GeoData.countryData[c]?.name || c).join(', ') : 'Global'}</span>
                        </div>
                        <span class="event-severity ${item.severity}">${item.severity}</span>
                    </div>
                    ${item.url && item.url !== '#' ? `
                        <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="read-more-link" onclick="event.stopPropagation()">
                            Read full article <i class="fas fa-external-link-alt"></i>
                        </a>
                    ` : ''}
                </div>
            `;
        }).join('');
        
        // Add click handlers for map focus
        container.querySelectorAll('.event-card').forEach(card => {
            card.addEventListener('click', (e) => {
                // Don't focus map if clicking the read more link
                if (e.target.closest('.read-more-link')) return;
                
                const countries = card.dataset.countries.split(',');
                if (countries[0]) {
                    MapController.focusCountry(countries[0]);
                }
            });
        });
        
        // Add staggered entrance animation
        this.animations.staggeredEntrance(container, '.event-card', 60);
    },
    
    // Render regions overview
    renderRegions() {
        const container = document.getElementById('regions-list');
        
        container.innerHTML = Object.entries(GeoData.regions).map(([name, data]) => `
            <div class="region-card" data-region="${name}">
                <div class="region-header">
                    <span class="region-name">${name}</span>
                    <span class="region-stability" style="background: ${data.color}20; color: ${data.color}">
                        ${data.activeConflicts} Conflicts
                    </span>
                </div>
                <div class="region-stats">
                    <div class="region-stat">
                        <span class="region-stat-value">${data.countries}</span>
                        <span class="region-stat-label">Countries</span>
                    </div>
                    <div class="region-stat">
                        <span class="region-stat-value">${data.avgStability}</span>
                        <span class="region-stat-label">Avg. Stability</span>
                    </div>
                    <div class="region-stat">
                        <span class="region-stat-value">${data.criticalZones}</span>
                        <span class="region-stat-label">Critical</span>
                    </div>
                </div>
            </div>
        `).join('');
    },
    
    // Render timeline
    renderTimeline() {
        const container = document.getElementById('timeline-list');
        let news = NewsService.getAllNews(20);
        
        // Apply filter
        if (this.state.timelineFilter !== 'all') {
            const filterMap = {
                'conflicts': ['critical', 'high'],
                'politics': ['moderate'],
                'humanitarian': ['critical', 'high']
            };
            const severities = filterMap[this.state.timelineFilter] || [];
            if (severities.length > 0) {
                news = news.filter(item => severities.includes(item.severity));
            }
        }
        
        container.innerHTML = news.map(item => `
            <div class="timeline-item">
                <div class="timeline-dot ${item.severity}"></div>
                <span class="timeline-date">${item.timestamp.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} ${item.timeAgo}</span>
                <div class="timeline-content">
                    <div class="timeline-title">${item.title}</div>
                    <div class="timeline-location">
                        <i class="fas fa-map-marker-alt"></i>
                        ${item.countries.map(c => GeoData.countryData[c]?.name || c).join(', ')}
                    </div>
                </div>
            </div>
        `).join('');
    },
    
    // Open country modal
    openCountryModal(detail) {
        const { code, name, data } = detail;
        this.state.selectedCountry = code;
        
        const modal = document.getElementById('country-modal');
        
        // Set basic info
        document.getElementById('country-flag').src = GeoData.getFlagUrlByISO3(code);
        document.getElementById('country-name').textContent = name;
        document.getElementById('country-region').textContent = data?.region || 'Unknown Region';
        
        // Set conflict type badge
        const conflictTypeBadge = document.getElementById('country-conflict-type');
        if (data?.conflictType) {
            conflictTypeBadge.textContent = data.conflictType;
            conflictTypeBadge.style.display = 'inline-block';
        } else {
            conflictTypeBadge.style.display = 'none';
        }
        
        if (data) {
            // Stability meter
            const stability = data.stability;
            const stabilityFill = document.getElementById('stability-fill');
            const stabilityValue = document.getElementById('stability-value');
            
            stabilityFill.style.width = `${stability}%`;
            stabilityFill.style.background = `linear-gradient(90deg, ${GeoData.getStabilityColor(stability)}, ${GeoData.getStabilityColor(Math.min(100, stability + 20))})`;
            stabilityValue.textContent = `${stability}/100 - ${GeoData.getStabilityLabel(stability)}`;
            stabilityValue.style.color = GeoData.getStabilityColor(stability);
            
            // Stats
            // Animate stats in modal
            const countryNews = NewsService.getCountryNews(code);
            
            setTimeout(() => {
                const popEl = document.getElementById('country-population');
                const conflictsEl = document.getElementById('country-conflicts');
                const refugeesEl = document.getElementById('country-refugees');
                const eventsEl = document.getElementById('country-events');
                
                if (popEl) popEl.textContent = data.population;
                if (conflictsEl) this.animations.countUp(conflictsEl, data.conflicts, 600);
                if (refugeesEl) {
                    const refNum = parseInt(String(data.refugees).replace(/\D/g, '')) || 0;
                    if (refNum > 0 && refNum < 100000) {
                        this.animations.countUp(refugeesEl, refNum, 800);
                    } else {
                        refugeesEl.textContent = GeoData.formatNumber(data.refugees);
                    }
                }
                if (eventsEl) this.animations.countUp(eventsEl, countryNews.length, 500);
            }, 200);
        }
        
        // Render comprehensive conflict overview if available
        this.renderConflictOverview(code);
        
        // Render news
        this.renderCountryNews();
        
        // Show modal
        modal.classList.remove('hidden');
        setTimeout(() => modal.classList.add('visible'), 10);
    },
    
    // Render comprehensive conflict overview
    renderConflictOverview(code) {
        const profile = GeoData.getConflictProfile(code);
        const overviewContainer = document.getElementById('conflict-overview');
        
        if (!profile) {
            overviewContainer.classList.add('hidden');
            return;
        }
        
        overviewContainer.classList.remove('hidden');
        
        // Overview text
        document.getElementById('overview-text').textContent = profile.overview;
        
        // Historical context
        document.getElementById('historical-context').textContent = profile.historicalContext;
        
        // Key actors
        const actorsContainer = document.getElementById('key-actors');
        actorsContainer.innerHTML = profile.keyActors.map(actor => `
            <div class="actor-item">
                <span class="actor-name">${actor.name}</span>
                <span class="actor-type">${actor.type}</span>
            </div>
        `).join('');
        
        // Timeline
        const timelineContainer = document.getElementById('conflict-timeline');
        timelineContainer.innerHTML = profile.timeline.map(event => `
            <div class="timeline-event">
                <span class="timeline-event-date">${event.date}</span>
                <span class="timeline-event-text">${event.event}</span>
            </div>
        `).join('');
        
        // Humanitarian impact
        const impactContainer = document.getElementById('humanitarian-impact');
        const impact = profile.humanitarianImpact;
        impactContainer.innerHTML = `
            <div class="impact-item">
                <span class="impact-value">${impact.casualties}</span>
                <span class="impact-label">Casualties</span>
            </div>
            <div class="impact-item">
                <span class="impact-value">${impact.displaced}</span>
                <span class="impact-label">Displaced</span>
            </div>
            <div class="impact-item">
                <span class="impact-value">${impact.affected}</span>
                <span class="impact-label">Affected Population</span>
            </div>
            <div class="impact-item">
                <span class="impact-value" style="font-size: 0.85rem; color: var(--color-warning)">${impact.infrastructure}</span>
                <span class="impact-label">Infrastructure</span>
            </div>
        `;
        
        // International involvement
        const involvementContainer = document.getElementById('international-involvement');
        involvementContainer.innerHTML = profile.internationalInvolvement.map(item => `
            <div class="involvement-item">
                <div class="involvement-actor">${item.actor}</div>
                <div class="involvement-role">${item.role}</div>
            </div>
        `).join('');
        
        // Peace process
        document.getElementById('peace-process').textContent = profile.peaceProcess;
        
        // Economic impact
        document.getElementById('economic-impact').textContent = profile.economicImpact;
        
        // Sanctions
        document.getElementById('sanctions-info').textContent = profile.sanctions;
    },
    
    // Render country-specific news with clickable links
    renderCountryNews() {
        const container = document.getElementById('country-news');
        const code = this.state.selectedCountry;
        
        if (!code) return;
        
        let news = NewsService.getCountryNews(code, 10);
        
        // Filter by source if needed
        if (this.state.newsSource !== 'all') {
            news = news.filter(item => item.source === this.state.newsSource);
        }
        
        if (news.length === 0) {
            container.innerHTML = '<div class="news-item"><span style="color: var(--text-muted)">No recent news for this country</span></div>';
            return;
        }
        
        container.innerHTML = news.map(item => {
            const source = NewsService.getSourceConfig(item.source);
            const reliabilityStars = '★'.repeat(source.reliability || 3) + '☆'.repeat(5 - (source.reliability || 3));
            return `
                <div class="news-item clickable" data-url="${item.url}" onclick="NewsService.openArticle('${item.url}')">
                    <div class="news-item-source-container">
                        <span class="news-item-source" style="color: ${source.color}">${source.name}</span>
                        <span class="reliability-indicator" title="${source.reliabilityLabel || 'High'} reliability">${reliabilityStars}</span>
                    </div>
                    <div class="news-item-content">
                        <div class="news-item-title">${item.title || item.headline} <i class="fas fa-external-link-alt external-link-icon"></i></div>
                        <span class="news-item-time">${item.timeAgo}</span>
                    </div>
                </div>
            `;
        }).join('');
    },
    
    // Close country modal
    closeCountryModal() {
        const modal = document.getElementById('country-modal');
        modal.classList.remove('visible');
        setTimeout(() => modal.classList.add('hidden'), 300);
        this.state.selectedCountry = null;
    },
    
    // Open global stats modal
    openStatsModal() {
        const modal = document.getElementById('stats-modal');
        modal.classList.remove('hidden');
        setTimeout(() => modal.classList.add('visible'), 10);
        
        // Initialize charts if not already done
        if (!this.state.chartsInitialized) {
            this.initCharts();
            this.state.chartsInitialized = true;
        }
        
        // Render watchlist
        this.renderWatchlist();
    },
    
    // Close stats modal
    closeStatsModal() {
        const modal = document.getElementById('stats-modal');
        modal.classList.remove('visible');
        setTimeout(() => modal.classList.add('hidden'), 300);
    },
    
    // Initialize charts
    initCharts() {
        // Conflicts by region chart
        const conflictsCtx = document.getElementById('conflicts-chart');
        if (conflictsCtx) {
            new Chart(conflictsCtx, {
                type: 'doughnut',
                data: {
                    labels: Object.keys(GeoData.regions),
                    datasets: [{
                        data: Object.values(GeoData.regions).map(r => r.activeConflicts),
                        backgroundColor: Object.values(GeoData.regions).map(r => r.color),
                        borderColor: '#0a0e17',
                        borderWidth: 2
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: true,
                    plugins: {
                        legend: {
                            position: 'bottom',
                            labels: {
                                color: '#94a3b8',
                                font: { family: 'Rajdhani' }
                            }
                        }
                    }
                }
            });
        }
        
        // Stability trend chart
        const trendCtx = document.getElementById('trend-chart');
        if (trendCtx) {
            const months = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
            new Chart(trendCtx, {
                type: 'line',
                data: {
                    labels: months,
                    datasets: [{
                        label: 'Global Stability Index',
                        data: [62, 60, 58, 55, 53, 52],
                        borderColor: '#00f0ff',
                        backgroundColor: 'rgba(0, 240, 255, 0.1)',
                        fill: true,
                        tension: 0.4
                    }, {
                        label: 'Active Conflicts',
                        data: [48, 50, 52, 54, 55, 56],
                        borderColor: '#ef4444',
                        backgroundColor: 'rgba(239, 68, 68, 0.1)',
                        fill: true,
                        tension: 0.4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: true,
                    scales: {
                        x: {
                            ticks: { color: '#64748b' },
                            grid: { color: 'rgba(100, 116, 139, 0.1)' }
                        },
                        y: {
                            ticks: { color: '#64748b' },
                            grid: { color: 'rgba(100, 116, 139, 0.1)' }
                        }
                    },
                    plugins: {
                        legend: {
                            position: 'bottom',
                            labels: {
                                color: '#94a3b8',
                                font: { family: 'Rajdhani' }
                            }
                        }
                    }
                }
            });
        }
    },
    
    // Render watchlist
    renderWatchlist() {
        const container = document.getElementById('watchlist');
        
        container.innerHTML = GeoData.watchlist.map(code => {
            const data = GeoData.countryData[code];
            if (!data) return '';
            
            return `
                <div class="watchlist-item" data-code="${code}">
                    <img src="${GeoData.getFlagUrlByISO3(code)}" alt="${data.name}" onerror="this.style.display='none'">
                    <div class="watchlist-item-info">
                        <span class="watchlist-item-name">${data.name}</span>
                        <span class="watchlist-item-status">${GeoData.getStabilityLabel(data.stability)}</span>
                    </div>
                </div>
            `;
        }).join('');
        
        // Add click handlers
        container.querySelectorAll('.watchlist-item').forEach(item => {
            item.addEventListener('click', () => {
                const code = item.dataset.code;
                this.closeStatsModal();
                MapController.focusCountry(code);
            });
        });
    },
    
    // Show toast notification
    showToast(title, message, type = 'info') {
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        const icons = {
            info: 'fa-info-circle',
            success: 'fa-check-circle',
            warning: 'fa-exclamation-triangle',
            error: 'fa-times-circle'
        };
        
        toast.innerHTML = `
            <div class="toast-icon">
                <i class="fas ${icons[type]}"></i>
            </div>
            <div class="toast-content">
                <div class="toast-title">${title}</div>
                <div class="toast-message">${message}</div>
            </div>
        `;
        
        container.appendChild(toast);
        
        // Trigger animation
        setTimeout(() => toast.classList.add('show'), 10);
        
        // Auto-remove
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 4000);
    }
};

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});

// Export for module use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = App;
}
