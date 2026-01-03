class TestimonialsCarousel extends HTMLElement {
  constructor() {
    super();
    this.carousel = this.querySelector('[data-carousel]');
    if (!this.carousel) return;
    
    this.track = this.carousel.querySelector('.testimonials-track');
    this.dots = this.carousel.querySelectorAll('.testimonial-dot');
    this.slides = this.carousel.querySelectorAll('.testimonial-slide');
    
    this.currentIndex = 0;
    this.init();
  }

  init() {
    if (this.slides.length <= 1) return;
    
    this.dots.forEach((dot, index) => {
      dot.addEventListener('click', () => this.goToSlide(index));
    });
    
    // Auto-play
    this.startAutoPlay();
  }

  goToSlide(index) {
    this.currentIndex = index;
    this.updateCarousel();
  }

  updateCarousel() {
    const translateX = -this.currentIndex * 100;
    this.track.style.transform = `translateX(${translateX}%)`;
    
    this.dots.forEach((dot, index) => {
      if (index === this.currentIndex) {
        dot.classList.add('bg-primary', 'w-8');
        dot.classList.remove('bg-secondary', 'w-2');
      } else {
        dot.classList.remove('bg-primary', 'w-8');
        dot.classList.add('bg-secondary', 'w-2');
      }
    });
  }

  nextSlide() {
    this.currentIndex = (this.currentIndex + 1) % this.slides.length;
    this.updateCarousel();
  }

  startAutoPlay() {
    setInterval(() => {
      this.nextSlide();
    }, 5000);
  }
}

customElements.define('testimonials-carousel', TestimonialsCarousel);

