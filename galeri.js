const cards = document.querySelectorAll('.galeri-card');

const initGallery = () => {
  const cardArray = [...cards];

  cardArray.forEach((card) => {
    card.addEventListener('mouseenter', () => {
      card.classList.add('efek-hover');
    });

    card.addEventListener('mouseleave', () => {
      card.classList.remove('efek-hover');
    });

    card.addEventListener('click', (e) => {
      e.preventDefault();
      const { classList } = card;
      classList.toggle('tampil-caption');
    });
  });
};

document.addEventListener('DOMContentLoaded', initGallery);