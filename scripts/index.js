/* =========================
   MOBILE MENU
========================= */

const isMobile = window.innerWidth <= 800;
const menuToggle = document.getElementById("menu-toggle");
const mobileMenu = document.getElementById("mobile-menu");
const closeMenu = document.getElementById("close-menu");
const overlay = document.getElementById("overlay");

menuToggle?.addEventListener("click", () => {
  mobileMenu.classList.add("active");
  overlay.classList.add("active");
});

function closeNav() {
  mobileMenu.classList.remove("active");
  overlay.classList.remove("active");
}

closeMenu?.addEventListener("click", closeNav);
overlay?.addEventListener("click", closeNav);


/* =========================
   HOME INITIALISATION
========================= */

let slider;
let slides = [];
let dots = [];
let currentSlide = 0;
let autoSlide;

initHome();

function initHome() {
  fetch("json/index.json")
    .then(res => res.json())
    .then(data => {
      
      loadHero(data.hero);
      loadCategories(data.categories);
      loadBestSellers(data.bestSellers);

    })
    .catch(err => console.error(err));

  }


/* =========================
          HERO 
========================= */

function loadHero(slideData) {

  slider = document.getElementById("hero-slider");

  buildHero(slideData);

  slides = document.querySelectorAll(".slide");
  dots = document.querySelectorAll(".dot");

  if (slides.length > 0) {
    showSlide(0);
    startAutoSlide();
  } 

}

function buildHero(slideData) {

  const dotsContainer = document.querySelector(".slider-dots");
  

  slideData.forEach((slide, index) => {
    
    const config = isMobile ? slide.mobile : slide.desktop;

    const div = document.createElement("div");
    div.classList.add("slide");

    div.innerHTML = `
      <img
      src="${slide.image}"
      alt="${slide.tag}"
      style="
        object-position:${config.objectPosition};
        transform:scale(${config.zoom}) scaleX(${config.flip ? -1 : 1});
      "
      >

      <div
  class="slide-content"
  style="
    text-align: ${slide.textAlign || "left"};
    left: ${slide.textAlign === "right"
      ? "auto"
      : slide.textAlign === "center"
      ? "50%"
      : "8%"};

    right: ${slide.textAlign === "right"
      ? "8%"
      : "auto"};

    transform: ${
      slide.textAlign === "center"
        ? "translate(-50%, -50%)"
        : "translateY(-50%)"
    };
  "
>
        <span>${slide.tag}</span>
        <h2>${slide.title}</h2>

        <div
  class="hero-buttons"
  style="
    justify-content: ${
      slide.textAlign === "right"
        ? "flex-end"
        : slide.textAlign === "center"
        ? "center"
        : "flex-start"
    };
  "
>

          ${slide.buttons.map(btn =>
            `<a href="${btn.link}">${btn.text}</a>`
          ).join("")}
        </div>
      </div>
    `;

    slider.insertBefore(div, slider.querySelector(".prev"));

    const dot = document.createElement("span");
    dot.classList.add("dot");
    if (index === 0) dot.classList.add("active");
    dot.dataset.slide = index;

    dot.addEventListener("click", () => {
      currentSlide = index;
      showSlide(currentSlide);
      resetAutoSlide();
    });

    dotsContainer.appendChild(dot);
  });
}



/* =========================
      SLIDER CONTROLS 
========================= */

function showSlide(index) {

  if (!slides.length || !slides[index]) return;

  slides.forEach(s => 
    s.classList.remove("active")
  );

  dots.forEach(d =>
    d.classList.remove("active")
  );

  slides[index].classList.add("active");
  dots[index].classList.add("active");

  currentSlide = index;
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}

function prevSlide() {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  showSlide(currentSlide);
}

function startAutoSlide() {
  autoSlide = setInterval(nextSlide, 5000);
}

function resetAutoSlide() {
  clearInterval(autoSlide);
  startAutoSlide();
}

document.querySelector(".next")?.addEventListener("click", () => {
  nextSlide();
  resetAutoSlide();
});

document.querySelector(".prev")?.addEventListener("click", () => {
  prevSlide();
  resetAutoSlide();
});


/* =========================
   CATEGORIES 
========================= */

function loadCategories(categoryData) {
  
  const grid = document.getElementById("categories-grid"); 
  
  categoryData.forEach(category => { 

    
    const config = isMobile ? category.mobile : category.desktop;
    
    const card = document.createElement("a"); 

    card.className = "range-card"; 

    card.href = category.link; 

    card.innerHTML = `
  <img
    src="${category.image}"
    alt="${category.title}"
    style="
      object-position:${config.objectPosition};
      transform:scale(${config.zoom}) scaleX(${config.flip ? -1 : 1});
    "
  >

  <div class="range-overlay">
    <h3>${category.title}</h3>
    <p>${category.description}</p>
  </div>
`;
    
    grid.appendChild(card);

  });
}



/* =========================
      BEST SELLERS
========================= */

function loadBestSellers(productData) {

  const grid =
    document.getElementById("best-grid");

  productData.forEach(product => {

    const card =
      document.createElement("a");

    card.className = "best-card";
    card.href = product.link;

    card.innerHTML = `

      <img
        src="${product.image}"
        alt="${product.name}"
      >

      <div class="best-content">

        <h3>${product.name}</h3>

        <span>View Collection</span>

      </div>

    `;

    grid.appendChild(card);

  });

}