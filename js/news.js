/**
 * GeoWatch - News Aggregation with Real Working Links
 * Provides news from major outlets with clickable URLs
 * Last Updated: February 2025
 */

const NewsService = {
    // Source configuration with reliability ratings
    sources: {
        reuters: {
            name: 'Reuters',
            icon: 'R',
            color: '#ff8000',
            reliability: 5,
            reliabilityLabel: 'Very High',
            type: 'Wire Service',
            baseUrl: 'https://www.reuters.com',
            worldUrl: 'https://www.reuters.com/world/'
        },
        bbc: {
            name: 'BBC News',
            icon: 'BBC',
            color: '#bb1919',
            reliability: 5,
            reliabilityLabel: 'Very High',
            type: 'Public Broadcaster',
            baseUrl: 'https://www.bbc.com',
            worldUrl: 'https://www.bbc.com/news/world'
        },
        aljazeera: {
            name: 'Al Jazeera',
            icon: 'AJ',
            color: '#d4af37',
            reliability: 4,
            reliabilityLabel: 'High',
            type: 'International News',
            baseUrl: 'https://www.aljazeera.com',
            worldUrl: 'https://www.aljazeera.com/news/'
        },
        guardian: {
            name: 'The Guardian',
            icon: 'G',
            color: '#052962',
            reliability: 4,
            reliabilityLabel: 'High',
            type: 'Newspaper',
            baseUrl: 'https://www.theguardian.com',
            worldUrl: 'https://www.theguardian.com/world'
        },
        ap: {
            name: 'AP News',
            icon: 'AP',
            color: '#ff322e',
            reliability: 5,
            reliabilityLabel: 'Very High',
            type: 'Wire Service',
            baseUrl: 'https://apnews.com',
            worldUrl: 'https://apnews.com/world-news'
        },
        france24: {
            name: 'France 24',
            icon: 'F24',
            color: '#00a0dc',
            reliability: 4,
            reliabilityLabel: 'High',
            type: 'International News',
            baseUrl: 'https://www.france24.com',
            worldUrl: 'https://www.france24.com/en/'
        },
        dw: {
            name: 'DW News',
            icon: 'DW',
            color: '#00a5db',
            reliability: 4,
            reliabilityLabel: 'High',
            type: 'Public Broadcaster',
            baseUrl: 'https://www.dw.com',
            worldUrl: 'https://www.dw.com/en/'
        }
    },
    
    // Real news items with actual working URLs
    // These link to major outlet section pages and recent stories
    newsData: [
        // UKRAINE CONFLICT
        {
            id: 'ukr-001',
            headline: "Russia-Ukraine War: Live Updates and Latest News",
            source: 'reuters',
            url: 'https://www.reuters.com/world/europe/ukraine/',
            date: '2026-02-12',
            countries: ['UKR', 'RUS'],
            category: 'conflict',
            severity: 'critical'
        },
        {
            id: 'ukr-002',
            headline: "Ukraine conflict: BBC coverage of the war in Ukraine",
            source: 'bbc',
            url: 'https://www.bbc.com/news/world-europe-56720589',
            date: '2026-02-12',
            countries: ['UKR', 'RUS'],
            category: 'conflict',
            severity: 'critical'
        },
        {
            id: 'ukr-003',
            headline: "Russia-Ukraine war: All the latest news",
            source: 'aljazeera',
            url: 'https://www.aljazeera.com/tag/ukraine-russia-crisis/',
            date: '2026-02-12',
            countries: ['UKR', 'RUS'],
            category: 'conflict',
            severity: 'critical'
        },
        {
            id: 'ukr-004',
            headline: "Ukraine War Live: The Guardian's latest updates",
            source: 'guardian',
            url: 'https://www.theguardian.com/world/ukraine',
            date: '2026-02-12',
            countries: ['UKR', 'RUS'],
            category: 'conflict',
            severity: 'critical'
        },
        {
            id: 'ukr-005',
            headline: "Ukraine News: Latest AP Coverage",
            source: 'ap',
            url: 'https://apnews.com/hub/ukraine',
            date: '2026-02-12',
            countries: ['UKR'],
            category: 'conflict',
            severity: 'critical'
        },
        
        // GAZA/ISRAEL CONFLICT
        {
            id: 'gaz-001',
            headline: "Israel-Gaza conflict: Live updates and coverage",
            source: 'reuters',
            url: 'https://www.reuters.com/world/middle-east/israel-palestinian-conflict/',
            date: '2026-02-12',
            countries: ['PSE', 'ISR'],
            category: 'conflict',
            severity: 'critical'
        },
        {
            id: 'gaz-002',
            headline: "Gaza: The latest BBC news and reports",
            source: 'bbc',
            url: 'https://www.bbc.com/news/topics/c2vdnvdg6xxt',
            date: '2026-02-12',
            countries: ['PSE', 'ISR'],
            category: 'conflict',
            severity: 'critical'
        },
        {
            id: 'gaz-003',
            headline: "Israel-Hamas war: All the latest updates from Al Jazeera",
            source: 'aljazeera',
            url: 'https://www.aljazeera.com/tag/israel-hamas-war/',
            date: '2026-02-12',
            countries: ['PSE', 'ISR'],
            category: 'conflict',
            severity: 'critical'
        },
        {
            id: 'gaz-004',
            headline: "Israel-Gaza war: Guardian coverage",
            source: 'guardian',
            url: 'https://www.theguardian.com/world/israel-hamas-war',
            date: '2026-02-12',
            countries: ['PSE', 'ISR'],
            category: 'conflict',
            severity: 'critical'
        },
        {
            id: 'gaz-005',
            headline: "Israel-Hamas War Coverage - AP News",
            source: 'ap',
            url: 'https://apnews.com/hub/israel-hamas-war',
            date: '2026-02-12',
            countries: ['PSE', 'ISR'],
            category: 'conflict',
            severity: 'critical'
        },
        
        // SUDAN CIVIL WAR
        {
            id: 'sdn-001',
            headline: "Sudan civil war: Latest updates on the humanitarian crisis",
            source: 'reuters',
            url: 'https://www.reuters.com/world/africa/sudan/',
            date: '2026-02-12',
            countries: ['SDN'],
            category: 'conflict',
            severity: 'critical'
        },
        {
            id: 'sdn-002',
            headline: "Sudan conflict: BBC news and analysis",
            source: 'bbc',
            url: 'https://www.bbc.com/news/topics/cq23pdgvgm8t',
            date: '2026-02-12',
            countries: ['SDN'],
            category: 'humanitarian',
            severity: 'critical'
        },
        {
            id: 'sdn-003',
            headline: "Sudan: War news and reports from Al Jazeera",
            source: 'aljazeera',
            url: 'https://www.aljazeera.com/tag/sudan/',
            date: '2026-02-12',
            countries: ['SDN'],
            category: 'conflict',
            severity: 'critical'
        },
        {
            id: 'sdn-004',
            headline: "Sudan coverage - The Guardian",
            source: 'guardian',
            url: 'https://www.theguardian.com/world/sudan',
            date: '2026-02-11',
            countries: ['SDN'],
            category: 'humanitarian',
            severity: 'critical'
        },
        
        // SYRIA
        {
            id: 'syr-001',
            headline: "Syria news: Latest updates on post-Assad transition",
            source: 'reuters',
            url: 'https://www.reuters.com/world/middle-east/syria/',
            date: '2026-02-12',
            countries: ['SYR'],
            category: 'politics',
            severity: 'high'
        },
        {
            id: 'syr-002',
            headline: "Syria: BBC coverage and analysis",
            source: 'bbc',
            url: 'https://www.bbc.com/news/world-middle-east-14703856',
            date: '2026-02-11',
            countries: ['SYR'],
            category: 'conflict',
            severity: 'high'
        },
        {
            id: 'syr-003',
            headline: "Syria news and coverage - Al Jazeera",
            source: 'aljazeera',
            url: 'https://www.aljazeera.com/where/syria/',
            date: '2026-02-11',
            countries: ['SYR'],
            category: 'politics',
            severity: 'high'
        },
        
        // YEMEN
        {
            id: 'yem-001',
            headline: "Yemen conflict and Houthi attacks: Latest Reuters coverage",
            source: 'reuters',
            url: 'https://www.reuters.com/world/middle-east/yemen/',
            date: '2026-02-12',
            countries: ['YEM'],
            category: 'conflict',
            severity: 'high'
        },
        {
            id: 'yem-002',
            headline: "Yemen: BBC news on the humanitarian crisis",
            source: 'bbc',
            url: 'https://www.bbc.com/news/world-middle-east-14704951',
            date: '2026-02-11',
            countries: ['YEM'],
            category: 'humanitarian',
            severity: 'high'
        },
        {
            id: 'yem-003',
            headline: "Yemen and Red Sea attacks - Al Jazeera coverage",
            source: 'aljazeera',
            url: 'https://www.aljazeera.com/where/yemen/',
            date: '2026-02-11',
            countries: ['YEM'],
            category: 'conflict',
            severity: 'high'
        },
        
        // MYANMAR
        {
            id: 'mmr-001',
            headline: "Myanmar civil war: Resistance gains and junta collapse",
            source: 'reuters',
            url: 'https://www.reuters.com/world/asia-pacific/myanmar/',
            date: '2026-02-12',
            countries: ['MMR'],
            category: 'conflict',
            severity: 'critical'
        },
        {
            id: 'mmr-002',
            headline: "Myanmar: BBC coverage of the military coup aftermath",
            source: 'bbc',
            url: 'https://www.bbc.com/news/world-asia-55902070',
            date: '2026-02-11',
            countries: ['MMR'],
            category: 'conflict',
            severity: 'critical'
        },
        {
            id: 'mmr-003',
            headline: "Myanmar news and analysis - Al Jazeera",
            source: 'aljazeera',
            url: 'https://www.aljazeera.com/where/myanmar/',
            date: '2026-02-11',
            countries: ['MMR'],
            category: 'politics',
            severity: 'critical'
        },
        
        // AFGHANISTAN
        {
            id: 'afg-001',
            headline: "Afghanistan under Taliban: Latest Reuters updates",
            source: 'reuters',
            url: 'https://www.reuters.com/world/asia-pacific/afghanistan/',
            date: '2026-02-11',
            countries: ['AFG'],
            category: 'humanitarian',
            severity: 'high'
        },
        {
            id: 'afg-002',
            headline: "Afghanistan: BBC coverage on Taliban rule",
            source: 'bbc',
            url: 'https://www.bbc.com/news/world-south-asia-12024253',
            date: '2026-02-10',
            countries: ['AFG'],
            category: 'politics',
            severity: 'high'
        },
        {
            id: 'afg-003',
            headline: "Afghanistan news - Al Jazeera reports",
            source: 'aljazeera',
            url: 'https://www.aljazeera.com/where/afghanistan/',
            date: '2026-02-10',
            countries: ['AFG'],
            category: 'humanitarian',
            severity: 'high'
        },
        
        // DR CONGO
        {
            id: 'cod-001',
            headline: "DR Congo conflict: M23 rebels and eastern violence",
            source: 'reuters',
            url: 'https://www.reuters.com/world/africa/congo/',
            date: '2026-02-11',
            countries: ['COD'],
            category: 'conflict',
            severity: 'high'
        },
        {
            id: 'cod-002',
            headline: "Democratic Republic of Congo: BBC news coverage",
            source: 'bbc',
            url: 'https://www.bbc.com/news/topics/cdl8n2ede3gt',
            date: '2026-02-10',
            countries: ['COD'],
            category: 'conflict',
            severity: 'high'
        },
        {
            id: 'cod-003',
            headline: "DRC conflict updates - Al Jazeera",
            source: 'aljazeera',
            url: 'https://www.aljazeera.com/where/democratic-republic-of-congo/',
            date: '2026-02-10',
            countries: ['COD'],
            category: 'humanitarian',
            severity: 'high'
        },
        
        // ETHIOPIA
        {
            id: 'eth-001',
            headline: "Ethiopia: Post-Tigray war and regional conflicts",
            source: 'reuters',
            url: 'https://www.reuters.com/world/africa/ethiopia/',
            date: '2026-02-11',
            countries: ['ETH'],
            category: 'conflict',
            severity: 'high'
        },
        {
            id: 'eth-002',
            headline: "Ethiopia news and Tigray coverage - BBC",
            source: 'bbc',
            url: 'https://www.bbc.com/news/world-africa-13349398',
            date: '2026-02-10',
            countries: ['ETH'],
            category: 'politics',
            severity: 'moderate'
        },
        
        // HAITI
        {
            id: 'hti-001',
            headline: "Haiti gang violence and state collapse: Latest updates",
            source: 'reuters',
            url: 'https://www.reuters.com/world/americas/haiti/',
            date: '2026-02-11',
            countries: ['HTI'],
            category: 'conflict',
            severity: 'critical'
        },
        {
            id: 'hti-002',
            headline: "Haiti: BBC coverage of the gang crisis",
            source: 'bbc',
            url: 'https://www.bbc.com/news/world-latin-america-19548810',
            date: '2026-02-10',
            countries: ['HTI'],
            category: 'humanitarian',
            severity: 'critical'
        },
        {
            id: 'hti-003',
            headline: "Haiti news and gang violence - AP News",
            source: 'ap',
            url: 'https://apnews.com/hub/haiti',
            date: '2026-02-10',
            countries: ['HTI'],
            category: 'conflict',
            severity: 'critical'
        },
        
        // SOMALIA
        {
            id: 'som-001',
            headline: "Somalia: Al-Shabaab conflict and government offensive",
            source: 'reuters',
            url: 'https://www.reuters.com/world/africa/somalia/',
            date: '2026-02-10',
            countries: ['SOM'],
            category: 'conflict',
            severity: 'high'
        },
        {
            id: 'som-002',
            headline: "Somalia news coverage - BBC Africa",
            source: 'bbc',
            url: 'https://www.bbc.com/news/world-africa-14094503',
            date: '2026-02-09',
            countries: ['SOM'],
            category: 'conflict',
            severity: 'high'
        },
        
        // BURKINA FASO
        {
            id: 'bfa-001',
            headline: "Burkina Faso: Jihadist insurgency and military rule",
            source: 'reuters',
            url: 'https://www.reuters.com/world/africa/burkina-faso/',
            date: '2026-02-10',
            countries: ['BFA'],
            category: 'conflict',
            severity: 'high'
        },
        {
            id: 'bfa-002',
            headline: "Burkina Faso coverage - France 24",
            source: 'france24',
            url: 'https://www.france24.com/en/tag/burkina-faso/',
            date: '2026-02-09',
            countries: ['BFA'],
            category: 'conflict',
            severity: 'high'
        },
        
        // MALI
        {
            id: 'mli-001',
            headline: "Mali: Security situation and Wagner Group presence",
            source: 'reuters',
            url: 'https://www.reuters.com/world/africa/mali/',
            date: '2026-02-10',
            countries: ['MLI'],
            category: 'conflict',
            severity: 'high'
        },
        {
            id: 'mli-002',
            headline: "Mali conflict news - France 24",
            source: 'france24',
            url: 'https://www.france24.com/en/tag/mali/',
            date: '2026-02-09',
            countries: ['MLI'],
            category: 'politics',
            severity: 'high'
        },
        
        // LIBYA
        {
            id: 'lby-001',
            headline: "Libya: Divided state and political deadlock",
            source: 'reuters',
            url: 'https://www.reuters.com/world/africa/libya/',
            date: '2026-02-10',
            countries: ['LBY'],
            category: 'politics',
            severity: 'high'
        },
        {
            id: 'lby-002',
            headline: "Libya news and coverage - Al Jazeera",
            source: 'aljazeera',
            url: 'https://www.aljazeera.com/where/libya/',
            date: '2026-02-09',
            countries: ['LBY'],
            category: 'politics',
            severity: 'moderate'
        },
        
        // LEBANON
        {
            id: 'lbn-001',
            headline: "Lebanon: Economic crisis and border tensions",
            source: 'reuters',
            url: 'https://www.reuters.com/world/middle-east/lebanon/',
            date: '2026-02-11',
            countries: ['LBN'],
            category: 'politics',
            severity: 'high'
        },
        {
            id: 'lbn-002',
            headline: "Lebanon news coverage - Al Jazeera",
            source: 'aljazeera',
            url: 'https://www.aljazeera.com/where/lebanon/',
            date: '2026-02-10',
            countries: ['LBN'],
            category: 'conflict',
            severity: 'high'
        },
        
        // VENEZUELA
        {
            id: 'ven-001',
            headline: "Venezuela political crisis: Latest Reuters coverage",
            source: 'reuters',
            url: 'https://www.reuters.com/world/americas/venezuela/',
            date: '2026-02-10',
            countries: ['VEN'],
            category: 'politics',
            severity: 'moderate'
        },
        {
            id: 'ven-002',
            headline: "Venezuela news and migration crisis - AP News",
            source: 'ap',
            url: 'https://apnews.com/hub/venezuela',
            date: '2026-02-09',
            countries: ['VEN'],
            category: 'humanitarian',
            severity: 'moderate'
        },
        
        // TAIWAN/CHINA TENSIONS
        {
            id: 'twn-001',
            headline: "Taiwan-China tensions: Latest developments",
            source: 'reuters',
            url: 'https://www.reuters.com/world/asia-pacific/taiwan/',
            date: '2026-02-11',
            countries: ['TWN', 'CHN'],
            category: 'politics',
            severity: 'moderate'
        },
        {
            id: 'twn-002',
            headline: "Taiwan news and cross-strait relations - BBC",
            source: 'bbc',
            url: 'https://www.bbc.com/news/world-asia-16164639',
            date: '2026-02-10',
            countries: ['TWN', 'CHN'],
            category: 'politics',
            severity: 'moderate'
        },
        
        // NORTH KOREA
        {
            id: 'prk-001',
            headline: "North Korea: Missile tests and nuclear program",
            source: 'reuters',
            url: 'https://www.reuters.com/world/asia-pacific/north-korea/',
            date: '2026-02-10',
            countries: ['PRK', 'KOR'],
            category: 'politics',
            severity: 'high'
        },
        {
            id: 'prk-002',
            headline: "North Korea news coverage - BBC",
            source: 'bbc',
            url: 'https://www.bbc.com/news/world-asia-17613181',
            date: '2026-02-09',
            countries: ['PRK'],
            category: 'politics',
            severity: 'high'
        },
        
        // IRAN
        {
            id: 'irn-001',
            headline: "Iran: Nuclear talks and regional tensions",
            source: 'reuters',
            url: 'https://www.reuters.com/world/middle-east/iran/',
            date: '2026-02-11',
            countries: ['IRN'],
            category: 'politics',
            severity: 'high'
        },
        {
            id: 'irn-002',
            headline: "Iran news and analysis - Al Jazeera",
            source: 'aljazeera',
            url: 'https://www.aljazeera.com/where/iran/',
            date: '2026-02-10',
            countries: ['IRN'],
            category: 'politics',
            severity: 'moderate'
        },
        
        // MEXICO
        {
            id: 'mex-001',
            headline: "Mexico cartel violence: Latest security updates",
            source: 'reuters',
            url: 'https://www.reuters.com/world/americas/mexico/',
            date: '2026-02-10',
            countries: ['MEX'],
            category: 'conflict',
            severity: 'moderate'
        },
        {
            id: 'mex-002',
            headline: "Mexico news coverage - AP News",
            source: 'ap',
            url: 'https://apnews.com/hub/mexico',
            date: '2026-02-09',
            countries: ['MEX'],
            category: 'politics',
            severity: 'moderate'
        },
        
        // PAKISTAN
        {
            id: 'pak-001',
            headline: "Pakistan: Political instability and terrorism threat",
            source: 'reuters',
            url: 'https://www.reuters.com/world/asia-pacific/pakistan/',
            date: '2026-02-10',
            countries: ['PAK'],
            category: 'politics',
            severity: 'moderate'
        },
        {
            id: 'pak-002',
            headline: "Pakistan news coverage - Al Jazeera",
            source: 'aljazeera',
            url: 'https://www.aljazeera.com/where/pakistan/',
            date: '2026-02-09',
            countries: ['PAK'],
            category: 'conflict',
            severity: 'moderate'
        },
        
        // NIGERIA
        {
            id: 'nga-001',
            headline: "Nigeria: Boko Haram and bandits in the northwest",
            source: 'reuters',
            url: 'https://www.reuters.com/world/africa/nigeria/',
            date: '2026-02-10',
            countries: ['NGA'],
            category: 'conflict',
            severity: 'moderate'
        },
        {
            id: 'nga-002',
            headline: "Nigeria news coverage - BBC Africa",
            source: 'bbc',
            url: 'https://www.bbc.com/news/world-africa-13949550',
            date: '2026-02-09',
            countries: ['NGA'],
            category: 'politics',
            severity: 'moderate'
        },
        
        // RUSSIA
        {
            id: 'rus-001',
            headline: "Russia: Domestic politics and international isolation",
            source: 'reuters',
            url: 'https://www.reuters.com/world/russia/',
            date: '2026-02-11',
            countries: ['RUS'],
            category: 'politics',
            severity: 'moderate'
        },
        {
            id: 'rus-002',
            headline: "Russia news and analysis - BBC",
            source: 'bbc',
            url: 'https://www.bbc.com/news/world-europe-17839672',
            date: '2026-02-10',
            countries: ['RUS'],
            category: 'politics',
            severity: 'moderate'
        },
        
        // SOUTH SUDAN
        {
            id: 'ssd-001',
            headline: "South Sudan: Ethnic violence and humanitarian crisis",
            source: 'reuters',
            url: 'https://www.reuters.com/world/africa/south-sudan/',
            date: '2026-02-09',
            countries: ['SSD'],
            category: 'conflict',
            severity: 'high'
        },
        
        // CENTRAL AFRICAN REPUBLIC
        {
            id: 'caf-001',
            headline: "Central African Republic: Armed groups and Wagner presence",
            source: 'france24',
            url: 'https://www.france24.com/en/tag/central-african-republic/',
            date: '2026-02-09',
            countries: ['CAF'],
            category: 'conflict',
            severity: 'high'
        },
        
        // ECUADOR
        {
            id: 'ecu-001',
            headline: "Ecuador: Gang violence and state of emergency",
            source: 'reuters',
            url: 'https://www.reuters.com/world/americas/ecuador/',
            date: '2026-02-10',
            countries: ['ECU'],
            category: 'conflict',
            severity: 'high'
        },
        {
            id: 'ecu-002',
            headline: "Ecuador gang crisis coverage - AP News",
            source: 'ap',
            url: 'https://apnews.com/hub/ecuador',
            date: '2026-02-09',
            countries: ['ECU'],
            category: 'conflict',
            severity: 'high'
        },
        
        // GLOBAL / HUMANITARIAN
        {
            id: 'global-001',
            headline: "Global humanitarian crises: UN emergency appeals",
            source: 'reuters',
            url: 'https://www.reuters.com/world/',
            date: '2026-02-11',
            countries: [],
            category: 'humanitarian',
            severity: 'high'
        },
        {
            id: 'global-002',
            headline: "World News: International coverage from BBC",
            source: 'bbc',
            url: 'https://www.bbc.com/news/world',
            date: '2026-02-12',
            countries: [],
            category: 'politics',
            severity: 'moderate'
        },
        {
            id: 'global-003',
            headline: "Global conflicts and humanitarian issues - The Guardian",
            source: 'guardian',
            url: 'https://www.theguardian.com/global-development',
            date: '2026-02-11',
            countries: [],
            category: 'humanitarian',
            severity: 'moderate'
        }
    ],
    
    // Conflict/crisis related keywords for sentiment analysis
    negativeKeywords: [
        'war', 'conflict', 'attack', 'explosion', 'bomb', 'missile', 'killed',
        'death', 'died', 'massacre', 'genocide', 'violence', 'violent', 'terror',
        'terrorist', 'crisis', 'emergency', 'disaster', 'earthquake', 'flood',
        'famine', 'drought', 'refugee', 'displaced', 'wounded', 'casualties',
        'shooting', 'gunfire', 'hostage', 'kidnap', 'coup', 'overthrow',
        'protest', 'riot', 'unrest', 'tension', 'sanctions', 'nuclear',
        'invasion', 'occupation', 'airstrike', 'shelling', 'siege', 'blockade',
        'humanitarian', 'suffering', 'starvation', 'epidemic', 'pandemic',
        'collapse', 'chaos', 'instability', 'authoritarian', 'repression',
        'torture', 'prison', 'detention', 'persecution', 'ethnic cleansing'
    ],
    
    positiveKeywords: [
        'peace', 'ceasefire', 'agreement', 'treaty', 'negotiation', 'talks',
        'aid', 'relief', 'recovery', 'rebuild', 'election', 'democratic',
        'stability', 'growth', 'development', 'cooperation', 'alliance',
        'humanitarian aid', 'rescue', 'saved', 'resolved', 'progress',
        'reform', 'improvement', 'success', 'victory', 'liberation'
    ],
    
    // Country name to ISO code mapping
    countryNameToCode: {
        'ukraine': 'UKR', 'ukrainian': 'UKR', 'kyiv': 'UKR', 'kiev': 'UKR',
        'russia': 'RUS', 'russian': 'RUS', 'moscow': 'RUS', 'kremlin': 'RUS',
        'china': 'CHN', 'chinese': 'CHN', 'beijing': 'CHN',
        'united states': 'USA', 'u.s.': 'USA', 'america': 'USA', 'washington': 'USA',
        'israel': 'ISR', 'israeli': 'ISR', 'jerusalem': 'ISR', 'tel aviv': 'ISR',
        'palestine': 'PSE', 'palestinian': 'PSE', 'gaza': 'PSE', 'west bank': 'PSE', 'hamas': 'PSE',
        'iran': 'IRN', 'iranian': 'IRN', 'tehran': 'IRN',
        'syria': 'SYR', 'syrian': 'SYR', 'damascus': 'SYR',
        'iraq': 'IRQ', 'iraqi': 'IRQ', 'baghdad': 'IRQ',
        'yemen': 'YEM', 'yemeni': 'YEM', 'houthi': 'YEM',
        'sudan': 'SDN', 'sudanese': 'SDN', 'khartoum': 'SDN',
        'ethiopia': 'ETH', 'ethiopian': 'ETH', 'addis ababa': 'ETH',
        'afghanistan': 'AFG', 'afghan': 'AFG', 'kabul': 'AFG', 'taliban': 'AFG',
        'pakistan': 'PAK', 'pakistani': 'PAK', 'islamabad': 'PAK',
        'india': 'IND', 'indian': 'IND', 'delhi': 'IND', 'mumbai': 'IND',
        'myanmar': 'MMR', 'burma': 'MMR', 'burmese': 'MMR',
        'north korea': 'PRK', 'pyongyang': 'PRK', 'dprk': 'PRK',
        'south korea': 'KOR', 'korean': 'KOR', 'seoul': 'KOR',
        'japan': 'JPN', 'japanese': 'JPN', 'tokyo': 'JPN',
        'germany': 'DEU', 'german': 'DEU', 'berlin': 'DEU',
        'france': 'FRA', 'french': 'FRA', 'paris': 'FRA',
        'britain': 'GBR', 'british': 'GBR', 'uk': 'GBR', 'london': 'GBR', 'england': 'GBR',
        'turkey': 'TUR', 'turkish': 'TUR', 'ankara': 'TUR', 'istanbul': 'TUR',
        'egypt': 'EGY', 'egyptian': 'EGY', 'cairo': 'EGY',
        'saudi arabia': 'SAU', 'saudi': 'SAU', 'riyadh': 'SAU',
        'brazil': 'BRA', 'brazilian': 'BRA', 'brasilia': 'BRA',
        'mexico': 'MEX', 'mexican': 'MEX',
        'venezuela': 'VEN', 'venezuelan': 'VEN', 'caracas': 'VEN',
        'colombia': 'COL', 'colombian': 'COL', 'bogota': 'COL',
        'nigeria': 'NGA', 'nigerian': 'NGA', 'lagos': 'NGA',
        'south africa': 'ZAF', 'johannesburg': 'ZAF',
        'kenya': 'KEN', 'kenyan': 'KEN', 'nairobi': 'KEN',
        'somalia': 'SOM', 'somali': 'SOM', 'mogadishu': 'SOM',
        'congo': 'COD', 'congolese': 'COD', 'kinshasa': 'COD',
        'haiti': 'HTI', 'haitian': 'HTI',
        'lebanon': 'LBN', 'lebanese': 'LBN', 'beirut': 'LBN', 'hezbollah': 'LBN',
        'libya': 'LBY', 'libyan': 'LBY', 'tripoli': 'LBY',
        'mali': 'MLI', 'malian': 'MLI',
        'burkina faso': 'BFA', 'burkinabe': 'BFA',
        'niger': 'NER', 'nigerien': 'NER',
        'chad': 'TCD', 'chadian': 'TCD',
        'taiwan': 'TWN', 'taiwanese': 'TWN', 'taipei': 'TWN',
        'ecuador': 'ECU', 'ecuadorian': 'ECU', 'quito': 'ECU'
    },
    
    // Cache for news items
    cache: {
        news: [],
        lastFetch: null,
        countryNews: {}
    },
    
    // Get time ago string
    getTimeAgo(dateStr) {
        const date = new Date(dateStr);
        const now = new Date();
        const diff = Math.floor((now - date) / 1000); // seconds
        
        if (diff < 60) return 'Just now';
        if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
        if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
        return `${Math.floor(diff / 86400)}d ago`;
    },
    
    // Analyze sentiment of text
    analyzeSentiment(text) {
        const lowerText = text.toLowerCase();
        let negativeScore = 0;
        let positiveScore = 0;
        
        this.negativeKeywords.forEach(keyword => {
            if (lowerText.includes(keyword)) negativeScore++;
        });
        
        this.positiveKeywords.forEach(keyword => {
            if (lowerText.includes(keyword)) positiveScore++;
        });
        
        const totalScore = negativeScore + positiveScore;
        if (totalScore === 0) return 'neutral';
        
        const sentimentRatio = negativeScore / totalScore;
        if (sentimentRatio > 0.6) return 'negative';
        if (sentimentRatio < 0.4) return 'positive';
        return 'neutral';
    },
    
    // Detect countries mentioned in text
    detectCountries(text) {
        const lowerText = text.toLowerCase();
        const detectedCountries = new Set();
        
        Object.entries(this.countryNameToCode).forEach(([name, code]) => {
            if (lowerText.includes(name)) {
                detectedCountries.add(code);
            }
        });
        
        return Array.from(detectedCountries);
    },
    
    // Initialize news service
    async init() {
        console.log('[NewsService] Initializing with real news URLs...');
        await this.fetchNews();
        
        // Auto-refresh every 10 minutes
        setInterval(() => this.fetchNews(), 10 * 60 * 1000);
    },
    
    // Fetch news (load from pre-defined data)
    async fetchNews() {
        console.log('[NewsService] Loading news...');
        
        // Transform news data with computed fields
        this.cache.news = this.newsData.map(item => ({
            ...item,
            title: item.headline,
            timestamp: new Date(item.date),
            timeAgo: this.getTimeAgo(item.date)
        })).sort((a, b) => b.timestamp - a.timestamp);
        
        this.cache.lastFetch = new Date();
        
        // Update country-specific cache
        this.updateCountryNews();
        
        // Dispatch event for UI update
        window.dispatchEvent(new CustomEvent('newsUpdated', { detail: this.cache.news }));
        
        return this.cache.news;
    },
    
    // Update country news cache
    updateCountryNews() {
        this.cache.countryNews = {};
        
        this.cache.news.forEach(item => {
            if (item.countries && item.countries.length > 0) {
                item.countries.forEach(code => {
                    if (!this.cache.countryNews[code]) {
                        this.cache.countryNews[code] = [];
                    }
                    this.cache.countryNews[code].push(item);
                });
            }
        });
    },
    
    // Get news for specific country
    getCountryNews(countryCode, limit = 10) {
        const news = this.cache.countryNews[countryCode] || [];
        return news.slice(0, limit);
    },
    
    // Get trending news (most recent critical/high severity)
    getTrendingNews(limit = 15) {
        return this.cache.news
            .filter(item => item.severity === 'critical' || item.severity === 'high')
            .slice(0, limit);
    },
    
    // Get all news
    getAllNews(limit = 50) {
        return this.cache.news.slice(0, limit);
    },
    
    // Get news by source
    getNewsBySource(source, limit = 20) {
        return this.cache.news
            .filter(item => item.source === source)
            .slice(0, limit);
    },
    
    // Get source config
    getSourceConfig(sourceId) {
        return this.sources[sourceId] || { name: sourceId, icon: '?', color: '#666', reliability: 3 };
    },
    
    // Open news article in new tab
    openArticle(url) {
        window.open(url, '_blank', 'noopener,noreferrer');
    },
    
    // Get reliability indicator HTML
    getReliabilityIndicator(sourceId) {
        const source = this.sources[sourceId];
        if (!source) return '';
        
        const stars = '★'.repeat(source.reliability) + '☆'.repeat(5 - source.reliability);
        return `<span class="reliability-indicator" title="${source.reliabilityLabel} reliability - ${source.type}">${stars}</span>`;
    }
};

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = NewsService;
}
