// Quran Player Module
class QuranPlayer {
  constructor() {
    this.currentReciter = 'ar.alafasy'; // Default to Mishary Al-Afasy
    this.currentSurah = 1; // Default to Al-Fatiha
    this.isPlaying = false;
    this.isContinuous = false;
    this.showMushaf = false;
    this.audioElement = null;
    this.currentAyah = 1;
    
    // Available reciters from AlQuran.cloud API
    this.reciters = {
      'ar.alafasy': {
        name: 'مشاري راشد العفاسي',
        englishName: 'Mishary Rashid Al-Afasy'
      },
      'ar.abdulbasitmurattal': {
        name: 'عبد الباسط عبد الصمد المرتل',
        englishName: 'Abdul Basit (Murattal)'
      },
      'ar.abdurrahmaansudais': {
        name: 'عبدالرحمن السديس',
        englishName: 'Abdurrahmaan As-Sudais'
      },
      'ar.mahermuaiqly': {
        name: 'ماهر المعيقلي',
        englishName: 'Maher Al Muaiqly'
      },
      'ar.minshawi': {
        name: 'محمد صديق المنشاوي',
        englishName: 'Muhammad Siddiq Al-Minshawi'
      },
      'ar.husary': {
        name: 'محمود خليل الحصري',
        englishName: 'Mahmoud Khalil Al-Husary'
      }
    };

    // Surah names
    this.surahs = [
      { number: 1, name: 'الفاتحة', englishName: 'Al-Fatiha', ayahs: 7 },
      { number: 2, name: 'البقرة', englishName: 'Al-Baqarah', ayahs: 286 },
      { number: 3, name: 'آل عمران', englishName: 'Aal-E-Imran', ayahs: 200 },
      { number: 4, name: 'النساء', englishName: 'An-Nisa', ayahs: 176 },
      { number: 5, name: 'المائدة', englishName: 'Al-Maidah', ayahs: 120 },
      { number: 6, name: 'الأنعام', englishName: 'Al-Anaam', ayahs: 165 },
      { number: 7, name: 'الأعراف', englishName: 'Al-Araf', ayahs: 206 },
      { number: 8, name: 'الأنفال', englishName: 'Al-Anfal', ayahs: 75 },
      { number: 9, name: 'التوبة', englishName: 'At-Tawbah', ayahs: 129 },
      { number: 10, name: 'يونس', englishName: 'Yunus', ayahs: 109 },
      { number: 11, name: 'هود', englishName: 'Hud', ayahs: 123 },
      { number: 12, name: 'يوسف', englishName: 'Yusuf', ayahs: 111 },
      { number: 13, name: 'الرعد', englishName: 'Ar-Rad', ayahs: 43 },
      { number: 14, name: 'إبراهيم', englishName: 'Ibrahim', ayahs: 52 },
      { number: 15, name: 'الحجر', englishName: 'Al-Hijr', ayahs: 99 },
      { number: 16, name: 'النحل', englishName: 'An-Nahl', ayahs: 128 },
      { number: 17, name: 'الإسراء', englishName: 'Al-Isra', ayahs: 111 },
      { number: 18, name: 'الكهف', englishName: 'Al-Kahf', ayahs: 110 },
      { number: 19, name: 'مريم', englishName: 'Maryam', ayahs: 98 },
      { number: 20, name: 'طه', englishName: 'Taha', ayahs: 135 },
      { number: 21, name: 'الأنبياء', englishName: 'Al-Anbiya', ayahs: 112 },
      { number: 22, name: 'الحج', englishName: 'Al-Hajj', ayahs: 78 },
      { number: 23, name: 'المؤمنون', englishName: 'Al-Muminun', ayahs: 118 },
      { number: 24, name: 'النور', englishName: 'An-Nur', ayahs: 64 },
      { number: 25, name: 'الفرقان', englishName: 'Al-Furqan', ayahs: 77 },
      { number: 26, name: 'الشعراء', englishName: 'Ash-Shuara', ayahs: 227 },
      { number: 27, name: 'النمل', englishName: 'An-Naml', ayahs: 93 },
      { number: 28, name: 'القصص', englishName: 'Al-Qasas', ayahs: 88 },
      { number: 29, name: 'العنكبوت', englishName: 'Al-Ankabut', ayahs: 69 },
      { number: 30, name: 'الروم', englishName: 'Ar-Rum', ayahs: 60 }
      // Add more surahs as needed
    ];
  }

