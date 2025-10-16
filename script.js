window.addEventListener("load", () => {
    const loader = document.getElementById("loader");
    
    setTimeout(() => {
      loader.classList.add("hide");
    }, 1000); 
  });



   const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');

  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('show');
  });




  const slides = document.querySelector('.slides');
const dotsContainer = document.querySelector('.dots');
const totalCards = document.querySelectorAll('.card').length;
let index = 0;
let visibleCards = window.innerWidth < 600 ? 1 : (window.innerWidth < 992 ? 2 : 3);
const totalSlides = Math.ceil(totalCards / visibleCards);

for (let i = 0; i < totalSlides; i++) {
  const dot = document.createElement('button');
  if (i === 0) dot.classList.add('active');
  dot.addEventListener('click', () => goToSlide(i));
  dotsContainer.appendChild(dot);
}

function goToSlide(i) {
  index = i;
  slides.style.transform = `translateX(-${i * 100}%)`;
  updateDots();
}

function updateDots() {
  document.querySelectorAll('.dots button').forEach((dot, i) => {
    dot.classList.toggle('active', i === index);
  });
}

function autoSlide() {
  index = (index + 1) % totalSlides;
  goToSlide(index);
}



