document.addEventListener("DOMContentLoaded", function () {

    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");
    const finalTotal = document.getElementById("final-total");
    const cartEmpty = document.getElementById("cart-empty");
    const orderSummary = document.getElementById("order-summary");

    function renderCart() {

        const cart = getCart();

        cartItems.innerHTML = "";

        if (cart.length === 0) {

            cartEmpty.style.display = "block";
            orderSummary.style.display = "none";

            cartTotal.textContent = "۰ تومان";
            finalTotal.textContent = "۰ تومان";

            updateCartCount();

            return;
        }

        cartEmpty.style.display = "none";
        orderSummary.style.display = "block";

        let total = 0;

        cart.forEach(function (product) {

            const row = document.createElement("article");
            row.className = "cart-item";

            const quantity = Math.max(1, Number(product.qty) || 1);
            const price = Number(product.price) || 0;

            const rowTotal = price * quantity;

            total += rowTotal;

            const image = document.createElement("img");
            image.src = product.image;
            image.alt = product.name;

            const info = document.createElement("div");
            info.className = "cart-info";

            const name = document.createElement("h3");
            name.textContent = product.name;

            const unitPrice = document.createElement("p");
            unitPrice.textContent =
                "قیمت واحد: " +
                price.toLocaleString("en-US") +
                " تومان";
            const quantityBox = document.createElement("div");
            quantityBox.className = "quantity";

            const increaseButton = document.createElement("button");
            increaseButton.textContent = "+";
            increaseButton.dataset.action = "increase";
            increaseButton.dataset.id = product.id;

            const quantityText = document.createElement("span");
            quantityText.textContent = quantity.toLocaleString("en-US");

            const decreaseButton = document.createElement("button");
            decreaseButton.textContent = "−";
            decreaseButton.dataset.action = "decrease";
            decreaseButton.dataset.id = product.id;

            quantityBox.append(
                increaseButton,
                quantityText,
                decreaseButton
            );
            const rowTotalText = document.createElement("p");
            rowTotalText.className = "total-price";

            rowTotalText.textContent =
                "جمع: " +
                rowTotal.toLocaleString("en-US") +
                " تومان";
            const removeButton = document.createElement("button");
            removeButton.className = "remove-btn";
            removeButton.textContent = "حذف محصول";
            removeButton.dataset.action = "remove";
            removeButton.dataset.id = product.id;
            info.append(
                name,
                unitPrice,
                quantityBox,
                rowTotalText,
                removeButton
            );

            row.append(image, info);

            cartItems.appendChild(row);

        });
        const formattedTotal = total.toLocaleString("en-US") + " تومان";

        cartTotal.textContent = formattedTotal;
        finalTotal.textContent = formattedTotal;

        updateCartCount();
    }
    cartItems.addEventListener("click", function (event) {

        const button = event.target.closest("button");

        if (!button) return;

        const id = button.dataset.id;
        const action = button.dataset.action;

        const cart = getCart();

        const product = cart.find(function (item) {
            return item.id === id;
        });

        if (!product) return;

        if (action === "increase") {

            product.qty = (Number(product.qty) || 1) + 1;

        } else if (action === "decrease") {

            product.qty = Math.max(
                1,
                (Number(product.qty) || 1) - 1
            );

        } else if (action === "remove") {

            const updatedCart = cart.filter(function (item) {
                return item.id !== id;
            });

            saveCart(updatedCart);
            renderCart();

            return;
        }

        saveCart(cart);
        renderCart();

    });
    renderCart();

});
