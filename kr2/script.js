const products = [
    {
        id: "raincoat-cloud",
        category: "outdoor",
        name: "Дождевик «Облачко»",
        image: "raincoat.jpg",
        alt: "Две собаки в розовых дождевиках с капюшонами",
        description: "Лёгкая накидка с капюшоном для прогулок в дождь.",
        price: 1800,
    },
    {
        id: "vest-breeze",
        category: "outdoor",
        name: "Жилет «Ветерок»",
        image: "vest.jpg",
        alt: "Такса в зелёном стёганом жилете",
        description: "Стёганый жилет без рукавов для ветреной погоды.",
        price: 1900,
    },
    {
        id: "fleece-wave",
        category: "outdoor",
        name: "Флиска «Волна»",
        image: "fleece.jpg",
        alt: "Джек-рассел в голубой флисовой куртке",
        description: "Мягкая куртка с высоким воротом для прохладных сухих дней.",
        price: 1700,
    },
    {
        id: "sweater-friend",
        category: "warm",
        name: "Свитер «Тёплый друг»",
        image: "sweater.jpg",
        alt: "Собака в розовом свитере со светлым воротом",
        description: "Вязаный свитер с высоким воротником.",
        price: 1500,
    },
    {
        id: "hoodie-fox",
        category: "warm",
        name: "Худи «Лисёнок»",
        image: "hoodie.jpg",
        alt: "Пудель в терракотовой толстовке с капюшоном",
        description: "Хлопковая толстовка для повседневных прогулок.",
        price: 1600,
    },
    {
        id: "overall-snowball",
        category: "warm",
        name: "Комбинезон «Снежок»",
        image: "overall.jpg",
        alt: "Пудель в тёмном верхе и леопардовых штанинах",
        description: "Модель с длинными штанинами для прогулок в прохладную погоду.",
        price: 2900,
    },
];

const cardTemplate = document.querySelector("#product-card");

if (cardTemplate) {
    const rubles = new Intl.NumberFormat("ru-RU");

    for (const product of products) {
        const card = cardTemplate.content.cloneNode(true);
        const photo = card.querySelector("img");
        photo.src = "images/" + product.image;
        photo.alt = product.alt;
        card.querySelector(".card-title").textContent = product.name;
        card.querySelector(".card-text").textContent = product.description;
        card.querySelector(".product-price").textContent = rubles.format(product.price) + " ₽";

        const orderLink = card.querySelector(".product-order");
        orderLink.href = "order.html?product=" + encodeURIComponent(product.id);
        orderLink.setAttribute("aria-label", "Выбрать товар: " + product.name);

        const category = document.querySelector('[data-category="' + product.category + '"]');
        category.append(card);
    }
}

const productSelect = document.querySelector("#product");

if (productSelect) {
    const selectedId = new URLSearchParams(window.location.search).get("product");
    if (products.some((product) => product.id === selectedId)) {
        productSelect.value = selectedId;
    }
}
