const PRODUCT_API = "https://dummyjson.com/products";
const productList = document.querySelector("#product-list");
let productData = [];

const sortSelect = document.querySelector("#sort-select");
const filterSelect = document.querySelector("#filter-select");

let cartItems = [];
const cartCount = document.querySelector(".cart-count");

const cartButton = document.querySelector(".cart-button");
const orderSheet = document.querySelector("#order-sheet");
const closeOrderSheetButton = document.querySelector("#close-order-sheet");
const cartItemsList = document.querySelector("#cart-items");
const totalPriceElement = document.querySelector("#total-price");

const checkoutButton = document.querySelector("#checkout-button");
const checkoutForm = document.querySelector("#checkout-form");
const checkoutMessage = document.querySelector("#checkout-message");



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
        const addButton = productElement.querySelector(".add-to-cart");
        addButton.addEventListener("click", () => addToCart(product));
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

const addToCart = (product) => {
    const existingItem = cartItems.find((item) => {
        return item.product.id === product.id;
    });

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cartItems.push({product: product, quantity: 1});
    }

    let totalItems = 0;
    cartItems.forEach((item) => {
        totalItems += item.quantity;
    });

    cartCount.textContent = totalItems;
    checkoutMessage.hidden = true;
    renderCart();
}

const renderCart = () => {
    cartItemsList.innerHTML = "";
    let totalPrice = 0;


    cartItems.forEach((item) => {
        const itemTotal = item.product.price * item.quantity;
        totalPrice += itemTotal;

        const listItem = document.createElement("li");
        listItem.textContent = `${item.product.title} - ${item.quantity} st - ${itemTotal} kr`;
        cartItemsList.appendChild(listItem);
    });

    totalPriceElement.textContent = `Totalt pris: ${totalPrice} kr`;
}



sortSelect.addEventListener("change", updateProducts);
filterSelect.addEventListener("change", updateProducts);
cartButton.addEventListener("click", () => {
    orderSheet.hidden = false;
});
closeOrderSheetButton.addEventListener("click", () => {
    orderSheet.hidden = true;
});
checkoutButton.addEventListener("click", () => {
    if (cartItems.length === 0) {
        checkoutMessage.textContent = "Din kundvagn är tom.";
        checkoutMessage.hidden = false;
        return;
    }
    checkoutForm.hidden = false;
    checkoutMessage.hidden = true;
});

checkoutForm.addEventListener("submit", (event) => {
    event.preventDefault();
    
    const customerName = document.querySelector("#name").value;
    checkoutMessage.textContent = `Tack för din beställning, ${customerName}!`;
    checkoutMessage.hidden = false;
    checkoutForm.hidden = true;

    cartItems = [];
    cartCount.textContent = "0";
    renderCart();
    checkoutForm.reset();
});
fetchProducts();


