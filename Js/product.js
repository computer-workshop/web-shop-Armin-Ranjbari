
document.addEventListener("DOMContentLoaded", function () {

    const modalName = document.getElementById("modal-name");
    const modalImage = document.getElementById("modal-image");
    const modalAuthor = document.getElementById("modal-author");
    const modalOldPrice = document.getElementById("modal-old-price");
    const modalPrice = document.getElementById("modal-price");
    const modalDescription = document.getElementById("modal-description");

    const tableName = document.getElementById("modal-table-name");
    const tableAuthor = document.getElementById("modal-table-author");
    const tableCategory = document.getElementById("modal-table-category");

    const addButton = document.getElementById("modal-add-to-cart");

    let selectedCard = null;

    const categories = {
        iran: "ادبیات ایران",
        russia: "ادبیات روسیه",
        france: "ادبیات فرانسه"
    };

    document.querySelectorAll(".product-card").forEach(card => {

        const button = card.querySelector(
            '[popovertarget="product-modal"]'
        );

        if (!button) return;

        button.addEventListener("click", function () {

            selectedCard = card;

            const image = card.querySelector("img");

            const name = card.dataset.name;
            const author = card.dataset.author || "نامشخص";
            const price = Number(card.dataset.price) || 0;
            const oldPrice = Number(card.dataset.oldPrice) || price;

            modalName.textContent = name;

            modalImage.src = image.getAttribute("src");
            modalImage.alt = name;

            modalAuthor.textContent = "نویسنده: " + author;

            modalOldPrice.textContent =
                "قیمت قبلی: " +
                oldPrice.toLocaleString("en-US") +
                " تومان";

            modalPrice.textContent =
                "قیمت نهایی: " +
                price.toLocaleString("en-US") +
                " تومان";

            modalDescription.textContent =
                card.dataset.description || "توضیحاتی ثبت نشده است.";

            tableName.textContent = name;
            tableAuthor.textContent = author;

            tableCategory.textContent =
                categories[card.dataset.category] || "نامشخص";

        });

    });

    addButton.addEventListener("click", function () {

        if (!selectedCard) return;

        const image = selectedCard.querySelector("img");

        addToCart({
            id: selectedCard.dataset.id,
            name: selectedCard.dataset.name,
            price: Number(selectedCard.dataset.price),
            image: image.getAttribute("src")
        });

        alert("محصول با موفقیت به سبد خرید اضافه شد.");

    });

});
