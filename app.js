const PRODUCT_API = "https://dummyjson.com/products";
const productList = document.querySelector("#product-list");
let productData = [];

const sortSelect = document.querySelector("#sort-select");
const filterSelect = document.querySelector("#filter-select");



// Hämtar produkter från API:et
const fetchProducts = async () => {
    try {
        const response = await fetch(PRODUCT_API);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        productData = data.products;
        updateProducts();
    } catch (error) {
        console.error("Fel vid hämtning av produkter:", error);
        productList.textContent = "Kunde inte ladda produkterna.";
    }
}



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

// Sorterar och filtrerar produkter baserat på valt alternativ
const updateProducts = () => {
    const selectedCategory = filterSelect.value;

    const visibleProducts = productData.filter(product => {
        return selectedCategory === "all" || product.category === selectedCategory
    });
    if (sortSelect.value === "name") {
        visibleProducts.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortSelect.value === "price-low") {
        visibleProducts.sort((a, b) => a.price - b.price);
    } else if (sortSelect.value === "price-high") {
        visibleProducts.sort((a, b) => b.price - a.price);
    } else if (sortSelect.value === "category") {
        visibleProducts.sort((a, b) => a.category.localeCompare(b.category));
    }

    renderProducts(visibleProducts);
}




sortSelect.addEventListener("change", updateProducts);
filterSelect.addEventListener("change", updateProducts);
fetchProducts();


