document.addEventListener('DOMContentLoaded', () => {
  const clouds = document.querySelectorAll('.cloud');
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    clouds.forEach((cloud, idx) => {
      const speed = 0.05 + idx * 0.02;
      cloud.style.transform = `translateX(${scrolled * speed}px)`;
    });
  });

  const ball = document.querySelector('.crystal-ball');
  if (ball) {
    ball.addEventListener('click', (e) => {
    });
  }
});