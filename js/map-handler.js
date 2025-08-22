// Map Handler Module for Prayer Times
class MapHandler {
  constructor() {
    this.map = null;
    this.marker = null;
    this.currentLocation = null;
    this.mapContainer = null;
    this.isMapInitialized = false;
  }

  // Initialize the map
  init() {
    this.mapContainer = document.getElementById('map-container');
    if (!this.mapContainer) {
      console.error('Map container not found');
      return;
    }

    // Create map placeholder initially
    this.showMapPlaceholder();
    
    // Load Leaflet CSS and JS
    this.loadLeafletLibrary().then(() => {
      this.initializeMap();
    }).catch(error => {
      console.error('Failed to load Leaflet library:', error);
      this.showMapError();
    });
  }

  // Load Leaflet library dynamically
  async loadLeafletLibrary() {
    return new Promise((resolve, reject) => {
      // Check if Leaflet is already loaded
      if (window.L) {
        resolve();
        return;
      }

      // Load CSS
      const cssLink = document.createElement('link');
      cssLink.rel = 'stylesheet';
      cssLink.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      cssLink.integrity = 'sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=';
      cssLink.crossOrigin = '';
      document.head.appendChild(cssLink);

      // Load JS
      const script = document.createElement('script');
      script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
      script.integrity = 'sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=';
      script.crossOrigin = '';
      
      script.onload = () => {
        console.log('Leaflet library loaded successfully');
        resolve();
      };
      
      script.onerror = () => {
        reject(new Error('Failed to load Leaflet library'));
      };
      
      document.head.appendChild(script);
    });
  }

  // Initialize the actual map
  initializeMap() {
    if (!window.L || !this.mapContainer) {
      console.error('Leaflet not available or container not found');
      return;
    }

    try {
      // Clear the container
      this.mapContainer.innerHTML = '';
      
      // Create map
      this.map = L.map(this.mapContainer).setView([24.7136, 46.6753], 6); // Default to Riyadh, Saudi Arabia

      // Add OpenStreetMap tiles
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 18
      }).addTo(this.map);

      // Add click event listener
      this.map.on('click', (e) => {
        this.onMapClick(e.latlng);
      });

      this.isMapInitialized = true;
      console.log('Map initialized successfully');

      // Try to get user's location
      this.getCurrentLocation();

    } catch (error) {
      console.error('Error initializing map:', error);
      this.showMapError();
    }
  }

  // Show map placeholder
  showMapPlaceholder() {
    if (!this.mapContainer) return;
    
    this.mapContainer.innerHTML = `
      <div class="map-placeholder">
        <i class="fas fa-map-marked-alt"></i>
        <p>جاري تحميل الخريطة...</p>
      </div>
    `;
  }

  // Show map error
  showMapError() {
    if (!this.mapContainer) return;
    
    this.mapContainer.innerHTML = `
      <div class="map-placeholder">
        <i class="fas fa-exclamation-triangle"></i>
        <p>خطأ في تحميل الخريطة</p>
        <button class="button" onclick="window.mapHandler.init()">إعادة المحاولة</button>
      </div>
    `;
  }

  // Handle map click
  onMapClick(latlng) {
    if (!this.isMapInitialized) return;

    this.setLocation(latlng.lat, latlng.lng);
    this.reverseGeocode(latlng.lat, latlng.lng);
  }

  // Set location and update marker
  setLocation(lat, lng, name = null) {
    if (!this.isMapInitialized || !this.map) return;

    this.currentLocation = { lat, lng, name };

    // Remove existing marker
    if (this.marker) {
      this.map.removeLayer(this.marker);
    }

    // Add new marker
    this.marker = L.marker([lat, lng]).addTo(this.map);
    
    // Center map on location
    this.map.setView([lat, lng], 12);

    // Update location display
    this.updateLocationDisplay(name || `${lat.toFixed(4)}, ${lng.toFixed(4)}`);

    // Trigger prayer times update
    if (window.prayerTimes) {
      window.prayerTimes.updatePrayerTimes(lat, lng);
    }
  }

  // Get current location using geolocation
  getCurrentLocation() {
    if (!navigator.geolocation) {
      console.log('Geolocation is not supported by this browser');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;
        this.setLocation(lat, lng);
        this.reverseGeocode(lat, lng);
      },
      (error) => {
        console.error('Error getting location:', error);
        // Default to Mecca if geolocation fails
        this.setLocation(21.4225, 39.8262, 'مكة المكرمة');
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000 // 5 minutes
      }
    );
  }

  // Reverse geocode to get place name
  async reverseGeocode(lat, lng) {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&accept-language=ar`
      );
      
      if (!response.ok) {
        throw new Error('Geocoding request failed');
      }
      
      const data = await response.json();
      
      let placeName = data.display_name;
      if (data.address) {
        // Try to get a more specific name
        placeName = data.address.city || 
                   data.address.town || 
                   data.address.village || 
                   data.address.state || 
                   data.address.country || 
                   placeName;
      }
      
      this.updateLocationDisplay(placeName);
      
      if (this.currentLocation) {
        this.currentLocation.name = placeName;
      }
      
    } catch (error) {
      console.error('Reverse geocoding failed:', error);
      this.updateLocationDisplay(`${lat.toFixed(4)}, ${lng.toFixed(4)}`);
    }
  }

  // Search for a city
  async searchCity(cityName) {
    if (!cityName.trim()) return;

    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(cityName)}&limit=1&accept-language=ar`
      );
      
      if (!response.ok) {
        throw new Error('Search request failed');
      }
      
      const data = await response.json();
      
      if (data.length > 0) {
        const result = data[0];
        const lat = parseFloat(result.lat);
        const lng = parseFloat(result.lon);
        
        this.setLocation(lat, lng, result.display_name);
        return { lat, lng, name: result.display_name };
      } else {
        throw new Error('City not found');
      }
      
    } catch (error) {
      console.error('City search failed:', error);
      alert('لم يتم العثور على المدينة. يرجى المحاولة مرة أخرى.');
      return null;
    }
  }

  // Update location display
  updateLocationDisplay(locationName) {
    const locationElement = document.getElementById('location-name');
    if (locationElement) {
      locationElement.textContent = locationName;
    }
  }

  // Get current location data
  getCurrentLocationData() {
    return this.currentLocation;
  }

  // Set predefined location
  setPredefinedLocation(lat, lng, name) {
    this.setLocation(lat, lng, name);
  }

  // Resize map (useful when container size changes)
  resizeMap() {
    if (this.isMapInitialized && this.map) {
      setTimeout(() => {
        this.map.invalidateSize();
      }, 100);
    }
  }
}

// Export for use in main app
if (typeof module !== 'undefined' && module.exports) {
  module.exports = MapHandler;
} else {
  window.MapHandler = MapHandler;
}

