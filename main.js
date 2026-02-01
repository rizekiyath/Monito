//  code pour le hamburger

const hamburger = document.getElementById('hamburger')
const mobileMenu = document.getElementById('mobileMenu')

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden')
})

// code pour carrousel
  const images = [
    "src/assets/images/image 2 (4).png",
    "src/assets/images/image 3 (3).png",
    "src/assets/images/image 5.png",
    "src/assets/images/image 6 (2).png",
    "src/assets/images/image 7 (1).png",
    "src/assets/images/image 8 (1).png"
  ];

  let currentIndex = 0;
  const mainImage = document.getElementById("mainImage");
  const thumbs = document.querySelectorAll(".thumb");

  function updateActiveThumb() {
    thumbs.forEach((thumb, index) => {
      thumb.classList.toggle("border-yellow-400", index === currentIndex);
      thumb.classList.toggle("border-transparent", index !== currentIndex);
    });
  }

  function setImage(index) {
    currentIndex = index;
    mainImage.src = images[currentIndex];
    updateActiveThumb();
  }

  function nextImage() {
    currentIndex = (currentIndex + 1) % images.length;
    mainImage.src = images[currentIndex];
    updateActiveThumb();
  }

  function prevImage() {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    mainImage.src = images[currentIndex];
    updateActiveThumb();
  }

  // Initialisation au chargement
  updateActiveThumb();