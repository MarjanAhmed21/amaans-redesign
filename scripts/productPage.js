const params = new URLSearchParams(window.location.search);
const addToBasketBtn = document.getElementById("addToBasketBtn");

const basketButton = document.getElementById("basketButton");

const basketSidebar = document.getElementById("basketSidebar");

const basketOverlay = document.getElementById("basketOverlay");

const closeBasket = document.getElementById("closeBasket");

let currentProduct = null;

const id = params.get("id");

async function loadProduct() {

  const res = await fetch(`http://localhost:3000/products/${id}`);

  const product = await res.json();

  currentProduct = product;

  document.getElementById("productImage").src = product.image_url;

  document.getElementById("productName").textContent = product.name;

  document.getElementById("productPrice").textContent = `£${product.price}`;

  document.getElementById("productDescription").textContent =
    product.description;

}

loadProduct();


addToBasketBtn.addEventListener("click", () => {


    let basket = JSON.parse(localStorage.getItem("amaanBasket")) || [];


    const existing = basket.find(
        item => item.id === currentProduct.id
    );


    if(existing){

        existing.quantity++;

    } else {


        basket.push({

            id: currentProduct.id,
            name: currentProduct.name,
            price: currentProduct.price,
            image_url: currentProduct.image_url,
            category: currentProduct.category,
            quantity: 1

        });

    }


    localStorage.setItem(
        "amaanBasket",
        JSON.stringify(basket)
    );

    updateBasketCount();
    renderBasket();

    openBasket();

});


function openBasket(){

    basketSidebar.classList.add("active");

    basketOverlay.classList.add("active");

}


function hideBasket(){

    basketSidebar.classList.remove("active");

    basketOverlay.classList.remove("active");

}

basketButton.addEventListener("click", openBasket);


closeBasket.addEventListener("click", hideBasket);


basketOverlay.addEventListener("click", hideBasket);


function renderBasket() {

    const basketItems = document.getElementById("basketItems");
    const basketTotal = document.getElementById("basketTotal");

    basketItems.innerHTML = "";

    const basket = JSON.parse(localStorage.getItem("amaanBasket")) || [];

    if (basket.length === 0) {

        basketItems.innerHTML = `
            <p class="empty-basket">
                Your basket is empty.
            </p>
        `;

        basketTotal.textContent = "£0.00";
        return;
    }

    let total = 0;

    basket.forEach((item, index) => {

        total += Number(item.price) * item.quantity;

        basketItems.innerHTML += `

        <div class="basket-item">

            <img src="${item.image_url}" alt="">

            <div class="basket-info">

                <h3>${item.name}</h3>

                <p>£${Number(item.price).toFixed(2)}</p>

                <div class="quantity-controls">

                    <button onclick="decreaseQuantity(${index})">−</button>

                    <span>${item.quantity}</span>

                    <button onclick="increaseQuantity(${index})">+</button>

                </div>

                <button class="remove-btn"
                    onclick="removeFromBasket(${index})">

                    Remove

                </button>

            </div>

        </div>

        `;

    });

    basketTotal.textContent = `£${total.toFixed(2)}`;

}


function updateBasketCount(){

    const basket = JSON.parse(localStorage.getItem("amaanBasket")) || [];

    const count = basket.reduce(
        (total, item) => total + item.quantity,
        0
    );

    document.getElementById("basket-count").textContent = count;

}



function increaseQuantity(index){

    const basket = JSON.parse(localStorage.getItem("amaanBasket")) || [];

    basket[index].quantity++;

    localStorage.setItem("amaanBasket", JSON.stringify(basket));

    updateBasketCount();

    renderBasket();

}

function decreaseQuantity(index){

    const basket = JSON.parse(localStorage.getItem("amaanBasket")) || [];

    basket[index].quantity--;

    if(basket[index].quantity <= 0){

        basket.splice(index,1);

    }

    localStorage.setItem("amaanBasket", JSON.stringify(basket));

    updateBasketCount();

    renderBasket();

}

function removeFromBasket(index){

    const basket = JSON.parse(localStorage.getItem("amaanBasket")) || [];

    basket.splice(index,1);

    localStorage.setItem("amaanBasket", JSON.stringify(basket));

    updateBasketCount();

    renderBasket();

}

window.increaseQuantity = increaseQuantity;
window.decreaseQuantity = decreaseQuantity;
window.removeFromBasket = removeFromBasket;

updateBasketCount();
renderBasket();