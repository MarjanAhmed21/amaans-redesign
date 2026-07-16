const addBtn = document.getElementById("addProductBtn");
const modal = document.getElementById("productModal");
const closeModal = document.getElementById("closeModal");
const submitProduct = document.getElementById("submitProduct");


const grid = document.getElementById("products-grid");

const sidebar = document.getElementById("filterSidebar");
const overlay = document.querySelector(".filter-overlay");
const openFilters = document.getElementById("openFilters");
const closeFilters = document.querySelector(".close-filter");

const sortDropdown = document.querySelector(".sort-dropdown");

const checkboxes = document.querySelectorAll(".filter-sidebar input[type=checkbox]");


let editingId = null;

// open sidebar
openFilters.addEventListener("click", () => {
  sidebar.classList.add("active");
  overlay.classList.add("active");
});

// close sidebar
closeFilters.addEventListener("click", closeSidebar);
overlay.addEventListener("click", closeSidebar);

function closeSidebar() {
  sidebar.classList.remove("active");
  overlay.classList.remove("active");
}

let products = [];
let selectedProductId = null;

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

const cardWrapper = document.createElement("div");

cardWrapper.className = "product-wrapper";


cardWrapper.innerHTML = `

<div class="product-card">

<img src="${p.image_url}">

<div class="product-info">

<h3>${p.name}</h3>

<div class="product-price">
£${p.price}
</div>

</div>

</div>


<div class="admin-actions ${selectedProductId === p.id ? "show" : ""}">

<button class="edit-btn" onclick="editProduct(${p.id})">
EDIT
</button>

<button class="delete-btn" onclick="deleteProduct(${p.id})">
REMOVE
</button>

<button class="view-btn" onclick="viewProduct(${p.id})">
VIEW
</button>

</div>

`;


// clicking the card opens the actions

cardWrapper
.querySelector(".product-card")
.addEventListener("click", () => {

  const actions = cardWrapper.querySelector(".admin-actions");


  // close any currently open buttons
  document.querySelectorAll(".admin-actions.show")
    .forEach(panel => {
      panel.classList.remove("show");
    });


  // open this product's buttons
  if (!actions.classList.contains("show")) {
    actions.classList.add("show");
  }

});

       grid.appendChild(cardWrapper);

  });

}



function editProduct(id) {

  const product = products.find(p => p.id === id);

  if (!product) return;

  editingId = id;

  document.getElementById("modalTitle").textContent = "Edit Product";
  document.getElementById("submitProduct").textContent = "Edit Product";

  document.getElementById("name").value = product.name;
  document.getElementById("price").value = product.price;
  document.getElementById("image").value = product.image_url;
  document.getElementById("description").value = product.description;
  document.getElementById("category").value = product.category;
  

  modal.classList.remove("hidden");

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


// OPEN + CLOSE MODAL
addBtn.addEventListener("click", () => {

  editingId = null;

  document.getElementById("modalTitle").textContent = "Add Product";
  document.getElementById("submitProduct").textContent = "Add Product";

  document.getElementById("name").value = "";
  document.getElementById("price").value = "";
  document.getElementById("image").value = "";
  document.getElementById("description").value = "";
  document.getElementById("category").value = "";

  modal.classList.remove("hidden");

});

closeModal.addEventListener("click", () => {
  modal.classList.add("hidden");
});



// ADD PRODUCT (POST to backend)
submitProduct.addEventListener("click", async () => {

  const product = {
    name: document.getElementById("name").value,
    price: parseFloat(document.getElementById("price").value),
    image_url: document.getElementById("image").value,
    description: document.getElementById("description").value,
    category: document.getElementById("category").value
  };

  if (editingId === null) {

    // ADD PRODUCT

    await fetch("http://localhost:3000/products", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(product)
    });

  } else {

    // UPDATE PRODUCT

    await fetch(`http://localhost:3000/products/${editingId}`, {

      method: "PUT",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify(product)

    });

  }

  modal.classList.add("hidden");

  editingId = null;

  loadProducts();

});





// VIEW + DELETE PRODUCTS
function viewProduct(id) {
  window.location.href = `/productPage.html?id=${id}`;
}

async function deleteProduct(id) {
  await fetch(`http://localhost:3000/products/${id}`, {
    method: "DELETE"
  });

  loadProducts();
}