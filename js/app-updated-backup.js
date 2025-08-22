// Fazazi Islamic App - Updated PWA Application
// Modern JavaScript with ES6+ features

class FazaziIslamicApp {
  constructor() {
    this.azkarData = {};
    this.currentCategory = 'azkar';
    this.currentSubcategory = 'morning';
    this.currentIndex = 0;
    this.currentCount = 0;
    this.customAzkar = [];
    this.settings = {
      theme: 'dark', // Default to dark mode
      color: 'royal-blue', // Default to Royal Blue theme
      font: 'Amiri',
      fontSize: 1.1,
      soundEnabled: false,
      volume: 0.5
    };
    this.isOnline = navigator.onLine;
    this.deferredPrompt = null;
    this.focusMode = false;
    
    // Initialize new modules
    this.prayerTimesCalculator = new PrayerTimesCalculator();
    this.mapHandler = null;
    this.quranPlayer = new QuranPlayer();
    
    this.init();
  }

  async init() {
    try {
      await this.loadAzkarData();
      this.loadSettings();
      this.loadCustomAzkar();
      this.setupEventListeners();
      this.setupPWA();
      this.initializeNewFeatures();
      this.updateUI();
      this.hideLoadingScreen();
      this.updateConnectionStatus();
    } catch (error) {
      console.error('Error initializing app:', error);
      this.showError('حدث خطأ في تحميل التطبيق');
    }
  }

  // Initialize new features
  initializeNewFeatures() {
    // Initialize map handler for prayer times
    this.mapHandler = new MapHandler('map-container');
    this.mapHandler.setLocationSelectedCallback((lat, lng) => {
      this.onLocationSelected(lat, lng);
    });

    // Initialize Quran player
    this.quranPlayer.init();

    // Setup new navigation
    this.setupMainNavigation();
    this.setupPrayerTimesFeatures();
    this.setupQuranFeatures();
  }

  // Setup main navigation between sections
  setupMainNavigation() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const subTabsContainer = document.getElementById('azkar-sub-tabs');
    
    tabButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const category = btn.dataset.category;
        this.switchToCategory(category);
        
