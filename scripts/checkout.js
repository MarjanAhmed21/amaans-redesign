const checkoutItems = document.getElementById("checkout-items");
const mobileCheckoutTotal = document.getElementById("checkout-total");

const mobileTotal = document.getElementById("mobile-total");

const mobileToggle = document.querySelector(".mobile-order-toggle");
const checkoutSummary = document.querySelector(".checkout-summary");
const arrow = document.querySelector(".expand-arrow");


const mobileBottomImages = document.getElementById("mobile-bottom-product-images");
const mobileBottomCount = document.getElementById("mobile-bottom-item-count");
const mobileBottomTotal = document.getElementById("mobile-bottom-total");
const mobileBottomItems = document.getElementById("checkout-items-bottom");
const mobileBottomCheckoutTotal = document.getElementById("checkout-total-bottom");


const bottomToggle = document.querySelector(".bottom-toggle");
const bottomSummary = document.querySelector(".mobile-bottom-summary");
const bottomArrow = document.querySelector(".bottom-arrow");








const basket =
    JSON.parse(localStorage.getItem("amaanBasket")) || [];

    console.log("Checkout basket:", basket);


    function renderCheckout() {

        let total = 0;

basket.forEach(item => {

    total += Number(item.price) * item.quantity;

});

    function renderItems(container){

    container.innerHTML = "";

    basket.forEach(item => {

        container.innerHTML += `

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
    
}

renderItems(checkoutItems);
renderItems(mobileBottomItems);

    

mobileBottomImages.innerHTML = "";

let itemCount = 0;


basket.forEach(item => {

    itemCount += item.quantity;


    mobileBottomImages.innerHTML += `
    
        <img src="${item.image_url}">

    `;

});


mobileTotal.textContent =
`£${total.toFixed(2)}`;

mobileCheckoutTotal.textContent =
`£${total.toFixed(2)}`;


mobileBottomCount.textContent =
`${itemCount} item${itemCount !== 1 ? "s" : ""}`;

mobileBottomTotal.textContent =
`£${total.toFixed(2)}`;

mobileBottomCheckoutTotal.textContent =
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


if(bottomToggle){

    bottomToggle.addEventListener("click",()=>{

        bottomSummary.classList.toggle("expanded");


        if(bottomSummary.classList.contains("expanded")){

            bottomArrow.textContent = "▲";

        } else {

            bottomArrow.textContent = "▼";

        }

    });

}






function placeOrder() {

    console.log("PLACE ORDER CLICKED");

    // Remove previous errors
document.querySelectorAll(".input-error").forEach(field => {
    field.classList.remove("input-error");
});

let hasError = false;

    const customerName =
        document.getElementById("customer-name").value.trim();

    const customerEmail =
        document.getElementById("customer-email").value.trim();

    const customerPhone =
        document.getElementById("customer-phone").value.trim();


        function validateField(element, value) {

    if (!value) {

        element.classList.add("input-error");
        hasError = true;

    }

}


validateField(
    document.getElementById("customer-name"),
    customerName
);


validateField(
    document.getElementById("customer-email"),
    customerEmail
);


validateField(
    document.getElementById("customer-phone"),
    customerPhone
);

console.log("hasError =", hasError);

console.log(
    document.getElementById("customer-name").classList
);

if (hasError) {
    return;
}


    const deliveryType =
        document.querySelector(".checkout-tab.active").dataset.tab;


    const payment =
        document.querySelector('input[name="payment"]:checked')?.value || "";


    const notes =
        document.getElementById("checkout-notes").value.trim();


    const deliveryAddress = {
        address:
        document.getElementById("delivery-address").value.trim(),

        town:
        document.getElementById("delivery-town").value.trim(),

        postcode:
        document.getElementById("delivery-postcode").value.trim()
};


    const billingAddress = {
        address:
        document.getElementById("billing-address").value.trim(),

        town:
        document.getElementById("billing-town").value.trim(),

        postcode:
        document.getElementById("billing-postcode").value.trim()
};


const total =
    basket.reduce((sum, item) => {
        return sum + Number(item.price) * item.quantity;
    }, 0);




const order = {

    customer: {
        name: customerName,
        email: customerEmail,
        phone: customerPhone
    },

    deliveryType,

    deliveryAddress,

    billingAddress,

    payment,

    notes,

    items: basket,

    total

};



    fetch("http://localhost:3000/orders", {

    method: "POST",

    headers: {
        "Content-Type": "application/json"
    },

    body: JSON.stringify(order)

})
.then(response => response.json())
.then(data => {

    console.log("Server response:", data);

})
.catch(error => {

    console.error("Error:", error);

});

}




document.querySelectorAll(".place-order-btn").forEach(button => {

    button.addEventListener("click", placeOrder);

});




