// Quran Player Module
class QuranPlayer {
  constructor() {
    this.currentReciter = 'ar.alafasy';
    this.currentSurah = 1;
    this.isPlaying = false;
    this.isContinuous = false;
    this.showMushaf = false;
    this.audioElement = null;
    
    // Reciter data
    this.reciters = {
      'ar.alafasy': {
        name: 'مشاري راشد العفاسي',
        baseUrl: 'https://cdn.islamic.network/quran/audio/128/ar.alafasy'
      },
      'ar.abdulbasitmurattal': {
        name: 'عبد الباسط عبد الصمد المرتل',
        baseUrl: 'https://cdn.islamic.network/quran/audio/128/ar.abdulbasitmurattal'
      },
      'ar.abdurrahmaansudais': {
        name: 'عبدالرحمن السديس',
        baseUrl: 'https://cdn.islamic.network/quran/audio/128/ar.abdurrahmaansudais'
      },
      'ar.mahermuaiqly': {
        name: 'ماهر المعيقلي',
        baseUrl: 'https://cdn.islamic.network/quran/audio/128/ar.mahermuaiqly'
      },
      'ar.minshawi': {
        name: 'محمد صديق المنشاوي',
        baseUrl: 'https://cdn.islamic.network/quran/audio/128/ar.minshawi'
      },
      'ar.husary': {
        name: 'محمود خليل الحصري',
        baseUrl: 'https://cdn.islamic.network/quran/audio/128/ar.husary'
      }
    };

    // Surah names
    this.surahs = [
      { number: 1, name: 'الفاتحة', ayahs: 7 },
      { number: 2, name: 'البقرة', ayahs: 286 },
      { number: 3, name: 'آل عمران', ayahs: 200 },
      { number: 4, name: 'النساء', ayahs: 176 },
      { number: 5, name: 'المائدة', ayahs: 120 },
      { number: 6, name: 'الأنعام', ayahs: 165 },
      { number: 7, name: 'الأعراف', ayahs: 206 },
      { number: 8, name: 'الأنفال', ayahs: 75 },
      { number: 9, name: 'التوبة', ayahs: 129 },
      { number: 10, name: 'يونس', ayahs: 109 },
      { number: 11, name: 'هود', ayahs: 123 },
      { number: 12, name: 'يوسف', ayahs: 111 },
      { number: 13, name: 'الرعد', ayahs: 43 },
      { number: 14, name: 'إبراهيم', ayahs: 52 },
      { number: 15, name: 'الحجر', ayahs: 99 },
      { number: 16, name: 'النحل', ayahs: 128 },
      { number: 17, name: 'الإسراء', ayahs: 111 },
      { number: 18, name: 'الكهف', ayahs: 110 },
      { number: 19, name: 'مريم', ayahs: 98 },
      { number: 20, name: 'طه', ayahs: 135 },
      { number: 21, name: 'الأنبياء', ayahs: 112 },
      { number: 22, name: 'الحج', ayahs: 78 },
      { number: 23, name: 'المؤمنون', ayahs: 118 },
      { number: 24, name: 'النور', ayahs: 64 },
      { number: 25, name: 'الفرقان', ayahs: 77 },
      { number: 26, name: 'الشعراء', ayahs: 227 },
      { number: 27, name: 'النمل', ayahs: 93 },
      { number: 28, name: 'القصص', ayahs: 88 },
      { number: 29, name: 'العنكبوت', ayahs: 69 },
      { number: 30, name: 'الروم', ayahs: 60 }
    ];
  }

  // Initialize the Quran player
  init() {
    this.audioElement = document.getElementById('quran-audio');
    if (!this.audioElement) {
      console.error('Audio element not found');
      return;
    }

    this.setupEventListeners();
    this.updatePlayerInfo();
  }

  // Setup event listeners
  setupEventListeners() {
    // Reciter selection
    const reciterSelect = document.getElementById('reciter-select');
    if (reciterSelect) {
      reciterSelect.addEventListener('change', (e) => {
        this.currentReciter = e.target.value;
        this.updatePlayerInfo();
        this.loadCurrentSurah();
      });
    }

    // Surah selection
    const surahSelect = document.getElementById('surah-select');
    if (surahSelect) {
      surahSelect.addEventListener('change', (e) => {
        this.currentSurah = parseInt(e.target.value);
        this.updatePlayerInfo();
        this.loadCurrentSurah();
      });
    }

    // Playback mode
    const playbackModes = document.querySelectorAll('input[name="playback-mode"]');
    playbackModes.forEach(radio => {
      radio.addEventListener('change', (e) => {
        this.isContinuous = e.target.value === 'continuous';
      });
    });

    // Show Mushaf checkbox
    const showMushafCheckbox = document.getElementById('show-mushaf');
    if (showMushafCheckbox) {
      showMushafCheckbox.addEventListener('change', (e) => {
        this.showMushaf = e.target.checked;
        this.toggleMushafDisplay();
      });
    }

    // Audio element events
    if (this.audioElement) {
      this.audioElement.addEventListener('ended', () => {
        this.onAudioEnded();
      });

      this.audioElement.addEventListener('loadstart', () => {
        console.log('Loading audio...');
      });

      this.audioElement.addEventListener('canplay', () => {
        console.log('Audio ready to play');
      });

      this.audioElement.addEventListener('error', (e) => {
        console.error('Audio error:', e);
        this.handleAudioError();
      });

      this.audioElement.addEventListener('play', () => {
        this.isPlaying = true;
      });

      this.audioElement.addEventListener('pause', () => {
        this.isPlaying = false;
      });
    }
  }

