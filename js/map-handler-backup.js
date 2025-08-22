// Map Handler Module for Location Selection
class MapHandler {
  constructor(containerId) {
    this.containerId = containerId;
    this.map = null;
    this.marker = null;
    this.onLocationSelected = null;
  }

  // Initialize the map
  async initMap(latitude = 24.7136, longitude = 46.6753) { // Default to Riyadh
    try {
      // Create map container HTML
      const container = document.getElementById(this.containerId);
      if (!container) {
        throw new Error('Map container not found');
      }

      // Clear existing content
      container.innerHTML = '';
      
      // Create a simple map placeholder with click functionality
      container.innerHTML = `
        <div class="simple-map" style="
          width: 100%;
          height: 200px;
          background: linear-gradient(135deg, #4a90e2, #7bb3f0);
          border-radius: 10px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          color: white;
          text-align: center;
          cursor: pointer;
          position: relative;
          overflow: hidden;
        ">
          <div class="map-icon" style="font-size: 3em; margin-bottom: 10px;">
            <i class="fas fa-map-marked-alt"></i>
          </div>
          <div class="map-text">
            <div style="font-size: 1.2em; font-weight: bold;">خريطة تفاعلية</div>
            <div style="font-size: 0.9em; margin-top: 5px;">انقر لتحديد الموقع</div>
          </div>
          <div class="map-coordinates" style="
            position: absolute;
            bottom: 10px;
            left: 50%;
            transform: translateX(-50%);
            font-size: 0.8em;
            background: rgba(0,0,0,0.3);
            padding: 5px 10px;
            border-radius: 15px;
          ">
            ${latitude.toFixed(4)}, ${longitude.toFixed(4)}
          </div>
        </div>
      `;

      // Add click event for location selection
      const mapElement = container.querySelector('.simple-map');
      mapElement.addEventListener('click', () => {
        this.openLocationPicker(latitude, longitude);
      });

      this.currentLocation = { latitude, longitude };
      return true;
    } catch (error) {
      console.error('Error initializing map:', error);
      return false;
    }
  }

  // Open a simple location picker dialog
  openLocationPicker(currentLat, currentLng) {
    const modal = document.createElement('div');
    modal.className = 'location-picker-modal';
    modal.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0,0,0,0.8);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 10000;
    `;

    modal.innerHTML = `
      <div class="location-picker-content" style="
        background: var(--modal-bg);
        color: var(--modal-text);
        padding: 30px;
        border-radius: 15px;
        max-width: 400px;
        width: 90%;
        text-align: center;
      ">
        <h3 style="margin-top: 0; color: var(--button-bg-main);">
          <i class="fas fa-map-pin"></i> تحديد الموقع
        </h3>
        
        <div class="coordinate-inputs" style="margin: 20px 0;">
          <div style="margin-bottom: 15px;">
            <label style="display: block; margin-bottom: 5px;">خط العرض:</label>
            <input type="number" id="lat-input" value="${currentLat}" step="0.0001" style="
              width: 100%;
              padding: 10px;
              border: 2px solid var(--border-color);
              border-radius: 8px;
              background: var(--secondary-bg);
              color: var(--text-color);
              font-family: inherit;
            ">
          </div>
          <div style="margin-bottom: 15px;">
            <label style="display: block; margin-bottom: 5px;">خط الطول:</label>
            <input type="number" id="lng-input" value="${currentLng}" step="0.0001" style="
              width: 100%;
              padding: 10px;
              border: 2px solid var(--border-color);
              border-radius: 8px;
              background: var(--secondary-bg);
              color: var(--text-color);
              font-family: inherit;
            ">
          </div>
        </div>

        <div class="quick-locations" style="margin: 20px 0;">
          <h4 style="color: var(--button-bg-main);">مواقع سريعة:</h4>
          <div class="quick-location-buttons" style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
            <button class="quick-location-btn" data-lat="21.3891" data-lng="39.8579">مكة المكرمة</button>
            <button class="quick-location-btn" data-lat="24.4539" data-lng="39.6040">المدينة المنورة</button>
            <button class="quick-location-btn" data-lat="24.7136" data-lng="46.6753">الرياض</button>
            <button class="quick-location-btn" data-lat="21.4858" data-lng="39.1925">جدة</button>
            <button class="quick-location-btn" data-lat="30.0444" data-lng="31.2357">القاهرة</button>
            <button class="quick-location-btn" data-lat="25.2048" data-lng="55.2708">دبي</button>
          </div>
        </div>

