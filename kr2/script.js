function showProducts(selector, products) {
    document.querySelector(selector).innerHTML = products.map(product => `
        <article class="col">
            <div class="card h-100">
                <img class="card-img-top product-image" src="images/${product.image}"
                    alt="${product.alt}" width="360" height="270" loading="lazy">
                <div class="card-body d-flex flex-column align-items-start">
                    <h3 class="card-title">${product.name}</h3>
                    <p class="card-text">${product.description}</p>
                    <p class="product-price mt-auto mb-3">${product.price} ₽</p>
                    <a class="btn btn-outline-primary" href="order.html">К заказу</a>
                </div>
            </div>
        </article>
    `).join("");
}

fetch("data/products.json")
    .then(response => response.json())
    .then(products => {
        showProducts("#outdoor-products", products.filter(product => product.category === "outdoor"));
        showProducts("#warm-products", products.filter(product => product.category === "warm"));
    })
    .catch(error => console.error("Не удалось загрузить каталог:", error));
