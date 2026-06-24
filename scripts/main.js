"use strict";

/* =========================
   MOBILE MENU
========================= */

const menuToggle = document.getElementById("menu-toggle");
const mobileMenu = document.getElementById("mobile-menu");
const closeMenu = document.getElementById("close-menu");
const overlay = document.getElementById("overlay");

function openNav() {
  mobileMenu?.classList.add("active");
  overlay?.classList.add("active");
}

function closeNav() {
  mobileMenu?.classList.remove("active");
  overlay?.classList.remove("active");
}

menuToggle?.addEventListener("click", openNav);
closeMenu?.addEventListener("click", closeNav);
overlay?.addEventListener("click", closeNav);


/* =========================
   HERO SLIDER
========================= */

const slides = document.querySelectorAll(".hero-slider .slide");
const dotsContainer = document.querySelector(".slider-dots");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let currentSlide = 0;
let autoSlideInterval = null;

/* Build dots */
function createDots() {
  if (!dotsContainer) return;

  slides.forEach((_, index) => {
    const dot = document.createElement("span");
    dot.classList.add("dot");

    if (index === 0) dot.classList.add("active");

    dot.addEventListener("click", () => {
      goToSlide(index);
      resetAutoSlide();
    });

    dotsContainer.appendChild(dot);
  });
}

/* Show slide */
function showSlide(index) {
  if (!slides.length) return;

  slides.forEach(slide => slide.classList.remove("active"));

  const dots = document.querySelectorAll(".dot");
  dots.forEach(dot => dot.classList.remove("active"));

  slides[index].classList.add("active");
  dots[index]?.classList.add("active");

  currentSlide = index;
}

/* Navigation */
function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}

function prevSlide() {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  showSlide(currentSlide);
}

function goToSlide(index) {
  currentSlide = index;
  showSlide(currentSlide);
}

/* Auto play */
function startAutoSlide() {
  autoSlideInterval = setInterval(nextSlide, 5000);
}

function resetAutoSlide() {
  clearInterval(autoSlideInterval);
  startAutoSlide();
}

/* Init slider */
function initSlider() {
  if (!slides.length) return;

  createDots();
  showSlide(0);
  startAutoSlide();
}

/* Events */
nextBtn?.addEventListener("click", () => {
  nextSlide();
  resetAutoSlide();
});

prevBtn?.addEventListener("click", () => {
  prevSlide();
  resetAutoSlide();
});

/* Run */
initSlider();