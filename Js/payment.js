
document.addEventListener("DOMContentLoaded", function () {

    const paymentForm = document.getElementById("payment-form");
    const paymentSummary = document.getElementById("payment-summary");
    const paymentEmpty = document.getElementById("payment-empty");

    const subtotalElement = document.getElementById("payment-subtotal");
    const shippingElement = document.getElementById("payment-shipping");
    const totalElement = document.getElementById("payment-total");

    if (!paymentForm) return;

    const cart = getCart();

    function calculateTotal() {
        return cart.reduce((sum, product) => {
            return sum + Number(product.price) * Number(product.qty);
        }, 0);
    }

    const total = calculateTotal();

    subtotalElement.textContent =
        total.toLocaleString("en-US") + " تومان";

    shippingElement.textContent = "رایگان";

    totalElement.textContent =
        total.toLocaleString("en-US") + " تومان";

    if (cart.length === 0) {
        paymentSummary.hidden = true;
        paymentEmpty.hidden = false;
    } else {
        paymentSummary.hidden = false;
        paymentEmpty.hidden = true;
    }

    paymentForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const currentCart = getCart();

        if (currentCart.length === 0) {
            alert("سبد خرید شما خالی است و امکان ثبت سفارش وجود ندارد.");
            return;
        }

        const dateParts = new Intl.DateTimeFormat(
            "en-US-u-ca-persian-nu-latn",
            {
                year: "numeric",
                month: "2-digit",
                day: "2-digit"
            }
        ).formatToParts(new Date());

        const dateValues = {};

        dateParts.forEach(part => {
            dateValues[part.type] = part.value;
        });

        const orderDate =
            `${dateValues.year}/${dateValues.month}/${dateValues.day}`;

        const orderTotal = currentCart.reduce((sum, product) => {
            return sum + Number(product.price) * Number(product.qty);
        }, 0);

        const order = {
            id: Date.now(),
            date: orderDate,
            items: currentCart.map(product => ({
                name: product.name,
                qty: Number(product.qty)
            })),
            total: orderTotal
        };

        saveOrder(order);
        saveCart([]);

        window.location.href = "success.html";
    });

});
