const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav-links');
const pageLoader = document.getElementById('pageLoader');
const revealElements = document.querySelectorAll('.fade-in-up');

const toggleNav = () => {
  navLinks?.classList.toggle('open');
};

const closeNav = () => {
  navLinks?.classList.remove('open');
};

const revealOnScroll = () => {
  revealElements.forEach((item) => {
    const rect = item.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      item.classList.add('visible');
    }
  });
};

navToggle?.addEventListener('click', toggleNav);
navLinks?.querySelectorAll('a')?.forEach((link) => link.addEventListener('click', closeNav));

window.addEventListener('scroll', () => {
  closeNav();
  revealOnScroll();
});

window.addEventListener('load', () => {
  revealOnScroll();
  if (pageLoader) {
    setTimeout(() => {
      pageLoader.style.opacity = '0';
      pageLoader.style.pointerEvents = 'none';
    }, 400);
    setTimeout(() => {
      pageLoader.style.display = 'none';
    }, 800);
  }
});
