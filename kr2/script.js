async function loadCatalog(template) {
    const message = document.querySelector("#catalog-message");

    try {
        const response = await fetch("data/products.json");
        if (!response.ok) {
            throw new Error("Не удалось загрузить каталог");
        }

        const products = await response.json();
        const rubles = new Intl.NumberFormat("ru-RU");

        for (const product of products) {
            const card = template.content.cloneNode(true);
            const photo = card.querySelector("img");
            photo.src = "images/" + product.image;
            photo.alt = product.alt;
            card.querySelector(".card-title").textContent = product.name;
            card.querySelector(".card-text").textContent = product.description;
            card.querySelector(".product-price").textContent = rubles.format(product.price) + " ₽";

            const orderLink = card.querySelector(".product-order");
            orderLink.href = "order.html?product=" + encodeURIComponent(product.id);
            orderLink.setAttribute("aria-label", "Выбрать " + product.name);

            const category = document.querySelector('[data-category="' + product.category + '"]');
            category.append(card);
        }

        message.hidden = true;
    } catch {
        message.hidden = false;
        message.textContent = "Не удалось загрузить каталог. Обновите страницу.";
    }
}

const cardTemplate = document.querySelector("#product-card");

if (cardTemplate) {
    loadCatalog(cardTemplate);
}

const productSelect = document.querySelector("#product");

if (productSelect) {
    const selectedId = new URLSearchParams(window.location.search).get("product");
    if (Array.from(productSelect.options).some((option) => option.value === selectedId)) {
        productSelect.value = selectedId;
    }
}
