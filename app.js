new Vue({
  el: '#app',
  data: {
    photos: [
      { src: 'https://picsum.photos/id/100/300/300', alt: 'Прогулка', caption: '🌟 Первый снег', rotation: -3 },
      { src: 'https://picsum.photos/id/101/300/300', alt: 'Закат', caption: '🌅 Наш закат', rotation: 4 },
      { src: 'https://picsum.photos/id/102/300/300', alt: 'Цветы', caption: '🌸 Твои любимые', rotation: -2 },
      { src: 'https://picsum.photos/id/103/300/300', alt: 'Кофе', caption: '☕ Утро вдвоём', rotation: 5 },
      { src: 'https://picsum.photos/id/104/300/300', alt: 'Речка', caption: '💧 Лето', rotation: -4 },
      { src: 'https://picsum.photos/id/106/300/300', alt: 'Книги', caption: '📖 Читаем вместе', rotation: 2 }
    ],
    poems: [
      `В тишине ночной я вижу свет,
Твой образ нежный — мой талисман.
В каждом вздохе твой слышу ответ,
Как в бурю мая верный фонтан.`,

      `Твои глаза — океан без дна,
В них утопаю с головой.
Ты для меня одна нужна,
Будь всегда рядом со мной.`,

      `За окном шумит листва,
В моём сердце лишь ты.
Твои нежные слова
Исполняют мечты.`
    ],
    currentPoemIndex: 0,
    // Для модалки
    modalImageSrc: '',
    modalCaption: '',
    modalInstance: null,
    fortuneRevealed: false,
    fortunes: [
      '💖 Ты — моя вселенная',
      '✨ Сегодня будет особенным',
      '🌸 Твоя улыбка — лучшее украшение',
      '🌙 Луна завидует твоей красоте',
      '🍀 Счастье уже рядом',
      '🎵 Твой смех — моя любимая песня'
    ],
    currentFortune: ''
  },
  computed: {
    currentPoemLines() {
      return this.poems[this.currentPoemIndex].split('\n');
    }
  },
  methods: {
    nextPoem() {
      if (this.currentPoemIndex < this.poems.length - 1) {
        this.currentPoemIndex++;
      }
    },
    prevPoem() {
      if (this.currentPoemIndex > 0) {
        this.currentPoemIndex--;
      }
    },
    openPhoto(photo) {
      this.modalImageSrc = photo.src;
      this.modalCaption = photo.caption;
      if (!this.modalInstance) {
        const modalEl = document.getElementById('photoModal');
        this.modalInstance = new bootstrap.Modal(modalEl);
      }
      this.modalInstance.show();
    },
    revealFortune() {
      const random = Math.floor(Math.random() * this.fortunes.length);
      this.currentFortune = this.fortunes[random];
      this.fortuneRevealed = true;
    },
    resetFortune() {
      this.fortuneRevealed = false;
      this.currentFortune = '';
    }
  },
  mounted() {
    const modalEl = document.getElementById('photoModal');
    if (modalEl) {
      this.modalInstance = new bootstrap.Modal(modalEl);
    }
  }
});