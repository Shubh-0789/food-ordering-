let cart = [];

function addToCart(name, price) {

    let item = {
        name: name,
        price: price
    };

    cart.push(item);

    updateCart();
}

function removeFromCart(index) {

    cart.splice(index, 1);

    updateCart();
}

function clearCart() {

    cart = [];

    updateCart();
}

function updateCart() {

    let cartItems = document.getElementById("cart-items");
    let totalElement = document.getElementById("total");

    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "<li>Your cart is empty!</li>";
    }

    cart.forEach((item, index) => {

        total = total + item.price;

        let li = document.createElement("li");

        li.innerHTML = `
            <span>${item.name} - ₹${item.price}</span>
            <button class="remove-btn"
                onclick="removeFromCart(${index})">
                Remove
            </button>
        `;

        cartItems.appendChild(li);
    });

    totalElement.innerText = total;
}
