/**
 * GeoWatch - Interactive Map Module
 * Handles Leaflet map rendering, GeoJSON layers, and interactions
 */

const MapController = {
    map: null,
    geoJsonLayer: null,
    markersLayer: null,
    heatmapEnabled: true,
    markersEnabled: false,
    selectedCountry: null,
    
    // GeoJSON data URL
    GEOJSON_URL: 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_admin_0_countries.geojson',
    
    // Country code mapping (GeoJSON uses different codes)
    geoJsonToISO3: {},
    iso3ToGeoJson: {},
    
    // Initialize the map
    async init() {
        console.log('[MapController] Initializing map...');
        
        // Create map instance
        this.map = L.map('map', {
            center: [20, 0],
            zoom: 2.5,
            minZoom: 2,
            maxZoom: 8,
            zoomControl: false,
            attributionControl: true,
            worldCopyJump: true,
            maxBounds: [[-90, -180], [90, 180]]
        });
        
        // Add dark tile layer
        L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_nolabels/{z}/{x}/{y}{r}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/">CARTO</a>',
            subdomains: 'abcd',
            maxZoom: 19
        }).addTo(this.map);
        
        // Add labels layer on top
        L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_only_labels/{z}/{x}/{y}{r}.png', {
            subdomains: 'abcd',
            maxZoom: 19,
            pane: 'shadowPane'
        }).addTo(this.map);
        
        // Initialize markers layer first
        this.markersLayer = L.layerGroup().addTo(this.map);
        
        // Load GeoJSON data (non-blocking)
        this.loadGeoJSON().catch(err => {
            console.warn('[MapController] GeoJSON load failed, using fallback:', err);
        });
        
        // Always add conflict zone markers as backup
        this.addConflictMarkers();
        
        // Setup event listeners
        this.setupEventListeners();
        
        // Force map resize after a short delay
        setTimeout(() => {
            this.map.invalidateSize();
        }, 500);
        
        console.log('[MapController] Map initialized');
    },
    
    // Add circle markers for major conflict zones (always visible)
    addConflictMarkers() {
        const conflictZones = [
            // Critical (stability 0-20)
            { name: 'Ukraine', coords: [49.0, 31.0], stability: 8, code: 'UKR' },
            { name: 'Gaza/Palestine', coords: [31.5, 34.5], stability: 4, code: 'PSE' },
            { name: 'Sudan', coords: [15.5, 32.5], stability: 5, code: 'SDN' },
            { name: 'Syria', coords: [35.0, 38.0], stability: 12, code: 'SYR' },
            { name: 'Yemen', coords: [15.5, 48.0], stability: 10, code: 'YEM' },
            { name: 'Myanmar', coords: [21.9, 96.0], stability: 12, code: 'MMR' },
            { name: 'Afghanistan', coords: [33.9, 67.7], stability: 15, code: 'AFG' },
            { name: 'Somalia', coords: [5.2, 46.2], stability: 14, code: 'SOM' },
            { name: 'Haiti', coords: [19.0, -72.3], stability: 8, code: 'HTI' },
            { name: 'South Sudan', coords: [7.9, 29.9], stability: 19, code: 'SSD' },
            // High Risk (stability 21-40)
            { name: 'DR Congo', coords: [-4.0, 21.8], stability: 20, code: 'COD' },
            { name: 'Ethiopia', coords: [9.1, 40.5], stability: 25, code: 'ETH' },
            { name: 'Libya', coords: [26.3, 17.2], stability: 25, code: 'LBY' },
            { name: 'Burkina Faso', coords: [12.2, -1.6], stability: 20, code: 'BFA' },
            { name: 'Mali', coords: [17.6, -4.0], stability: 22, code: 'MLI' },
            { name: 'Central African Rep.', coords: [6.6, 20.9], stability: 21, code: 'CAF' },
            { name: 'Lebanon', coords: [33.9, 35.9], stability: 28, code: 'LBN' },
            { name: 'Nigeria (Northeast)', coords: [11.5, 13.0], stability: 32, code: 'NGA' },
            { name: 'Pakistan', coords: [30.4, 69.3], stability: 34, code: 'PAK' },
            { name: 'Ecuador', coords: [-1.8, -78.2], stability: 38, code: 'ECU' },
            { name: 'Israel', coords: [31.0, 34.9], stability: 35, code: 'ISR' },
            { name: 'Mozambique (Cabo Delgado)', coords: [-12.5, 40.0], stability: 32, code: 'MOZ' },
            { name: 'Cameroon (Anglophone)', coords: [5.5, 10.0], stability: 35, code: 'CMR' }
        ];
        
        conflictZones.forEach(zone => {
            const color = GeoData.getStabilityColor(zone.stability);
            const radius = zone.stability <= 15 ? 14 : (zone.stability <= 25 ? 12 : 10);
            const marker = L.circleMarker(zone.coords, {
                radius: radius,
                fillColor: color,
                color: '#fff',
                weight: 2,
                opacity: 1,
                fillOpacity: 0.8
            }).addTo(this.map);
            
            const tooltipContent = `<strong>${zone.name}</strong><br>
                <span style="color: ${color}">${GeoData.getStabilityLabel(zone.stability)} (${zone.stability})</span>`;
            
            marker.bindTooltip(tooltipContent, {
                permanent: false,
                direction: 'top',
                className: 'conflict-tooltip'
            });
            
            // Add click handler to open country modal
            if (zone.code) {
                marker.on('click', () => {
                    const data = GeoData.countryData[zone.code];
                    window.dispatchEvent(new CustomEvent('countrySelected', {
                        detail: {
                            code: zone.code,
                            name: data?.name || zone.name,
                            data: data
                        }
                    }));
                });
            }
        });
    },
    
    // Load GeoJSON country boundaries
    async loadGeoJSON() {
        // Try multiple GeoJSON sources
        const sources = [
            'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_admin_0_countries.geojson',
            'https://raw.githubusercontent.com/datasets/geo-countries/master/data/countries.geojson',
            'https://raw.githubusercontent.com/johan/world.geo.json/master/countries.geo.json'
        ];
        
        for (const url of sources) {
            try {
                console.log('[MapController] Trying GeoJSON source:', url);
                const response = await fetch(url);
                if (!response.ok) continue;
                
                const data = await response.json();
                
                // Create the GeoJSON layer with styling
                this.geoJsonLayer = L.geoJSON(data, {
                    style: (feature) => this.getCountryStyle(feature),
                    onEachFeature: (feature, layer) => this.onEachFeature(feature, layer)
                }).addTo(this.map);
                
                console.log('[MapController] GeoJSON loaded from:', url);
                return; // Success!
            } catch (error) {
                console.warn('[MapController] Failed to load from:', url, error);
            }
        }
        
        // All sources failed - use marker fallback
        console.error('[MapController] All GeoJSON sources failed, using markers');
        this.createFallbackBoundaries();
    },
    
    // Get style for a country based on stability
    getCountryStyle(feature) {
        const countryCode = this.getCountryCode(feature);
        const countryData = GeoData.countryData[countryCode];
        
        let fillColor = '#1a2234'; // Default dark blue for unknown countries
        let fillOpacity = 0.6;
        
        if (countryData && this.heatmapEnabled) {
            fillColor = GeoData.getStabilityColor(countryData.stability);
            fillOpacity = 0.7;
        }
        
        return {
            fillColor: fillColor,
            fillOpacity: fillOpacity,
            color: '#00f0ff',
            weight: 0.5,
            opacity: 0.3
        };
    },
    
    // Get country ISO3 code from GeoJSON feature
    getCountryCode(feature) {
        // Try different property names used in GeoJSON
        const props = feature.properties;
        
        // Direct ISO3 code
        if (props.ISO_A3 && props.ISO_A3 !== '-99') return props.ISO_A3;
        if (props.iso_a3 && props.iso_a3 !== '-99') return props.iso_a3;
        if (props.ADM0_A3) return props.ADM0_A3;
        
        // Try to map from name
        const name = (props.ADMIN || props.name || props.NAME || '').toLowerCase();
        
        const nameMapping = {
            'united states of america': 'USA',
            'united states': 'USA',
            'russia': 'RUS',
            'china': 'CHN',
            "people's republic of china": 'CHN',
            'united kingdom': 'GBR',
            'france': 'FRA',
            'germany': 'DEU',
            'iran': 'IRN',
            'democratic republic of the congo': 'COD',
            'dem. rep. congo': 'COD',
            'republic of the congo': 'COG',
            'south sudan': 'SSD',
            'north korea': 'PRK',
            'south korea': 'KOR',
            'myanmar': 'MMR',
            'burma': 'MMR',
            'syria': 'SYR',
            'syrian arab republic': 'SYR',
            'venezuela': 'VEN',
            'taiwan': 'TWN',
            'palestine': 'PSE',
            'west bank': 'PSE',
            'gaza': 'PSE'
        };
        
        return nameMapping[name] || props.ISO_A3 || null;
    },
    
    // Bind events to each country feature
    onEachFeature(feature, layer) {
        const countryCode = this.getCountryCode(feature);
        const countryData = GeoData.countryData[countryCode];
        const countryName = feature.properties.ADMIN || feature.properties.name || feature.properties.NAME || 'Unknown';
        
        // Store reference
        layer.countryCode = countryCode;
        layer.countryName = countryName;
        
        // Hover events
        layer.on({
            mouseover: (e) => this.highlightCountry(e),
            mouseout: (e) => this.resetHighlight(e),
            click: (e) => this.onCountryClick(e)
        });
        
        // Tooltip
        let tooltipContent = `<strong>${countryName}</strong>`;
        if (countryData) {
            const stability = countryData.stability;
            const label = GeoData.getStabilityLabel(stability);
            tooltipContent += `<br>Stability: <span style="color: ${GeoData.getStabilityColor(stability)}">${label} (${stability})</span>`;
        }
        
        layer.bindTooltip(tooltipContent, {
            permanent: false,
            direction: 'auto',
            className: 'geo-tooltip'
        });
    },
    
    // Highlight country on hover - Smooth premium effect
    highlightCountry(e) {
        const layer = e.target;
        const countryCode = layer.countryCode;
        const countryData = GeoData.countryData[countryCode];
        
        // Get the current fill color
        let glowColor = '#22d3ee'; // Default cyan
        if (countryData) {
            glowColor = GeoData.getStabilityColor(countryData.stability);
        }
        
        layer.setStyle({
            weight: 2.5,
            color: glowColor,
            opacity: 1,
            fillOpacity: 0.88
        });
        
        if (!L.Browser.ie && !L.Browser.opera && !L.Browser.edge) {
            layer.bringToFront();
        }
    },
    
    // Reset highlight on mouseout - Smooth transition
    resetHighlight(e) {
        if (this.selectedCountry !== e.target.countryCode) {
            // Use smooth reset with original style
            const layer = e.target;
            const countryCode = layer.countryCode;
            const countryData = GeoData.countryData[countryCode];
            
            let fillColor = '#1a2234';
            let fillOpacity = 0.6;
            
            if (countryData && this.heatmapEnabled) {
                fillColor = GeoData.getStabilityColor(countryData.stability);
                fillOpacity = 0.7;
            }
            
            layer.setStyle({
                fillColor: fillColor,
                fillOpacity: fillOpacity,
                color: '#22d3ee',
                weight: 0.5,
                opacity: 0.3
            });
        }
    },
    
    // Handle country click
    onCountryClick(e) {
        const layer = e.target;
        const countryCode = layer.countryCode;
        const countryName = layer.countryName;
        
        console.log('[MapController] Country clicked:', countryCode, countryName);
        
        // Zoom to country
        this.map.fitBounds(layer.getBounds(), { padding: [50, 50] });
        
        // Update selected country
        this.selectedCountry = countryCode;
        
        // Dispatch event for modal
        window.dispatchEvent(new CustomEvent('countrySelected', {
            detail: {
                code: countryCode,
                name: countryName,
                data: GeoData.countryData[countryCode]
            }
        }));
    },
    
    // Focus on a specific country
    focusCountry(countryCode) {
        if (!this.geoJsonLayer) return;
        
        this.geoJsonLayer.eachLayer((layer) => {
            if (layer.countryCode === countryCode) {
                this.map.fitBounds(layer.getBounds(), { padding: [50, 50] });
                this.selectedCountry = countryCode;
                
                // Trigger click event for modal
                window.dispatchEvent(new CustomEvent('countrySelected', {
                    detail: {
                        code: countryCode,
                        name: layer.countryName,
                        data: GeoData.countryData[countryCode]
                    }
                }));
            }
        });
    },
    
    // Toggle heatmap coloring
    toggleHeatmap(enabled) {
        this.heatmapEnabled = enabled;
        if (this.geoJsonLayer) {
            this.geoJsonLayer.setStyle((feature) => this.getCountryStyle(feature));
        }
    },
    
    // Toggle event markers
    toggleMarkers(enabled) {
        this.markersEnabled = enabled;
        if (enabled) {
            this.showEventMarkers();
        } else {
            this.markersLayer.clearLayers();
        }
    },
    
    // Show event markers on map
    showEventMarkers() {
        this.markersLayer.clearLayers();
        
        // Add markers for critical countries
        const criticalCountries = GeoData.watchlist;
        
        // Coordinates for major cities (simplified)
        const coordinates = {
            'UKR': [48.3794, 31.1656],
            'SDN': [15.5007, 32.5599],
            'PSE': [31.9522, 35.2332],
            'SYR': [34.8021, 38.9968],
            'YEM': [15.5527, 48.5164],
            'AFG': [33.9391, 67.7100],
            'MMR': [21.9162, 95.9560],
            'SOM': [5.1521, 46.1996],
            'HTI': [18.9712, -72.2852],
            'COD': [-4.0383, 21.7587],
            'ETH': [9.1450, 40.4897],
            'MLI': [17.5707, -3.9962]
        };
        
        criticalCountries.forEach(code => {
            const coords = coordinates[code];
            const data = GeoData.countryData[code];
            
            if (coords && data) {
                const icon = L.divIcon({
                    className: 'event-marker',
                    html: `<div class="marker-pulse"></div><i class="fas fa-exclamation-triangle"></i>`,
                    iconSize: [30, 30],
                    iconAnchor: [15, 15]
                });
                
                const marker = L.marker(coords, { icon: icon })
                    .bindPopup(`
                        <strong>${data.name}</strong><br>
                        Status: <span style="color: ${GeoData.getStabilityColor(data.stability)}">${GeoData.getStabilityLabel(data.stability)}</span><br>
                        Active Conflicts: ${data.conflicts}<br>
                        Displaced: ${GeoData.formatNumber(data.refugees)}
                    `);
                
                marker.on('click', () => {
                    window.dispatchEvent(new CustomEvent('countrySelected', {
                        detail: { code, name: data.name, data }
                    }));
                });
                
                this.markersLayer.addLayer(marker);
            }
        });
    },
    
    // Setup control event listeners
    setupEventListeners() {
        // Zoom controls
        document.getElementById('zoom-in')?.addEventListener('click', () => {
            this.map.zoomIn();
        });
        
        document.getElementById('zoom-out')?.addEventListener('click', () => {
            this.map.zoomOut();
        });
        
        document.getElementById('reset-view')?.addEventListener('click', () => {
            this.map.setView([20, 0], 2.5);
            this.selectedCountry = null;
        });
        
        // Toggle controls
        document.getElementById('toggle-heatmap')?.addEventListener('click', (e) => {
            e.target.closest('.map-btn').classList.toggle('active');
            this.toggleHeatmap(!this.heatmapEnabled);
        });
        
        document.getElementById('toggle-markers')?.addEventListener('click', (e) => {
            e.target.closest('.map-btn').classList.toggle('active');
            this.toggleMarkers(!this.markersEnabled);
        });
    },
    
    // Create fallback boundaries if GeoJSON fails
    createFallbackBoundaries() {
        console.log('[MapController] Creating fallback markers for all countries...');
        
        // Use circle markers for all countries with data
        Object.entries(GeoData.countryData).forEach(([code, data]) => {
            if (!data.coords) return;
            
            const stability = data.stability || 50;
            const color = GeoData.getStabilityColor(stability);
            const radius = Math.max(15, 30 - (stability / 5)); // Larger for less stable
            
            const marker = L.circleMarker(data.coords, {
                radius: radius,
                fillColor: color,
                color: '#00f0ff',
                weight: 1,
                opacity: 0.8,
                fillOpacity: 0.6
            }).addTo(this.map);
            
            marker.countryCode = code;
            marker.countryName = data.name;
            
            // Add popup
            marker.bindTooltip(data.name, {
                permanent: false,
                direction: 'top',
                className: 'country-tooltip'
            });
            
            marker.on('click', () => {
                window.dispatchEvent(new CustomEvent('countrySelected', {
                    detail: {
                        code,
                        name: data.name,
                        data: data
                    }
                }));
            });
        });
    },
    
    // Search for country
    searchCountry(query) {
        const lowerQuery = query.toLowerCase();
        const results = [];
        
        Object.entries(GeoData.countryData).forEach(([code, data]) => {
            if (data.name.toLowerCase().includes(lowerQuery) ||
                code.toLowerCase().includes(lowerQuery)) {
                results.push({ code, ...data });
            }
        });
        
        return results.slice(0, 10);
    }
};

