// Prayer Times Calculation Module
class PrayerTimesCalculator {
  constructor() {
    this.calculationMethods = {
      'MWL': { // Muslim World League (Default)
        name: 'الرابطة الإسلامية العالمية',
        fajrAngle: 18,
        ishaAngle: 17,
        methodId: 3
      },
      'ISNA': { // Islamic Society of North America
        name: 'الجمعية الإسلامية لأمريكا الشمالية',
        fajrAngle: 15,
        ishaAngle: 15,
        methodId: 2
      },
      'UMM_AL_QURA': { // Umm Al-Qura University, Makkah
        name: 'جامعة أم القرى - مكة',
        fajrAngle: 18.5,
        ishaInterval: 90, // minutes after Maghrib
        methodId: 4
      },
      'EGYPTIAN': { // Egyptian General Authority of Survey
        name: 'الهيئة المصرية العامة للمساحة',
        fajrAngle: 19.5,
        ishaAngle: 17.5,
        methodId: 5
      }
    };
    
    this.currentLocation = null;
    this.currentMethod = 'MWL';
  }

  // Get prayer times using AlAdhan API
  async getPrayerTimes(latitude, longitude, method = 'MWL', date = null) {
    try {
      const methodId = this.calculationMethods[method].methodId;
      const dateStr = date || this.getCurrentDate();
      
      const url = `https://api.aladhan.com/v1/timings/${dateStr}?latitude=${latitude}&longitude=${longitude}&method=${methodId}`;
      
      const response = await fetch(url);
      const data = await response.json();
      
      if (data.code === 200) {
        return {
          success: true,
          times: data.data.timings,
          date: data.data.date,
          location: data.data.meta
        };
      } else {
        throw new Error('Failed to fetch prayer times');
      }
    } catch (error) {
      console.error('Error fetching prayer times:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Get current location using browser geolocation
  async getCurrentLocation() {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocation is not supported by this browser'));
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          const location = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy
          };
          this.currentLocation = location;
          resolve(location);
        },
        (error) => {
          let errorMessage = 'Unknown error occurred';
          switch (error.code) {
            case error.PERMISSION_DENIED:
              errorMessage = 'تم رفض طلب تحديد الموقع';
              break;
            case error.POSITION_UNAVAILABLE:
              errorMessage = 'معلومات الموقع غير متوفرة';
              break;
            case error.TIMEOUT:
              errorMessage = 'انتهت مهلة طلب تحديد الموقع';
              break;
          }
          reject(new Error(errorMessage));
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 300000 // 5 minutes
        }
      );
    });
  }

  // Search for city coordinates using Nominatim API
  async searchCity(cityName) {
    try {
      const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(cityName)}&limit=5&addressdetails=1`;
      
      const response = await fetch(url);
      const data = await response.json();
      
      if (data && data.length > 0) {
        return {
          success: true,
          results: data.map(item => ({
            name: item.display_name,
            latitude: parseFloat(item.lat),
            longitude: parseFloat(item.lon),
            country: item.address?.country || '',
            city: item.address?.city || item.address?.town || item.address?.village || ''
          }))
        };
      } else {
        return {
          success: false,
          error: 'لم يتم العثور على المدينة'
        };
      }
    } catch (error) {
      console.error('Error searching city:', error);
      return {
        success: false,
        error: 'خطأ في البحث عن المدينة'
      };
    }
  }

  // Get current date in DD-MM-YYYY format
  getCurrentDate() {
    const now = new Date();
    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = now.getFullYear();
    return `${day}-${month}-${year}`;
  }

  // Format time to 12-hour format
  formatTime(time24) {
    if (!time24) return '--:--';
    
    const [hours, minutes] = time24.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'م' : 'ص';
    const hour12 = hour % 12 || 12;
    
    return `${hour12}:${minutes} ${ampm}`;
  }

  // Get next prayer time
  getNextPrayer(times) {
    const now = new Date();
    const currentTime = now.getHours() * 60 + now.getMinutes();
    
    const prayers = [
      { name: 'الفجر', time: times.Fajr, key: 'fajr' },
      { name: 'الشروق', time: times.Sunrise, key: 'sunrise' },
      { name: 'الظهر', time: times.Dhuhr, key: 'dhuhr' },
      { name: 'العصر', time: times.Asr, key: 'asr' },
      { name: 'المغرب', time: times.Maghrib, key: 'maghrib' },
      { name: 'العشاء', time: times.Isha, key: 'isha' }
    ];

    for (const prayer of prayers) {
      const [hours, minutes] = prayer.time.split(':');
      const prayerTime = parseInt(hours) * 60 + parseInt(minutes);
      
      if (prayerTime > currentTime) {
        return prayer;
      }
    }
    
    // If no prayer found for today, return Fajr of next day
    return prayers[0];
  }

  // Calculate time remaining until next prayer
  getTimeUntilNextPrayer(nextPrayer) {
    const now = new Date();
    const [hours, minutes] = nextPrayer.time.split(':');
    
    const prayerTime = new Date();
    prayerTime.setHours(parseInt(hours), parseInt(minutes), 0, 0);
    
    // If prayer time has passed today, set it for tomorrow
    if (prayerTime <= now) {
      prayerTime.setDate(prayerTime.getDate() + 1);
    }
    
    const timeDiff = prayerTime - now;
    const hoursLeft = Math.floor(timeDiff / (1000 * 60 * 60));
    const minutesLeft = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
    
    return {
      hours: hoursLeft,
      minutes: minutesLeft,
      totalMinutes: Math.floor(timeDiff / (1000 * 60))
    };
  }
}

// Export for use in main app
if (typeof module !== 'undefined' && module.exports) {
  module.exports = PrayerTimesCalculator;
} else {
  window.PrayerTimesCalculator = PrayerTimesCalculator;
}

