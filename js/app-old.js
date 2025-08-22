// Azkar PWA Application
// Modern JavaScript with ES6+ features

class AzkarApp {
  constructor() {
    this.azkarData = {};
    this.currentCategory = 'morning';
    this.currentIndex = 0;
    this.currentCount = 0;
    this.customAzkar = [];
    this.settings = {
      theme: 'light',
      color: 'green',
      font: 'Amiri',
      fontSize: 1.1,
      soundEnabled: false,
      volume: 0.5
    };
    this.isOnline = navigator.onLine;
    this.deferredPrompt = null;
    this.focusMode = false;
    
    this.init();
  }

  async init() {
    try {
      await this.loadAzkarData();
      this.loadSettings();
      this.loadCustomAzkar();
      this.setupEventListeners();
      this.setupPWA();
      this.updateUI();
      this.hideLoadingScreen();
      this.updateConnectionStatus();
    } catch (error) {
      console.error('Error initializing app:', error);
      this.showError('حدث خطأ في تحميل التطبيق');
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
      // Fallback to basic data if fetch fails
      this.azkarData = {
        morning: [{ text: 'لا إله إلا الله وحده لا شريك له', count: 1, source: 'الذكر', benefit: 'فضل عظيم' }],
        evening: [{ text: 'لا إله إلا الله وحده لا شريك له', count: 1, source: 'الذكر', benefit: 'فضل عظيم' }],
        sleep: [{ text: 'لا إله إلا الله وحده لا شريك له', count: 1, source: 'الذكر', benefit: 'فضل عظيم' }]
      };
    }
  }

  loadSettings() {
    const savedSettings = localStorage.getItem('azkar-settings');
    if (savedSettings) {
      this.settings = { ...this.settings, ...JSON.parse(savedSettings) };
    }
    this.applySettings();
  }

  saveSettings() {
    localStorage.setItem('azkar-settings', JSON.stringify(this.settings));
  }

  loadCustomAzkar() {
    const savedCustomAzkar = localStorage.getItem('azkar-custom');
    if (savedCustomAzkar) {
      this.customAzkar = JSON.parse(savedCustomAzkar);
    }
  }

  saveCustomAzkar() {
    localStorage.setItem('azkar-custom', JSON.stringify(this.customAzkar));
  }

  applySettings() {
    const body = document.body;
    
    // Apply theme
    body.className = '';
    if (this.settings.theme === 'dark') {
      body.classList.add('dark');
    }
    if (this.settings.color !== 'green') {
      body.classList.add(`theme-${this.settings.color}`);
    }
    
    // Apply font
    body.style.setProperty('--font-family', `'${this.settings.font}', serif`);
    
    // Apply font size
    body.style.setProperty('--base-font-size', `${this.settings.fontSize}em`);
    body.style.setProperty('--azkar-font-size', `${this.settings.fontSize * 1.2}em`);
    
    // Update settings UI
    this.updateSettingsUI();
  }

  updateSettingsUI() {
    const elements = {
      'theme-mode': this.settings.theme,
      'theme-color': this.settings.color,
      'font-family': this.settings.font,
      'font-size': this.settings.fontSize,
      'sound-enabled': this.settings.soundEnabled,
      'volume-level': this.settings.volume
    };

    Object.entries(elements).forEach(([id, value]) => {
      const element = document.getElementById(id);
      if (element) {
        if (element.type === 'checkbox') {
          element.checked = value;
        } else if (element.type === 'range') {
          element.value = value;
          const valueDisplay = document.getElementById(id.replace('-level', '-value').replace('font-size', 'font-size-value'));
          if (valueDisplay) {
            valueDisplay.textContent = id.includes('volume') ? `${Math.round(value * 100)}%` : value;
          }
        } else {
          element.value = value;
        }
      }
    });
  }