        <div class="modal-buttons" style="display: flex; gap: 10px; justify-content: center; margin-top: 20px;">
          <button id="confirm-location" style="
            background: var(--button-bg-main);
            color: white;
            border: none;
            padding: 12px 20px;
            border-radius: 8px;
            cursor: pointer;
            font-family: inherit;
          ">تأكيد</button>
          <button id="cancel-location" style="
            background: var(--button-bg-reset);
            color: white;
            border: none;
            padding: 12px 20px;
            border-radius: 8px;
            cursor: pointer;
            font-family: inherit;
          ">إلغاء</button>
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    // Add styles for quick location buttons
    const style = document.createElement('style');
    style.textContent = `
      .quick-location-btn {
        background: var(--button-bg-blue);
        color: white;
        border: none;
        padding: 8px 12px;
        border-radius: 6px;
        cursor: pointer;
        font-family: inherit;
        font-size: 0.9em;
        transition: background 0.2s ease;
      }
      .quick-location-btn:hover {
        background: var(--button-bg-blue-hover);
      }
    `;
    document.head.appendChild(style);

    // Event listeners
    const latInput = modal.querySelector('#lat-input');
    const lngInput = modal.querySelector('#lng-input');
    
    // Quick location buttons
    modal.querySelectorAll('.quick-location-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        latInput.value = btn.dataset.lat;
        lngInput.value = btn.dataset.lng;
      });
    });

    // Confirm button
    modal.querySelector('#confirm-location').addEventListener('click', () => {
      const lat = parseFloat(latInput.value);
      const lng = parseFloat(lngInput.value);
      
      if (isNaN(lat) || isNaN(lng)) {
        alert('يرجى إدخال إحداثيات صحيحة');
        return;
      }
      
      this.setLocation(lat, lng);
      document.body.removeChild(modal);
      document.head.removeChild(style);
    });

    // Cancel button
    modal.querySelector('#cancel-location').addEventListener('click', () => {
      document.body.removeChild(modal);
      document.head.removeChild(style);
    });

    // Close on background click
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        document.body.removeChild(modal);
        document.head.removeChild(style);
      }
    });
  }

  // Set location and update map
  setLocation(latitude, longitude) {
    this.currentLocation = { latitude, longitude };
    
    // Update map display
    const container = document.getElementById(this.containerId);
    const coordinatesElement = container.querySelector('.map-coordinates');
    if (coordinatesElement) {
      coordinatesElement.textContent = `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
    }

    // Trigger callback if set
    if (this.onLocationSelected) {
      this.onLocationSelected(latitude, longitude);
    }
  }

  // Get current location
  getCurrentLocation() {
    return this.currentLocation;
  }

  // Set callback for location selection
  setLocationSelectedCallback(callback) {
    this.onLocationSelected = callback;
  }

  // Get location name from coordinates
  async getLocationName(latitude, longitude) {
    try {
      const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&addressdetails=1`;
      
      const response = await fetch(url);
      const data = await response.json();
      
      if (data && data.display_name) {
        const address = data.address || {};
        const city = address.city || address.town || address.village || '';
        const country = address.country || '';
        
        return {
          success: true,
          name: data.display_name,
          city: city,
          country: country,
          shortName: city ? `${city}, ${country}` : country
        };
      } else {
        return {
          success: false,
          error: 'لم يتم العثور على اسم الموقع'
        };
      }
    } catch (error) {
      console.error('Error getting location name:', error);
      return {
        success: false,
        error: 'خطأ في الحصول على اسم الموقع'
      };
    }
  }
}

// Export for use in main app
if (typeof module !== 'undefined' && module.exports) {
  module.exports = MapHandler;
} else {
  window.MapHandler = MapHandler;
}

