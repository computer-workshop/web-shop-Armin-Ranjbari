function readProductsCart() {
    try {
        return JSON.parse(localStorage.getItem("cart")) || [];
    } catch (error) {
        return [];
    }
}
function writeProductsCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}
function refreshProductsCartCount() {
    const cart = readProductsCart();

    const count = cart.reduce((sum, product) => {
        return sum + (Number(product.qty) || 1);
    }, 0);

    document.querySelectorAll("#count-cart").forEach(element => {
        element.textContent = count.toLocaleString("fa-IR");
    });
}
function addProductToCart(card) {
    const id = card.getAttribute("id-data") || card.dataset.id;
    const name = card.getAttribute("name-data") || card.dataset.name;
    const price = Number(
        card.getAttribute("price-data") || card.dataset.price
    );

    const image = card.querySelector("img");

    if (!id || !name || !price || !image) {
        alert("اطلاعات محصول کامل نیست!");
        return;
    }

    const cart = readProductsCart();
    const existingProduct = cart.find(product => product.id == id);

    if (existingProduct) {
        existingProduct.qty = (Number(existingProduct.qty) || 1) + 1;
    } else {
        cart.push({
            id: id,
            name: name,
            price: price,
            image: image.getAttribute("src"),
            qty: 1
        });
    }

    writeProductsCart(cart);
    refreshProductsCartCount();

    alert("محصول با موفقیت به سبد خرید اضافه شد.");
}
document.addEventListener("DOMContentLoaded", function() {

    document.querySelectorAll(".add-to-cart").forEach(button => {

        button.addEventListener("click", function() {

            const card = button.closest(".product-card");

            if (card) {
                addProductToCart(card);
            }

        });

    });

    refreshProductsCartCount();
});
