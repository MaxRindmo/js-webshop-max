const api = "https://dummyjson.com/products";
const productList = document.querySelector("#product-list");
let productData = [];


// Renderar produkter på sidan
const renderProducts = (products) => {
    productList.innerHTML = "";
    products.forEach((product) => {
        const productElement = document.createElement("div");
        productElement.classList.add("product");
        productElement.innerHTML = `
            <img src="${product.thumbnail}" alt="${product.title}" class="product-image">
            <h3>${product.title}</h3>
            <p>Kategori: ${product.category}</p>
            <p>${product.description}</p>
            <p>Pris: ${product.price} kr</p>
            <button type="button" class="add-to-cart">Lägg till i kundvagn</button>
        `;
        productList.appendChild(productElement);
    });
};

// Hämtar produkter från API:et
const fetchProducts = async () => {
    try {
        const response = await fetch(api);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        productData = data.products;
        renderProducts(productData);
    } catch (error) {
        console.error("Fel vid hämtning av produkter:", error);
        productList.textContent = "Kunde inte ladda produkterna.";
    }
}
fetchProducts();