// Add custom marker styles - Ultra Premium Design v2.0
const markerStyles = document.createElement('style');
markerStyles.textContent = `
    /* Event Markers - Premium Pulsing */
    .event-marker {
        display: flex;
        align-items: center;
        justify-content: center;
        color: #f43f5e;
        font-size: 14px;
        filter: drop-shadow(0 0 16px rgba(244, 63, 94, 0.7));
        transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
    }
    
    .event-marker:hover {
        transform: scale(1.25);
        filter: drop-shadow(0 0 24px rgba(244, 63, 94, 0.9));
    }
    
    .marker-pulse {
        position: absolute;
        width: 32px;
        height: 32px;
        border-radius: 50%;
        background: rgba(244, 63, 94, 0.2);
        animation: marker-pulse 2.2s ease-out infinite;
    }
    
    @keyframes marker-pulse {
        0% { transform: scale(0.4); opacity: 1; }
        100% { transform: scale(3); opacity: 0; }
    }
    
    /* Tooltips - Premium Glass Morphism */
    .geo-tooltip,
    .conflict-tooltip {
        background: rgba(12, 15, 20, 0.92) !important;
        backdrop-filter: blur(20px) saturate(180%) !important;
        -webkit-backdrop-filter: blur(20px) saturate(180%) !important;
        border: 1px solid rgba(34, 211, 238, 0.25) !important;
        border-radius: 12px !important;
        color: #f1f5f9 !important;
        font-family: 'Rajdhani', sans-serif !important;
        padding: 12px 16px !important;
        box-shadow: 
            0 12px 40px rgba(0, 0, 0, 0.45),
            0 0 40px rgba(34, 211, 238, 0.12),
            inset 0 1px 0 rgba(255, 255, 255, 0.04) !important;
        font-size: 14px !important;
        line-height: 1.5 !important;
        letter-spacing: 0.02em !important;
    }
    
    .leaflet-tooltip-top:before {
        border-top-color: rgba(12, 15, 20, 0.92) !important;
    }
    .leaflet-tooltip-bottom:before {
        border-bottom-color: rgba(12, 15, 20, 0.92) !important;
    }
    .leaflet-tooltip-left:before {
        border-left-color: rgba(12, 15, 20, 0.92) !important;
    }
    .leaflet-tooltip-right:before {
        border-right-color: rgba(12, 15, 20, 0.92) !important;
    }
    
    /* Circle marker hover effect - Smooth transitions */
    .leaflet-interactive {
        transition: 
            opacity 0.3s cubic-bezier(0.16, 1, 0.3, 1), 
            stroke-width 0.3s cubic-bezier(0.16, 1, 0.3, 1),
            fill-opacity 0.3s cubic-bezier(0.16, 1, 0.3, 1) !important;
        cursor: pointer !important;
    }
    
    .leaflet-interactive:hover {
        opacity: 1 !important;
        stroke-width: 3 !important;
        fill-opacity: 0.9 !important;
    }
    
    /* Path (country borders) hover */
    path.leaflet-interactive:hover {
        filter: brightness(1.15) drop-shadow(0 0 8px rgba(34, 211, 238, 0.4));
    }
    
    /* Custom zoom controls - Premium Glass */
    .leaflet-control-zoom {
        border: none !important;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4) !important;
        border-radius: 12px !important;
        overflow: hidden;
    }
    
    .leaflet-control-zoom a {
        background: rgba(12, 15, 20, 0.9) !important;
        backdrop-filter: blur(12px) !important;
        -webkit-backdrop-filter: blur(12px) !important;
        color: #94a3b8 !important;
        border: none !important;
        border-bottom: 1px solid rgba(255, 255, 255, 0.06) !important;
        width: 40px !important;
        height: 40px !important;
        line-height: 40px !important;
        font-size: 18px !important;
        font-weight: 600 !important;
        transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1) !important;
    }
    
    .leaflet-control-zoom a:hover {
        background: rgba(34, 211, 238, 0.15) !important;
        color: #22d3ee !important;
    }
    
    .leaflet-control-zoom a:active {
        transform: scale(0.95);
    }
    
    .leaflet-control-zoom-in {
        border-radius: 12px 12px 0 0 !important;
    }
    
    .leaflet-control-zoom-out {
        border-radius: 0 0 12px 12px !important;
        border-bottom: none !important;
    }
    
    /* Premium Popup Styles */
    .leaflet-popup-content-wrapper {
        background: rgba(12, 15, 20, 0.92) !important;
        backdrop-filter: blur(20px) saturate(180%) !important;
        -webkit-backdrop-filter: blur(20px) saturate(180%) !important;
        border: 1px solid rgba(34, 211, 238, 0.2) !important;
        border-radius: 16px !important;
        box-shadow: 
            0 16px 48px rgba(0, 0, 0, 0.5),
            0 0 50px rgba(34, 211, 238, 0.1) !important;
        padding: 0 !important;
    }
    
    .leaflet-popup-content {
        color: #f1f5f9 !important;
        font-family: 'Rajdhani', sans-serif !important;
        margin: 16px 18px !important;
        font-size: 15px !important;
        line-height: 1.6 !important;
    }
    
    .leaflet-popup-tip {
        background: rgba(12, 15, 20, 0.92) !important;
        border: 1px solid rgba(34, 211, 238, 0.2) !important;
        border-top: none !important;
        border-right: none !important;
        box-shadow: none !important;
    }
    
    .leaflet-popup-close-button {
        color: #64748b !important;
        font-size: 22px !important;
        padding: 10px 12px !important;
        transition: color 0.2s ease !important;
    }
    
    .leaflet-popup-close-button:hover {
        color: #22d3ee !important;
    }
    
    /* Attribution - Subtle */
    .leaflet-control-attribution {
        background: rgba(8, 10, 14, 0.85) !important;
        backdrop-filter: blur(8px) !important;
        color: #475569 !important;
        font-size: 10px !important;
        padding: 4px 10px !important;
        border-radius: 8px 0 0 0 !important;
    }
    
    .leaflet-control-attribution a {
        color: #22d3ee !important;
    }
`;
document.head.appendChild(markerStyles);

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = MapController;
}