  // Initialize the player
  init() {
    this.audioElement = document.getElementById('quran-audio');
    if (this.audioElement) {
      this.setupEventListeners();
      this.populateSelectors();
    }
  }

  // Setup event listeners for audio element
  setupEventListeners() {
    this.audioElement.addEventListener('ended', () => {
      if (this.isContinuous) {
        this.playNext();
      }
    });

    this.audioElement.addEventListener('timeupdate', () => {
      if (this.showMushaf) {
        this.updateMushafHighlight();
      }
    });

    this.audioElement.addEventListener('loadstart', () => {
      this.updatePlayerInfo();
    });

    this.audioElement.addEventListener('error', (e) => {
      console.error('Audio error:', e);
      this.showError('خطأ في تحميل الملف الصوتي');
    });
  }

  // Populate reciter and surah selectors
  populateSelectors() {
    const reciterSelect = document.getElementById('reciter-select');
    const surahSelect = document.getElementById('surah-select');

    if (reciterSelect) {
      reciterSelect.innerHTML = '';
      Object.keys(this.reciters).forEach(key => {
        const option = document.createElement('option');
        option.value = key;
        option.textContent = this.reciters[key].name;
        reciterSelect.appendChild(option);
      });
      reciterSelect.value = this.currentReciter;
    }

    if (surahSelect) {
      surahSelect.innerHTML = '';
      this.surahs.forEach(surah => {
        const option = document.createElement('option');
        option.value = surah.number;
        option.textContent = `${surah.number}. ${surah.name}`;
        surahSelect.appendChild(option);
      });
      surahSelect.value = this.currentSurah;
    }
  }

  // Get audio URL for a specific surah and reciter
  getAudioUrl(surahNumber, reciter) {
    // Using AlQuran.cloud API for audio
    return `https://cdn.alquran.cloud/media/audio/ayah/${reciter}/${surahNumber}`;
  }

  // Play a specific surah
  async playSurah(surahNumber, reciter = null) {
    try {
      const selectedReciter = reciter || this.currentReciter;
      this.currentSurah = surahNumber;
      this.currentReciter = selectedReciter;

      // Get surah audio URL
      const audioUrl = `https://cdn.alquran.cloud/media/audio/surah/${selectedReciter}/${surahNumber}`;
      
      this.audioElement.src = audioUrl;
      this.audioElement.load();
      
      await this.audioElement.play();
      this.isPlaying = true;
      this.updatePlayerInfo();
      
      if (this.showMushaf) {
        this.loadMushafPage(surahNumber);
      }

    } catch (error) {
      console.error('Error playing surah:', error);
      this.showError('خطأ في تشغيل السورة');
    }
  }

  // Play next surah (for continuous mode)
  playNext() {
    const nextSurah = this.currentSurah + 1;
    if (nextSurah <= this.surahs.length) {
      this.playSurah(nextSurah);
    } else {
      // End of Quran, stop playing
      this.stop();
    }
  }

  // Stop playback
  stop() {
    if (this.audioElement) {
      this.audioElement.pause();
      this.audioElement.currentTime = 0;
    }
    this.isPlaying = false;
    this.updatePlayerInfo();
  }

  // Pause playback
  pause() {
    if (this.audioElement) {
      this.audioElement.pause();
    }
    this.isPlaying = false;
  }