  // Load current surah
  loadCurrentSurah() {
    if (!this.audioElement) return;

    const reciter = this.reciters[this.currentReciter];
    if (!reciter) {
      console.error('Reciter not found:', this.currentReciter);
      return;
    }

    // Format surah number with leading zeros
    const surahNumber = this.currentSurah.toString().padStart(3, '0');
    const audioUrl = `${reciter.baseUrl}/${surahNumber}.mp3`;

    console.log('Loading audio:', audioUrl);

    // Set audio source
    this.audioElement.src = audioUrl;
    this.audioElement.load();

    // Update player info
    this.updatePlayerInfo();
  }

  // Update player info display
  updatePlayerInfo() {
    const currentReciterElement = document.getElementById('current-reciter');
    const currentSurahElement = document.getElementById('current-surah');

    if (currentReciterElement) {
      const reciter = this.reciters[this.currentReciter];
      currentReciterElement.textContent = reciter ? reciter.name : 'غير محدد';
    }

    if (currentSurahElement) {
      const surah = this.surahs.find(s => s.number === this.currentSurah);
      currentSurahElement.textContent = surah ? `${surah.number}. ${surah.name}` : 'غير محدد';
    }
  }

  // Handle audio ended
  onAudioEnded() {
    if (this.isContinuous && this.currentSurah < 30) {
      // Play next surah
      this.currentSurah++;
      this.updateSurahSelect();
      this.loadCurrentSurah();
      
      // Auto-play next surah after a short delay
      setTimeout(() => {
        if (this.audioElement) {
          this.audioElement.play().catch(error => {
            console.error('Auto-play failed:', error);
          });
        }
      }, 1000);
    }
  }

  // Update surah select dropdown
  updateSurahSelect() {
    const surahSelect = document.getElementById('surah-select');
    if (surahSelect) {
      surahSelect.value = this.currentSurah.toString();
    }
  }

  // Handle audio error
  handleAudioError() {
    console.error('Failed to load audio for current selection');
    
    // Try alternative URL format
    const reciter = this.reciters[this.currentReciter];
    if (reciter) {
      const surahNumber = this.currentSurah.toString();
      const alternativeUrl = `${reciter.baseUrl}/${surahNumber}.mp3`;
      
      if (this.audioElement.src !== alternativeUrl) {
        console.log('Trying alternative URL:', alternativeUrl);
        this.audioElement.src = alternativeUrl;
        this.audioElement.load();
        return;
      }
    }

    // Show error message
    alert('خطأ في تحميل التلاوة. يرجى المحاولة مرة أخرى أو اختيار قارئ آخر.');
  }

  // Toggle Mushaf display
  toggleMushafDisplay() {
    const mushafDisplay = document.getElementById('mushaf-display');
    if (mushafDisplay) {
      mushafDisplay.style.display = this.showMushaf ? 'block' : 'none';
      
      if (this.showMushaf) {
        this.loadMushafPage();
      }
    }
  }

  // Load Mushaf page (placeholder implementation)
  loadMushafPage() {
    const mushafImg = document.getElementById('mushaf-page-img');
    if (mushafImg) {
      // This is a placeholder - in a real implementation, you would load the actual Mushaf page
      mushafImg.src = `https://via.placeholder.com/400x600/f0f0f0/333333?text=صفحة+المصحف+${this.currentSurah}`;
      mushafImg.alt = `صفحة المصحف - سورة ${this.getSurahName(this.currentSurah)}`;
    }
  }

  // Get surah name by number
  getSurahName(surahNumber) {
    const surah = this.surahs.find(s => s.number === surahNumber);
    return surah ? surah.name : 'غير معروف';
  }

  // Play current surah
  play() {
    if (this.audioElement) {
      this.audioElement.play().catch(error => {
        console.error('Play failed:', error);
        this.handleAudioError();
      });
    }
  }

  // Pause current surah
  pause() {
    if (this.audioElement) {
      this.audioElement.pause();
    }
  }

  // Stop current surah
  stop() {
    if (this.audioElement) {
      this.audioElement.pause();
      this.audioElement.currentTime = 0;
    }
  }

  // Set volume
  setVolume(volume) {
    if (this.audioElement) {
      this.audioElement.volume = Math.max(0, Math.min(1, volume));
    }
  }

  // Get current playing status
  isCurrentlyPlaying() {
    return this.isPlaying;
  }

  // Set reciter
  setReciter(reciterId) {
    if (this.reciters[reciterId]) {
      this.currentReciter = reciterId;
      const reciterSelect = document.getElementById('reciter-select');
      if (reciterSelect) {
        reciterSelect.value = reciterId;
      }
      this.updatePlayerInfo();
      this.loadCurrentSurah();
    }
  }

  // Set surah
  setSurah(surahNumber) {
    if (surahNumber >= 1 && surahNumber <= 30) {
      this.currentSurah = surahNumber;
      this.updateSurahSelect();
      this.updatePlayerInfo();
      this.loadCurrentSurah();
    }
  }

  // Get available reciters
  getReciters() {
    return this.reciters;
  }

  // Get available surahs
  getSurahs() {
    return this.surahs;
  }
}

// Export for use in main app
if (typeof module !== 'undefined' && module.exports) {
  module.exports = QuranPlayer;
} else {
  window.QuranPlayer = QuranPlayer;
}

