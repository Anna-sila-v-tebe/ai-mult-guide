document.addEventListener('DOMContentLoaded', () => {
  const lightbox = document.querySelector('.shot-lightbox');
  const lightboxImg = document.querySelector('.shot-lightbox-image');
  const closeBtn = document.querySelector('.shot-lightbox-close');
  const openButtons = document.querySelectorAll('.shot-button');

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.setAttribute('hidden', 'hidden');
    document.body.style.overflow = '';
  };

  openButtons.forEach((button) => {
    button.addEventListener('click', () => {
      if (!lightbox || !lightboxImg) return;
      const full = button.getAttribute('data-full');
      const img = button.querySelector('img');
      lightboxImg.src = full || '';
      lightboxImg.alt = img ? img.alt : 'Увеличенный скриншот';
      lightbox.removeAttribute('hidden');
      document.body.style.overflow = 'hidden';
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeLightbox();
  });
});
