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



const grid = document.getElementById("products-grid");

const sidebar = document.getElementById("filterSidebar");
const filteroverlay = document.querySelector(".filter-overlay");
const openFilters = document.getElementById("openFilters");
const closeFilters = document.querySelector(".close-filter");

const sortDropdown = document.querySelector(".sort-dropdown");

const checkboxes = document.querySelectorAll(".filter-sidebar input[type=checkbox]");


// open sidebar
openFilters.addEventListener("click", () => {
  sidebar.classList.add("active");
  filteroverlay.classList.add("active");
});

// close sidebar
closeFilters.addEventListener("click", closeSidebar);
filteroverlay.addEventListener("click", closeSidebar);

function closeSidebar() {
  sidebar.classList.remove("active");
  filteroverlay.classList.remove("active");
}

let products = [];

// FETCH PRODUCTS
async function loadProducts() {
  const res = await fetch("http://localhost:3000/products?category=women");
  products = await res.json();
  render(products);
}

// RENDER PRODUCTS
function render(items) {
  grid.innerHTML = "";

  items.forEach(p => {
    const card = document.createElement("div");
    card.className = "product-card";

    card.style.cursor = "pointer";

card.addEventListener("click", () => {

  window.location.href = `productPage.html?id=${p.id}`;

});

    card.innerHTML = `
      <img src="${p.image_url}" />
      <div class="product-info">
        <h3>${p.name}</h3>
        <div class="product-price">£${p.price}</div>
      </div>
    `;

    grid.appendChild(card);
  });
}

// SORTING
sortDropdown.addEventListener("change", (e) => {
  let sorted = [...products];

  if (e.target.value === "low") {
    sorted.sort((a, b) => a.price - b.price);
  }

  if (e.target.value === "high") {
    sorted.sort((a, b) => b.price - a.price);
  }

  render(sorted);
});

loadProducts();


checkboxes.forEach(box => {

  box.addEventListener("change", async () => {

    const selected = Array.from(checkboxes)
      .filter(cb => cb.checked)
      .map(cb => cb.value);

    let url = "http://localhost:3000/products?category=women";

    if (selected.length > 0) {
      url += `&type=${selected.join(",")}`;
    }

    const res = await fetch(url);

    const data = await res.json();

    render(data);

  });

});