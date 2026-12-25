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

    document.querySelectorAll("#cart-count").forEach(element => {
        element.textContent = count.toLocaleString("en-US");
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

document.addEventListener("DOMContentLoaded", function () {

    const filterButtons = document.querySelectorAll(".filters button");
    const searchInput = document.getElementById("search");
    const searchMessage = document.getElementById("search-message");
    const productCards = document.querySelectorAll(".product-card");

    let selectedCategory = "all";

    function filterProducts() {

        const searchText = searchInput.value.trim().toLowerCase();
        let visibleCount = 0;

        productCards.forEach(card => {

            const productName = (card.dataset.name || "").trim().toLowerCase();
            const productCategory = card.dataset.category;

            const matchesSearch = productName.includes(searchText);

            const matchesCategory =
                selectedCategory === "all" ||
                productCategory === selectedCategory;

            if (matchesSearch && matchesCategory) {
                card.hidden = false;
                visibleCount++;
            } else {
                card.hidden = true;
            }

        });

        searchMessage.hidden = visibleCount > 0;

    }

    filterButtons.forEach(button => {

        button.addEventListener("click", function () {

            selectedCategory = button.dataset.category;

            filterButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            filterProducts();

        });

    });

    searchInput.addEventListener("input", filterProducts);

});