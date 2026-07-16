const checkoutItems = document.getElementById("checkout-items");
const checkoutTotal = document.getElementById("checkout-total");

const mobileImages = document.getElementById("mobile-product-images");
const mobileCount = document.getElementById("mobile-item-count");
const mobileTotal = document.getElementById("mobile-total");

const mobileToggle = document.querySelector(".mobile-order-toggle");
const checkoutSummary = document.querySelector(".checkout-summary");
const arrow = document.querySelector(".expand-arrow");



const basket =
    JSON.parse(localStorage.getItem("amaanBasket")) || [];

    console.log("Checkout basket:", basket);


    function renderCheckout() {

    checkoutItems.innerHTML = "";

    let total = 0;

    basket.forEach(item => {

        total += Number(item.price) * item.quantity;

        checkoutItems.innerHTML += `

        <div class="checkout-item">

            <img src="${item.image_url}">

            <div>

                <h4>${item.name}</h4>

                <p>Quantity: ${item.quantity}</p>

                <p>£${Number(item.price).toFixed(2)}</p>

            </div>

        </div>

        `;

    });

    checkoutTotal.textContent = `£${total.toFixed(2)}`;

    // MOBILE SUMMARY

mobileImages.innerHTML = "";

let itemCount = 0;


basket.forEach(item => {

    itemCount += item.quantity;


    mobileImages.innerHTML += `
    
        <img src="${item.image_url}">

    `;

});


mobileCount.textContent =
`${itemCount} item${itemCount !== 1 ? "s" : ""}`;


mobileTotal.textContent =
`£${total.toFixed(2)}`;

}

renderCheckout();







const checkoutTabs =
document.querySelectorAll(".checkout-tab");


const checkoutContents =
document.querySelectorAll(".checkout-tab-content");



checkoutTabs.forEach(tab => {


    tab.addEventListener("click",()=>{


        checkoutTabs.forEach(t =>
            t.classList.remove("active")
        );


        checkoutContents.forEach(content =>
            content.classList.remove("active")
        );



        tab.classList.add("active");


        document
        .getElementById(tab.dataset.tab)
        .classList.add("active");


    });


});



if (mobileToggle) {

    mobileToggle.addEventListener("click", () => {

        checkoutSummary.classList.toggle("expanded");

        if (checkoutSummary.classList.contains("expanded")) {
            arrow.textContent = "▲";
        } else {
            arrow.textContent = "▼";
        }

    });

}

document.querySelectorAll(".place-order-btn").forEach(button => {

    button.addEventListener("click", placeOrder);

});