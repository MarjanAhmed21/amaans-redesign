const basketContainer = document.getElementById("basket-container");
const subtotalElement = document.getElementById("basket-subtotal");
const totalElement = document.getElementById("basket-total");




let basket = JSON.parse(localStorage.getItem("amaanBasket")) || [];



function renderBasket(){

    basketContainer.innerHTML = "";


    if(basket.length === 0){

        basketContainer.innerHTML = `
            <p>Your basket is empty.</p>
        `;

        subtotalElement.textContent = "£0.00";
        totalElement.textContent = "£0.00";
        return;

    }



    basket.forEach(item => {


        const basketItem = document.createElement("div");

        basketItem.className = "basket-item";


        basketItem.innerHTML = `

            <img src="${item.image_url}">


            <div class="basket-info">

                <h3>${item.name}</h3>

                <p>
                Price: £${item.price}
                </p>


                <p>
                Quantity: ${item.quantity}
                </p>


                <div class="quantity-controls">

                    <button onclick="decreaseQuantity(${item.id})">
                    -
                    </button>


                    <span>
                    ${item.quantity}
                    </span>


                    <button onclick="increaseQuantity(${item.id})">
                    +
                    </button>


                </div>


                <button 
                class="remove-btn"
                onclick="removeItem(${item.id})">
                Remove
                </button>


            </div>

        `;


        basketContainer.appendChild(basketItem);


    });



    updateTotal();

}





function increaseQuantity(id){

    const item = basket.find(product => product.id === id);


    if(item){

        item.quantity++;

    }


    saveBasket();

}





function decreaseQuantity(id){

    const item = basket.find(product => product.id === id);


    if(item){

        item.quantity--;


        if(item.quantity <= 0){

            removeItem(id);
            return;

        }

    }


    saveBasket();

}




function removeItem(id){


    basket = basket.filter(product => product.id !== id);


    saveBasket();


}





function saveBasket(){

    localStorage.setItem(
        "amaanBasket",
        JSON.stringify(basket)
    );


    renderBasket();

}





function updateTotal(){


    let total = 0;


    basket.forEach(item => {

        total += Number(item.price) * item.quantity;

    });


    subtotalElement.textContent = `£${total.toFixed(2)}`;
    totalElement.textContent = `£${total.toFixed(2)}`;


}




renderBasket();