/******************************
 * LANGUAGE SWITCH
 ******************************/
let currentLang = "de";

const langBtn = document.getElementById("langBtn");

if (langBtn) {
  langBtn.addEventListener("click", function () {
    currentLang = currentLang === "de" ? "en" : "de";
    this.innerText = currentLang.toUpperCase();

    document.querySelectorAll("[data-de]").forEach(function (el) {
      el.innerText = el.getAttribute("data-" + currentLang);
    });
  });
}


/******************************
 * MENU TABS (OLD HTML SUPPORT)
 ******************************/
function showMenu(category) {
  document.querySelectorAll(".menu-category").forEach(function (el) {
    el.classList.remove("active");
  });

  document.querySelectorAll(".tab").forEach(function (el) {
    el.classList.remove("active");
  });

  document.getElementById(category).classList.add("active");

  if (event && event.target) {
    event.target.classList.add("active");
  }
}


/******************************
 * HERO SLIDER
 ******************************/
let slides = document.querySelectorAll(".slide");
let currentSlide = 0;

if (slides.length > 0) {
  setInterval(function () {
    slides[currentSlide].classList.remove("active");

    currentSlide = (currentSlide + 1) % slides.length;

    slides[currentSlide].classList.add("active");
  }, 5000);
}


/******************************
 * GALLERY
 ******************************/
let galleryPage = 0;
const galleryPerPage = 4;

function showGalleryPage() {
  const images = document.querySelectorAll("#galleryGrid img");

  if (images.length === 0) return;

  images.forEach(function (img, index) {
    if (
      index >= galleryPage * galleryPerPage &&
      index < (galleryPage + 1) * galleryPerPage
    ) {
      img.style.display = "block";
    } else {
      img.style.display = "none";
    }
  });
}

function nextGallery() {
  const images = document.querySelectorAll("#galleryGrid img");

  if (images.length === 0) return;

  const maxPage = Math.ceil(images.length / galleryPerPage) - 1;

  if (galleryPage < maxPage) {
    galleryPage++;
    showGalleryPage();
  }
}

function prevGallery() {
  if (galleryPage > 0) {
    galleryPage--;
    showGalleryPage();
  }
}


/******************************
 * INIT
 ******************************/
document.addEventListener("DOMContentLoaded", function () {
  showGalleryPage();

  setInterval(nextGallery, 5000);
});