        // Update active tab
        tabButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Show/hide sub-navigation for azkar
        if (category === 'azkar') {
          subTabsContainer.style.display = 'flex';
        } else {
          subTabsContainer.style.display = 'none';
        }
      });
    });

    // Setup sub-navigation for azkar
    const subTabButtons = document.querySelectorAll('.sub-tab-btn');
    subTabButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const subcategory = btn.dataset.subcategory;
        this.currentSubcategory = subcategory;
        this.currentIndex = 0;
        this.currentCount = 0;
        this.updateAzkarDisplay();
        
        // Update active sub-tab
        subTabButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });
  }

  // Switch between main categories
  switchToCategory(category) {
    this.currentCategory = category;
    
    // Hide all content sections
    const sections = ['azkar-content', 'prayer-times-content', 'quran-content', 'contact-content'];
    sections.forEach(sectionId => {
      const section = document.getElementById(sectionId);
      if (section) {
        section.style.display = 'none';
      }
    });

    // Show selected section
    const activeSection = document.getElementById(`${category}-content`);
    if (activeSection) {
      activeSection.style.display = 'block';
    }

    // Update progress bar visibility
    const progressContainer = document.querySelector('.progress-container');
    if (progressContainer) {
      progressContainer.style.display = category === 'azkar' ? 'block' : 'none';
    }
  }

  // Setup prayer times features
  setupPrayerTimesFeatures() {
    // Auto location button
    const autoLocationBtn = document.getElementById('auto-location-btn');
    if (autoLocationBtn) {
      autoLocationBtn.addEventListener('click', async () => {
        try {
          autoLocationBtn.disabled = true;
          autoLocationBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري التحديد...';
          
          const location = await this.prayerTimesCalculator.getCurrentLocation();
          await this.updateLocationAndPrayerTimes(location.latitude, location.longitude);
          
        } catch (error) {
          this.showError(error.message);
        } finally {
          autoLocationBtn.disabled = false;
          autoLocationBtn.innerHTML = '<i class="fas fa-crosshairs"></i> تحديد الموقع تلقائياً';
        }
      });
    }

    // Manual city search
    const searchCityBtn = document.getElementById('search-city-btn');
    const cityInput = document.getElementById('city-input');
    
    if (searchCityBtn && cityInput) {
      const performSearch = async () => {
        const cityName = cityInput.value.trim();
        if (!cityName) return;

        try {
          searchCityBtn.disabled = true;
          searchCityBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
          
          const result = await this.prayerTimesCalculator.searchCity(cityName);
          if (result.success && result.results.length > 0) {
            const firstResult = result.results[0];
            await this.updateLocationAndPrayerTimes(firstResult.latitude, firstResult.longitude);
          } else {
            this.showError('لم يتم العثور على المدينة');
          }
        } catch (error) {
          this.showError('خطأ في البحث عن المدينة');
        } finally {
          searchCityBtn.disabled = false;
          searchCityBtn.innerHTML = '<i class="fas fa-search"></i> بحث';
        }
      };

      searchCityBtn.addEventListener('click', performSearch);
      cityInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
          performSearch();
        }
      });
    }

    // Calculation method change
    const methodSelect = document.getElementById('calculation-method-select');
    if (methodSelect) {
      methodSelect.addEventListener('change', () => {
        const location = this.mapHandler?.getCurrentLocation();
        if (location) {
          this.updatePrayerTimes(location.latitude, location.longitude, methodSelect.value);
        }
      });
    }

    // Initialize map
    this.mapHandler?.initMap();
  }

  // Setup Quran features
  setupQuranFeatures() {
    // Reciter selection
    const reciterSelect = document.getElementById('reciter-select');
    if (reciterSelect) {
      reciterSelect.addEventListener('change', () => {
        this.quranPlayer.setReciter(reciterSelect.value);
      });
    }

    // Surah selection
    const surahSelect = document.getElementById('surah-select');
    if (surahSelect) {
      surahSelect.addEventListener('change', () => {
        this.quranPlayer.setSurah(surahSelect.value);
      });
    }

    // Playback mode
    const playbackModeInputs = document.querySelectorAll('input[name="playback-mode"]');
    playbackModeInputs.forEach(input => {
      input.addEventListener('change', () => {
        this.quranPlayer.setContinuousMode(input.value === 'continuous');
      });
    });

    // Mushaf display toggle
    const showMushafCheckbox = document.getElementById('show-mushaf');
    if (showMushafCheckbox) {
      showMushafCheckbox.addEventListener('change', () => {
        this.quranPlayer.setMushafMode(showMushafCheckbox.checked);
      });
    }

    // Audio controls
    const audioElement = document.getElementById('quran-audio');
    if (audioElement) {
      // Play button functionality
      audioElement.addEventListener('play', () => {
        const reciter = document.getElementById('reciter-select')?.value;
        const surah = document.getElementById('surah-select')?.value;
        
        if (reciter && surah) {
          this.quranPlayer.playSurah(parseInt(surah), reciter);
        }
      });
    }
  }

  // Handle location selection
  async onLocationSelected(latitude, longitude) {
    await this.updateLocationAndPrayerTimes(latitude, longitude);
  }

  // Update location and prayer times
  async updateLocationAndPrayerTimes(latitude, longitude) {
    try {
      // Update map
      this.mapHandler?.setLocation(latitude, longitude);
      
      // Get location name
      const locationResult = await this.mapHandler?.getLocationName(latitude, longitude);
      const locationNameElement = document.getElementById('location-name');
      if (locationNameElement && locationResult?.success) {
        locationNameElement.textContent = locationResult.shortName || locationResult.name;
      }

      // Update prayer times
      const method = document.getElementById('calculation-method-select')?.value || 'MWL';
      await this.updatePrayerTimes(latitude, longitude, method);
      
    } catch (error) {
      console.error('Error updating location:', error);
      this.showError('خطأ في تحديث الموقع');
    }
  }

  // Update prayer times display
  async updatePrayerTimes(latitude, longitude, method = 'MWL') {
    try {
      const result = await this.prayerTimesCalculator.getPrayerTimes(latitude, longitude, method);
      
      if (result.success) {
        const times = result.times;
        
        // Update prayer time displays
        const timeElements = {
          'fajr-time': times.Fajr,
          'sunrise-time': times.Sunrise,
          'dhuhr-time': times.Dhuhr,
          'asr-time': times.Asr,
          'maghrib-time': times.Maghrib,
          'isha-time': times.Isha
        };

        Object.entries(timeElements).forEach(([elementId, time]) => {
          const element = document.getElementById(elementId);
          if (element) {
            element.textContent = this.prayerTimesCalculator.formatTime(time);
          }
        });

        // Highlight next prayer
        this.highlightNextPrayer(times);
        
      } else {
        this.showError('خطأ في جلب أوقات الصلاة');
      }
    } catch (error) {
      console.error('Error updating prayer times:', error);
      this.showError('خطأ في تحديث أوقات الصلاة');
    }
  }

  // Highlight the next prayer
  highlightNextPrayer(times) {
    const nextPrayer = this.prayerTimesCalculator.getNextPrayer(times);
    
    // Remove previous highlights
    document.querySelectorAll('.prayer-time-card').forEach(card => {
      card.classList.remove('next-prayer');
    });

    // Highlight next prayer
    if (nextPrayer) {
      const cardElement = document.getElementById(`${nextPrayer.key}-time`)?.closest('.prayer-time-card');
      if (cardElement) {
        cardElement.classList.add('next-prayer');
      }
    }
  }

  async loadAzkarData() {
    try {
      const response = await fetch('./data/azkar.json');
      if (!response.ok) {
        throw new Error('Failed to load azkar data');
      }
      this.azkarData = await response.json();
    } catch (error) {
      console.error('Error loading azkar data:', error);
      // Fallback data
      this.azkarData = {
        morning: [
          {
            text: "أَعُوذُ بِاللهِ مِنَ الشَّيْطَانِ الرَّجِيمِ",
            count: 1,
            source: "القرآن الكريم",
            benefit: "الاستعاذة من الشيطان"
          }
        ],
        evening: [],
        sleep: [],
        custom: []
      };
    }
  }

  loadSettings() {
    try {
      const saved = localStorage.getItem('fazazi-islamic-app-settings');
      if (saved) {
        this.settings = { ...this.settings, ...JSON.parse(saved) };
      }
    } catch (error) {
      console.error('Error loading settings:', error);
    }
    this.applySettings();
  }

  saveSettings() {
    try {
      localStorage.setItem('fazazi-islamic-app-settings', JSON.stringify(this.settings));
    } catch (error) {
      console.error('Error saving settings:', error);
    }
  }

  applySettings() {
    const body = document.body;
    
    // Apply theme
    body.className = '';
    if (this.settings.theme === 'dark') {
      body.classList.add('dark');
    }
    
    // Apply color theme
    if (this.settings.color !== 'royal-blue') {
      body.classList.add(`theme-${this.settings.color}`);
    }
    
    // Apply font
    document.documentElement.style.setProperty('--font-family', this.getFontFamily(this.settings.font));
    
    // Apply font size
    document.documentElement.style.setProperty('--base-font-size', `${this.settings.fontSize}em`);
    document.documentElement.style.setProperty('--azkar-font-size', `${this.settings.fontSize * 1.2}em`);
  }

  getFontFamily(fontName) {
    const fonts = {
      'Amiri': "'Amiri', serif",
      'Noto Naskh Arabic': "'Noto Naskh Arabic', serif",
      'Lateef': "'Lateef', serif",
      'Scheherazade New': "'Scheherazade New', serif"
    };
    return fonts[fontName] || fonts['Amiri'];
  }

  loadCustomAzkar() {
    try {
      const saved = localStorage.getItem('fazazi-islamic-app-custom-azkar');
      if (saved) {
        this.customAzkar = JSON.parse(saved);
      }
    } catch (error) {
      console.error('Error loading custom azkar:', error);
    }
  }

  saveCustomAzkar() {
    try {
      localStorage.setItem('fazazi-islamic-app-custom-azkar', JSON.stringify(this.customAzkar));
    } catch (error) {
      console.error('Error saving custom azkar:', error);
    }
  }

  setupEventListeners() {
    // Existing azkar event listeners
    this.setupAzkarEventListeners();
    
    // Settings modal
    this.setupSettingsModal();
    
    // Install prompt
    this.setupInstallPrompt();
    
    // Online/offline status
    window.addEventListener('online', () => {
      this.isOnline = true;
      this.updateConnectionStatus();
    });
    
    window.addEventListener('offline', () => {
      this.isOnline = false;
      this.updateConnectionStatus();
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      if (this.currentCategory === 'azkar') {
        this.handleKeyboardShortcuts(e);
      }
    });
  }

  setupAzkarEventListeners() {
    // Counter button
    const counterBtn = document.getElementById('counter-btn');
    if (counterBtn) {
      counterBtn.addEventListener('click', () => this.incrementCounter());
    }

    // Navigation buttons
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const skipBtn = document.getElementById('skip-btn');
    const resetBtn = document.getElementById('reset-btn');
    const shareBtn = document.getElementById('share-btn');

    if (prevBtn) prevBtn.addEventListener('click', () => this.previousAzkar());
    if (nextBtn) nextBtn.addEventListener('click', () => this.nextAzkar());
    if (skipBtn) skipBtn.addEventListener('click', () => this.skipAzkar());
    if (resetBtn) resetBtn.addEventListener('click', () => this.resetCounter());
    if (shareBtn) shareBtn.addEventListener('click', () => this.shareAzkar());

    // Focus and info buttons
    const focusBtn = document.getElementById('focus-btn');
    const infoBtn = document.getElementById('info-btn');

    if (focusBtn) focusBtn.addEventListener('click', () => this.toggleFocusMode());
    if (infoBtn) infoBtn.addEventListener('click', () => this.showAzkarInfo());
  }

  setupSettingsModal() {
    const settingsBtn = document.getElementById('settings-btn');
    const settingsModal = document.getElementById('settings-modal');
    const closeSettingsBtn = document.getElementById('close-settings');

    if (settingsBtn && settingsModal) {
      settingsBtn.addEventListener('click', () => {
        this.openSettingsModal();
      });
    }

    if (closeSettingsBtn && settingsModal) {
      closeSettingsBtn.addEventListener('click', () => {
        settingsModal.style.display = 'none';
      });
    }

    // Settings controls
    this.setupSettingsControls();
  }

  setupSettingsControls() {
    // Theme mode
    const themeMode = document.getElementById('theme-mode');
    if (themeMode) {
      themeMode.value = this.settings.theme;
      themeMode.addEventListener('change', () => {
        this.settings.theme = themeMode.value;
        this.applySettings();
        this.saveSettings();
      });
    }

    // Color theme
    const themeColor = document.getElementById('theme-color');
    if (themeColor) {
      themeColor.value = this.settings.color;
      themeColor.addEventListener('change', () => {
        this.settings.color = themeColor.value;
        this.applySettings();
        this.saveSettings();
      });
    }

    // Font family
    const fontFamily = document.getElementById('font-family');
    if (fontFamily) {
      // Populate font options
      const fonts = ['Amiri', 'Noto Naskh Arabic', 'Lateef', 'Scheherazade New'];
      fontFamily.innerHTML = '';
      fonts.forEach(font => {
        const option = document.createElement('option');
        option.value = font;
        option.textContent = font;
        fontFamily.appendChild(option);
      });
      
      fontFamily.value = this.settings.font;
      fontFamily.addEventListener('change', () => {
        this.settings.font = fontFamily.value;
        this.applySettings();
        this.saveSettings();
      });
    }

    // Font size
    const fontSize = document.getElementById('font-size');
    if (fontSize) {
      fontSize.value = this.settings.fontSize;
      fontSize.addEventListener('input', () => {
        this.settings.fontSize = parseFloat(fontSize.value);
        this.applySettings();
        this.saveSettings();
      });
    }
  }

  setupInstallPrompt() {
    const installBtn = document.getElementById('install-btn');
    
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      this.deferredPrompt = e;
      
      if (installBtn) {
        installBtn.style.display = 'block';
      }
    });

    if (installBtn) {
      installBtn.addEventListener('click', async () => {
        if (this.deferredPrompt) {
          this.deferredPrompt.prompt();
          const result = await this.deferredPrompt.userChoice;
          
          if (result.outcome === 'accepted') {
            console.log('PWA installed');
          }
          
          this.deferredPrompt = null;
          installBtn.style.display = 'none';
        }
      });
    }
  }

  setupPWA() {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js')
        .then(registration => {
          console.log('SW registered:', registration);
        })
        .catch(error => {
          console.log('SW registration failed:', error);
        });
    }
  }

  updateUI() {
    if (this.currentCategory === 'azkar') {
      this.updateAzkarDisplay();
    }
  }

  updateAzkarDisplay() {
    const azkarText = document.getElementById('azkar-text');
    const countDisplay = document.getElementById('count-display');
    const progressText = document.getElementById('progress-text');
    const progressBar = document.querySelector('.progress-bar');

    const currentAzkar = this.getCurrentAzkar();
    
    if (currentAzkar && azkarText) {
      azkarText.textContent = currentAzkar.text;
    }

    if (countDisplay) {
      const targetCount = currentAzkar?.count || 0;
      countDisplay.textContent = `العدد: ${this.currentCount} / ${targetCount}`;
    }

    // Update progress
    this.updateProgress();
  }

  getCurrentAzkar() {
    const categoryData = this.azkarData[this.currentSubcategory] || [];
    return categoryData[this.currentIndex] || null;
  }

  incrementCounter() {
    const currentAzkar = this.getCurrentAzkar();
    if (!currentAzkar) return;

    this.currentCount++;
    
    // Play sound if enabled
    if (this.settings.soundEnabled) {
      this.playSound();
    }

    // Check if completed
    if (this.currentCount >= currentAzkar.count) {
      this.nextAzkar();
    } else {
      this.updateAzkarDisplay();
    }
  }

  nextAzkar() {
    const categoryData = this.azkarData[this.currentSubcategory] || [];
    
    if (this.currentIndex < categoryData.length - 1) {
      this.currentIndex++;
      this.currentCount = 0;
    } else {
      // Completed all azkar
      this.showCompletionMessage();
      this.currentIndex = 0;
      this.currentCount = 0;
    }
    
    this.updateAzkarDisplay();
  }

  previousAzkar() {
    if (this.currentIndex > 0) {
      this.currentIndex--;
      this.currentCount = 0;
      this.updateAzkarDisplay();
    }
  }

  skipAzkar() {
    this.currentCount = 0;
    this.nextAzkar();
  }

  resetCounter() {
    this.currentCount = 0;
    this.updateAzkarDisplay();
  }

  updateProgress() {
    const categoryData = this.azkarData[this.currentSubcategory] || [];
    const totalAzkar = categoryData.length;
    const currentProgress = this.currentIndex + 1;
    
    const progressText = document.getElementById('progress-text');
    const progressBar = document.querySelector('.progress-bar');
    
    if (progressText) {
      progressText.textContent = `${currentProgress} / ${totalAzkar}`;
    }
    
    if (progressBar && totalAzkar > 0) {
      const percentage = (currentProgress / totalAzkar) * 100;
      progressBar.style.width = `${percentage}%`;
    }
  }

  shareAzkar() {
    const currentAzkar = this.getCurrentAzkar();
    if (!currentAzkar) return;

    const text = `${currentAzkar.text}\n\nمن تطبيق الفزازي الإسلامي`;
    
    if (navigator.share) {
      navigator.share({
        title: 'ذكر من تطبيق الفزازي الإسلامي',
        text: text
      });
    } else {
      // Fallback to clipboard
      navigator.clipboard.writeText(text).then(() => {
        this.showMessage('تم نسخ الذكر');
      });
    }
  }

  toggleFocusMode() {
    this.focusMode = !this.focusMode;
    const elements = document.querySelectorAll('.header-controls, .tab-navigation, .sub-tab-navigation, .control-buttons, .footer');
    
    elements.forEach(el => {
      el.style.display = this.focusMode ? 'none' : '';
    });
    
    const focusBtn = document.getElementById('focus-btn');
    if (focusBtn) {
      focusBtn.title = this.focusMode ? 'إنهاء وضع التركيز' : 'وضع التركيز';
    }
  }

  showAzkarInfo() {
    const currentAzkar = this.getCurrentAzkar();
    if (!currentAzkar) return;

    const modal = document.createElement('div');
    modal.className = 'info-modal';
    modal.innerHTML = `
      <div class="modal-content">
        <div class="modal-header">
          <h3>معلومات الذكر</h3>
          <button class="close-btn">&times;</button>
        </div>
        <div class="modal-body">
          <p><strong>النص:</strong> ${currentAzkar.text}</p>
          <p><strong>العدد:</strong> ${currentAzkar.count}</p>
          <p><strong>المصدر:</strong> ${currentAzkar.source || 'غير محدد'}</p>
          <p><strong>الفائدة:</strong> ${currentAzkar.benefit || 'غير محدد'}</p>
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    const closeBtn = modal.querySelector('.close-btn');
    closeBtn.addEventListener('click', () => {
      document.body.removeChild(modal);
    });

    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        document.body.removeChild(modal);
      }
    });
  }

  openSettingsModal() {
    const modal = document.getElementById('settings-modal');
    if (modal) {
      modal.style.display = 'flex';
    }
  }

  handleKeyboardShortcuts(e) {
    switch (e.key) {
      case ' ':
        e.preventDefault();
        this.incrementCounter();
        break;
      case 'ArrowLeft':
        e.preventDefault();
        this.nextAzkar();
        break;
      case 'ArrowRight':
        e.preventDefault();
        this.previousAzkar();
        break;
      case 'Escape':
        const modal = document.querySelector('.info-modal, #settings-modal[style*="flex"]');
        if (modal) {
          if (modal.classList.contains('info-modal')) {
            document.body.removeChild(modal);
          } else {
            modal.style.display = 'none';
          }
        }
        break;
    }
  }

  playSound() {
    // Simple beep sound
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 800;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(this.settings.volume * 0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.1);
  }

  showCompletionMessage() {
    this.showMessage('تم إنهاء جميع الأذكار! بارك الله فيك');
  }

  showMessage(message) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message-notification';
    messageDiv.textContent = message;
    
    document.body.appendChild(messageDiv);
    
    setTimeout(() => {
      if (document.body.contains(messageDiv)) {
        document.body.removeChild(messageDiv);
      }
    }, 3000);
  }

  showError(message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-notification';
    errorDiv.textContent = message;
    
    document.body.appendChild(errorDiv);
    
    setTimeout(() => {
      if (document.body.contains(errorDiv)) {
        document.body.removeChild(errorDiv);
      }
    }, 5000);
  }

  updateConnectionStatus() {
    const statusElement = document.getElementById('connection-status');
    if (statusElement) {
      statusElement.textContent = this.isOnline ? 'متصل' : 'غير متصل';
      statusElement.className = this.isOnline ? 'online' : 'offline';
    }
  }

  hideLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    const appContainer = document.getElementById('app-container');
    
    if (loadingScreen) {
      loadingScreen.style.display = 'none';
    }
    
    if (appContainer) {
      appContainer.style.display = 'block';
    }
  }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  window.app = new FazaziIslamicApp();
});