  setupEventListeners() {
    // Tab navigation
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const category = e.target.dataset.category;
        this.switchCategory(category);
      });
    });

    // Counter button
    document.getElementById('counter-btn').addEventListener('click', () => {
      this.incrementCounter();
    });

    // Control buttons
    document.getElementById('prev-btn').addEventListener('click', () => this.previousAzkar());
    document.getElementById('next-btn').addEventListener('click', () => this.nextAzkar());
    document.getElementById('skip-btn').addEventListener('click', () => this.skipAzkar());
    document.getElementById('reset-btn').addEventListener('click', () => this.resetProgress());
    document.getElementById('share-btn').addEventListener('click', () => this.showShareModal());

    // Info and focus buttons
    document.getElementById('info-btn').addEventListener('click', () => this.showInfoModal());
    document.getElementById('focus-btn').addEventListener('click', () => this.toggleFocusMode());

    // Settings
    document.getElementById('settings-btn').addEventListener('click', () => this.showSettingsModal());
    document.getElementById('close-settings').addEventListener('click', () => this.hideModal('settings-modal'));

    // Settings controls
    document.getElementById('theme-mode').addEventListener('change', (e) => {
      this.settings.theme = e.target.value;
      this.applySettings();
      this.saveSettings();
    });

    document.getElementById('theme-color').addEventListener('change', (e) => {
      this.settings.color = e.target.value;
      this.applySettings();
      this.saveSettings();
    });

    document.getElementById('font-family').addEventListener('change', (e) => {
      this.settings.font = e.target.value;
      this.applySettings();
      this.saveSettings();
    });

    document.getElementById('font-size').addEventListener('input', (e) => {
      this.settings.fontSize = parseFloat(e.target.value);
      this.applySettings();
      this.saveSettings();
      document.getElementById('font-size-value').textContent = e.target.value;
    });

    document.getElementById('sound-enabled').addEventListener('change', (e) => {
      this.settings.soundEnabled = e.target.checked;
      this.saveSettings();
    });

    document.getElementById('volume-level').addEventListener('input', (e) => {
      this.settings.volume = parseFloat(e.target.value);
      this.saveSettings();
      document.getElementById('volume-value').textContent = `${Math.round(e.target.value * 100)}%`;
    });

    // Data management
    document.getElementById('export-data').addEventListener('click', () => this.exportData());
    document.getElementById('import-data').addEventListener('click', () => {
      document.getElementById('import-file').click();
    });
    document.getElementById('import-file').addEventListener('change', (e) => this.importData(e));

    // Share modal
    document.getElementById('close-share').addEventListener('click', () => this.hideModal('share-modal'));
    document.getElementById('copy-share').addEventListener('click', () => this.copyShareText());
    document.getElementById('whatsapp-share').addEventListener('click', () => this.shareWhatsApp());

    // Info modal
    document.getElementById('close-info').addEventListener('click', () => this.hideModal('info-modal'));

    // Custom azkar
    document.getElementById('add-custom-azkar').addEventListener('click', () => this.addCustomAzkar());
    document.getElementById('clear-custom-azkar').addEventListener('click', () => this.clearCustomAzkar());

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      if (e.code === 'Space' && !e.target.matches('input, textarea')) {
        e.preventDefault();
        this.incrementCounter();
      } else if (e.code === 'ArrowLeft') {
        this.nextAzkar();
      } else if (e.code === 'ArrowRight') {
        this.previousAzkar();
      } else if (e.code === 'Escape') {
        this.hideAllModals();
      }
    });

    // Online/offline status
    window.addEventListener('online', () => this.updateConnectionStatus());
    window.addEventListener('offline', () => this.updateConnectionStatus());

    // Modal overlay clicks
    document.querySelectorAll('.modal-overlay').forEach(modal => {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          this.hideModal(modal.id);
        }
      });
    });
  }

  setupPWA() {
    // Register service worker
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js')
        .then(registration => {
          console.log('Service Worker registered:', registration);
        })
        .catch(error => {
          console.log('Service Worker registration failed:', error);
        });
    }

    // Handle install prompt
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      this.deferredPrompt = e;
      document.getElementById('install-btn').style.display = 'block';
    });

    document.getElementById('install-btn').addEventListener('click', () => {
      if (this.deferredPrompt) {
        this.deferredPrompt.prompt();
        this.deferredPrompt.userChoice.then((choiceResult) => {
          if (choiceResult.outcome === 'accepted') {
            console.log('User accepted the install prompt');
          }
          this.deferredPrompt = null;
          document.getElementById('install-btn').style.display = 'none';
        });
      }
    });

    // Handle app installed
    window.addEventListener('appinstalled', () => {
      console.log('App was installed');
      document.getElementById('install-btn').style.display = 'none';
    });
  }

  switchCategory(category) {
    this.currentCategory = category;
    this.currentIndex = 0;
    this.currentCount = 0;

    // Update tab buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.classList.remove('active');
    });
    document.querySelector(`[data-category="${category}"]`).classList.add('active');

    // Show/hide custom azkar section
    const customSection = document.getElementById('custom-azkar-section');
    if (category === 'custom') {
      customSection.style.display = 'block';
      this.updateCustomAzkarList();
    } else {
      customSection.style.display = 'none';
    }

    this.updateUI();
  }

  getCurrentAzkar() {
    if (this.currentCategory === 'custom') {
      return this.customAzkar[this.currentIndex] || { text: 'لا توجد أذكار مخصصة', count: 1 };
    }
    return this.azkarData[this.currentCategory]?.[this.currentIndex] || { text: 'لا توجد أذكار', count: 1 };
  }

  getCurrentAzkarList() {
    return this.currentCategory === 'custom' ? this.customAzkar : (this.azkarData[this.currentCategory] || []);
  }

  incrementCounter() {
    const currentAzkar = this.getCurrentAzkar();
    this.currentCount++;

    // Add visual feedback
    const counterBtn = document.getElementById('counter-btn');
    counterBtn.classList.add('flash');
    setTimeout(() => counterBtn.classList.remove('flash'), 200);

    // Play sound if enabled
    if (this.settings.soundEnabled) {
      this.playSound();
    }

    // Check if azkar is completed
    if (this.currentCount >= currentAzkar.count) {
      this.nextAzkar();
    } else {
      this.updateUI();
    }
  }

  nextAzkar() {
    const azkarList = this.getCurrentAzkarList();
    if (this.currentIndex < azkarList.length - 1) {
      this.currentIndex++;
      this.currentCount = 0;
      this.updateUI();
      this.animateAzkarChange();
    } else {
      this.showCompletionMessage();
    }
  }

  previousAzkar() {
    if (this.currentIndex > 0) {
      this.currentIndex--;
      this.currentCount = 0;
      this.updateUI();
      this.animateAzkarChange();
    }
  }

  skipAzkar() {
    this.nextAzkar();
  }

  resetProgress() {
    this.currentIndex = 0;
    this.currentCount = 0;
    this.updateUI();
    this.animateAzkarChange();
  }

  updateUI() {
    const currentAzkar = this.getCurrentAzkar();
    const azkarList = this.getCurrentAzkarList();

    // Update azkar text
    document.getElementById('azkar-text').textContent = currentAzkar.text;

    // Update counter
    document.getElementById('count-display').textContent = `العدد: ${this.currentCount} / ${currentAzkar.count}`;

    // Update progress bar
    const progress = azkarList.length > 0 ? ((this.currentIndex + (this.currentCount / currentAzkar.count)) / azkarList.length) * 100 : 0;
    document.getElementById('progress-fill').style.width = `${progress}%`;
    document.getElementById('progress-text').textContent = `${this.currentIndex + 1} / ${azkarList.length}`;

    // Update button states
    document.getElementById('prev-btn').disabled = this.currentIndex === 0;
    document.getElementById('next-btn').disabled = this.currentIndex >= azkarList.length - 1;
  }

  animateAzkarChange() {
    const azkarElement = document.getElementById('azkar-text');
    azkarElement.classList.add('fade-out-element');
    
    setTimeout(() => {
      azkarElement.classList.remove('fade-out-element');
      azkarElement.classList.add('fade-in-element');
      
      setTimeout(() => {
        azkarElement.classList.remove('fade-in-element');
      }, 700);
    }, 300);
  }

  showCompletionMessage() {
    const categoryNames = {
      morning: 'أذكار الصباح',
      evening: 'أذكار المساء',
      sleep: 'أذكار النوم',
      custom: 'الأذكار المخصصة'
    };

    alert(`تم إنهاء ${categoryNames[this.currentCategory]} بحمد الله\nبارك الله فيك وتقبل منك`);
  }

  showShareModal() {
    const currentAzkar = this.getCurrentAzkar();
    const shareText = `${currentAzkar.text}\n\n${currentAzkar.source ? `المصدر: ${currentAzkar.source}` : ''}\n${currentAzkar.benefit ? `الفائدة: ${currentAzkar.benefit}` : ''}`;
    
    document.getElementById('share-text').textContent = 'مشاركة الذكر:';
    document.getElementById('share-textarea').value = shareText;
    this.showModal('share-modal');
  }

  showInfoModal() {
    const currentAzkar = this.getCurrentAzkar();
    const infoContent = document.getElementById('info-content');
    
    infoContent.innerHTML = `
      <div style="text-align: right; line-height: 1.8;">
        <h4>نص الذكر:</h4>
        <p style="background: var(--custom-azkar-bg); padding: 15px; border-radius: 8px; margin: 10px 0;">${currentAzkar.text}</p>
        
        <h4>العدد المطلوب:</h4>
        <p>${currentAzkar.count} مرة</p>
        
        ${currentAzkar.source ? `<h4>المصدر:</h4><p>${currentAzkar.source}</p>` : ''}
        
        ${currentAzkar.benefit ? `<h4>الفائدة:</h4><p>${currentAzkar.benefit}</p>` : ''}
      </div>
    `;
    
    this.showModal('info-modal');
  }

  showSettingsModal() {
    this.showModal('settings-modal');
  }

  showModal(modalId) {
    document.getElementById(modalId).classList.add('show');
  }

  hideModal(modalId) {
    document.getElementById(modalId).classList.remove('show');
  }

  hideAllModals() {
    document.querySelectorAll('.modal-overlay').forEach(modal => {
      modal.classList.remove('show');
    });
  }

  toggleFocusMode() {
    this.focusMode = !this.focusMode;
    document.body.classList.toggle('focus-mode', this.focusMode);
    
    const focusBtn = document.getElementById('focus-btn');
    focusBtn.innerHTML = this.focusMode ? '<i class="fas fa-eye-slash"></i>' : '<i class="fas fa-eye"></i>';
    focusBtn.title = this.focusMode ? 'إلغاء وضع التركيز' : 'وضع التركيز';
  }

  copyShareText() {
    const textarea = document.getElementById('share-textarea');
    textarea.select();
    document.execCommand('copy');
    
    const copyBtn = document.getElementById('copy-share');
    const originalText = copyBtn.textContent;
    copyBtn.textContent = 'تم النسخ!';
    setTimeout(() => {
      copyBtn.textContent = originalText;
    }, 2000);
  }

  shareWhatsApp() {
    const text = document.getElementById('share-textarea').value;
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  }

  addCustomAzkar() {
    const textInput = document.getElementById('custom-azkar-text');
    const countInput = document.getElementById('custom-azkar-count');
    
    const text = textInput.value.trim();
    const count = parseInt(countInput.value) || 1;
    
    if (text) {
      this.customAzkar.push({
        text: text,
        count: count,
        source: 'مخصص',
        benefit: 'ذكر مخصص'
      });
      
      this.saveCustomAzkar();
      this.updateCustomAzkarList();
      
      // Clear inputs
      textInput.value = '';
      countInput.value = '1';
      
      // Update UI if currently viewing custom azkar
      if (this.currentCategory === 'custom') {
        this.updateUI();
      }
    }
  }

  clearCustomAzkar() {
    if (confirm('هل أنت متأكد من حذف جميع الأذكار المخصصة؟')) {
      this.customAzkar = [];
      this.saveCustomAzkar();
      this.updateCustomAzkarList();
      
      if (this.currentCategory === 'custom') {
        this.currentIndex = 0;
        this.currentCount = 0;
        this.updateUI();
      }
    }
  }

  updateCustomAzkarList() {
    const list = document.getElementById('custom-azkar-list');
    list.innerHTML = '';
    
    this.customAzkar.forEach((azkar, index) => {
      const li = document.createElement('li');
      li.innerHTML = `
        <span>${azkar.text.substring(0, 50)}${azkar.text.length > 50 ? '...' : ''} (${azkar.count})</span>
        <div class="custom-azkar-actions">
          <button class="edit-btn" onclick="app.editCustomAzkar(${index})">تعديل</button>
          <button class="move-btn" onclick="app.moveCustomAzkar(${index}, ${index > 0 ? index - 1 : index + 1})">نقل</button>
          <button onclick="app.deleteCustomAzkar(${index})">حذف</button>
        </div>
      `;
      list.appendChild(li);
    });
  }

  editCustomAzkar(index) {
    const azkar = this.customAzkar[index];
    const newText = prompt('تعديل نص الذكر:', azkar.text);
    const newCount = prompt('تعديل العدد:', azkar.count);
    
    if (newText !== null && newText.trim()) {
      this.customAzkar[index].text = newText.trim();
      this.customAzkar[index].count = parseInt(newCount) || azkar.count;
      this.saveCustomAzkar();
      this.updateCustomAzkarList();
      
      if (this.currentCategory === 'custom') {
        this.updateUI();
      }
    }
  }

  moveCustomAzkar(fromIndex, toIndex) {
    if (toIndex >= 0 && toIndex < this.customAzkar.length && fromIndex !== toIndex) {
      const item = this.customAzkar.splice(fromIndex, 1)[0];
      this.customAzkar.splice(toIndex, 0, item);
      this.saveCustomAzkar();
      this.updateCustomAzkarList();
    }
  }

  deleteCustomAzkar(index) {
    if (confirm('هل أنت متأكد من حذف هذا الذكر؟')) {
      this.customAzkar.splice(index, 1);
      this.saveCustomAzkar();
      this.updateCustomAzkarList();
      
      if (this.currentCategory === 'custom') {
        if (this.currentIndex >= this.customAzkar.length) {
          this.currentIndex = Math.max(0, this.customAzkar.length - 1);
        }
        this.currentCount = 0;
        this.updateUI();
      }
    }
  }

  exportData() {
    const data = {
      settings: this.settings,
      customAzkar: this.customAzkar,
      exportDate: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `azkar-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    
    URL.revokeObjectURL(url);
  }

  importData(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        
        if (data.settings) {
          this.settings = { ...this.settings, ...data.settings };
          this.saveSettings();
          this.applySettings();
        }
        
        if (data.customAzkar) {
          this.customAzkar = data.customAzkar;
          this.saveCustomAzkar();
          this.updateCustomAzkarList();
        }
        
        alert('تم استيراد البيانات بنجاح');
      } catch (error) {
        alert('خطأ في استيراد البيانات');
        console.error('Import error:', error);
      }
    };
    
    reader.readAsText(file);
    event.target.value = ''; // Reset file input
  }

  playSound() {
    if (!this.settings.soundEnabled) return;
    
    // Create a simple beep sound using Web Audio API
    try {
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
    } catch (error) {
      console.log('Audio not supported');
    }
  }

  updateConnectionStatus() {
    this.isOnline = navigator.onLine;
    const statusElement = document.getElementById('connection-status');
    if (statusElement) {
      statusElement.textContent = this.isOnline ? 'متصل' : 'غير متصل';
      statusElement.style.color = this.isOnline ? 'var(--button-bg-main)' : 'var(--button-bg-skip)';
    }
  }

  hideLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    const appContainer = document.getElementById('app-container');
    
    setTimeout(() => {
      loadingScreen.style.opacity = '0';
      setTimeout(() => {
        loadingScreen.style.display = 'none';
        appContainer.style.display = 'block';
        appContainer.classList.add('fade-in-element');
      }, 500);
    }, 1000);
  }

  showError(message) {
    alert(message);
  }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  window.app = new AzkarApp();
});

// Export for global access
window.AzkarApp = AzkarApp;