  // Resume playback
  resume() {
    if (this.audioElement) {
      this.audioElement.play();
    }
    this.isPlaying = true;
  }

  // Set continuous playback mode
  setContinuousMode(enabled) {
    this.isContinuous = enabled;
  }

  // Set mushaf display mode
  setMushafMode(enabled) {
    this.showMushaf = enabled;
    const mushafDisplay = document.getElementById('mushaf-display');
    
    if (mushafDisplay) {
      mushafDisplay.style.display = enabled ? 'block' : 'none';
      
      if (enabled && this.currentSurah) {
        this.loadMushafPage(this.currentSurah);
      }
    }
  }

  // Load mushaf page for a surah
  async loadMushafPage(surahNumber) {
    try {
      // For demonstration, we'll use a placeholder image
      // In a real implementation, you would load actual mushaf pages
      const mushafImg = document.getElementById('mushaf-page-img');
      if (mushafImg) {
        // Placeholder mushaf page URL
        mushafImg.src = `https://via.placeholder.com/600x800/f8f9fa/333?text=صفحة+المصحف+سورة+${surahNumber}`;
        mushafImg.alt = `صفحة المصحف - سورة ${this.getSurahName(surahNumber)}`;
      }
    } catch (error) {
      console.error('Error loading mushaf page:', error);
    }
  }

  // Update mushaf highlighting (synchronized with audio)
  updateMushafHighlight() {
    // This would implement verse highlighting based on audio timing
    // For now, it's a placeholder
    const highlights = document.getElementById('verse-highlights');
    if (highlights && this.audioElement) {
      const progress = this.audioElement.currentTime / this.audioElement.duration;
      // Update highlighting based on progress
    }
  }

  // Update player information display
  updatePlayerInfo() {
    const currentSurahElement = document.getElementById('current-surah');
    const currentReciterElement = document.getElementById('current-reciter');

    if (currentSurahElement) {
      const surahName = this.getSurahName(this.currentSurah);
      currentSurahElement.textContent = surahName || 'لم يتم اختيار سورة';
    }

    if (currentReciterElement) {
      const reciterName = this.reciters[this.currentReciter]?.name || 'لم يتم اختيار قارئ';
      currentReciterElement.textContent = reciterName;
    }
  }

  // Get surah name by number
  getSurahName(surahNumber) {
    const surah = this.surahs.find(s => s.number === surahNumber);
    return surah ? surah.name : null;
  }

  // Show error message
  showError(message) {
    // Create a simple error notification
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-notification';
    errorDiv.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: #ef4444;
      color: white;
      padding: 15px 20px;
      border-radius: 8px;
      z-index: 10000;
      font-family: inherit;
      box-shadow: 0 4px 12px rgba(0,0,0,0.3);
    `;
    errorDiv.textContent = message;
    
    document.body.appendChild(errorDiv);
    
    setTimeout(() => {
      if (document.body.contains(errorDiv)) {
        document.body.removeChild(errorDiv);
      }
    }, 5000);
  }

  // Get current playback state
  getState() {
    return {
      isPlaying: this.isPlaying,
      currentSurah: this.currentSurah,
      currentReciter: this.currentReciter,
      isContinuous: this.isContinuous,
      showMushaf: this.showMushaf,
      currentTime: this.audioElement?.currentTime || 0,
      duration: this.audioElement?.duration || 0
    };
  }

  // Set reciter
  setReciter(reciterId) {
    if (this.reciters[reciterId]) {
      this.currentReciter = reciterId;
      this.updatePlayerInfo();
    }
  }

  // Set surah
  setSurah(surahNumber) {
    const surah = this.surahs.find(s => s.number === parseInt(surahNumber));
    if (surah) {
      this.currentSurah = surah.number;
      this.updatePlayerInfo();
    }
  }
}

// Export for use in main app
if (typeof module !== 'undefined' && module.exports) {
  module.exports = QuranPlayer;
} else {
  window.QuranPlayer = QuranPlayer;
}

