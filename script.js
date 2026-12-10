
// ======================================
// 1. PRODUCT DATA
// ======================================

// Add, remove or edit products here.
// Image paths should match the names in your images folder.

const products = [
    {
        id: 1,
        name: "Linen Oversized Shirt",
        category: "Clothing",
        price: 1299,
        image: "images/linen shirt.jpg",
        description: "A comfortable and elegant oversized linen shirt for everyday styling."
    },
    {
        id: 2,
        name: "Classic White Top",
        category: "Clothing",
        price: 899,
        image: "images/classic white tee.jpg",
        description: "A timeless white top that pairs beautifully with jeans and skirts."
    },
    {
        id: 3,
        name: "Floral Summer Dress",
        category: "Western Wear",
        price: 1599,
        image: "images/Floral dress.jpg",
        description: "A beautiful floral dress perfect for casual outings and summer days."
    },
    {
        id: 4,
        name: "Elegant Black Dress",
        category: "Western Wear",
        price: 1899,
        image: "images/Black dress.jpg",
        description: "A chic black dress designed for an elegant and effortless look."
    },
    {
        id: 5,
        name: "Wide Leg Jeans",
        category: "Western Wear",
        price: 1499,
        image: "images/jeans.jpg",
        description: "Trendy wide-leg jeans for a relaxed and stylish outfit."
    },
    {
        id: 6,
        name: "Beige Co-ord Set",
        category: "Clothing",
        price: 1999,
        image: "images/coord set.jpg",
        description: "A minimal beige co-ord set for a sophisticated look."
    },
    {
        id: 7,
        name: "Printed Cotton Kurti",
        category: "Ethnic Wear",
        price: 999,
        image: "images/Kurti.jpg",
        description: "A lightweight printed cotton kurti for everyday comfort."
    },
    {
        id: 8,
        name: "Anarkali Kurta Set",
        category: "Ethnic Wear",
        price: 2199,
        image: "images/anarkali.jpg",
        description: "An elegant traditional outfit for festive occasions."
    },
    {
        id: 9,
        name: "Golden Hoop Earrings",
        category: "Accessories",
        price: 399,
        image: "images/chunky gold earrings.jpg",
        description: "Minimal golden hoops that complement both casual and party outfits."
    },
    {
        id: 10,
        name: "Pearl Necklace",
        category: "Accessories",
        price: 599,
        image: "images/pearl necklaces.jpg",
        description: "A delicate pearl necklace for an elegant finishing touch."
    },
    {
        id: 11,
        name: "Classic Shoulder Bag",
        category: "Accessories",
        price: 1199,
        image: "images/Maroon cherry bag.jpg",
        description: "A stylish everyday shoulder bag with a minimal design."
    },
    {
        id: 12,
        name: "Elegant Nude Flats",
        category: "Footwear",
        price: 999,
        image: "images/Nude Flats.jpg",
        description: "Comfortable nude flats suitable for everyday wear."
    }
];


// ======================================
// 2. SAVE CART AND WISHLIST
// ======================================

let cart = JSON.parse(localStorage.getItem("stylehub-cart")) || [];

let wishlist = JSON.parse(localStorage.getItem("stylehub-wishlist")) || [];

let selectedProduct = null;

let selectedSize = "Free Size";

let lastOrder = null;


// ======================================
// 3. SAVE DATA
// ======================================

function saveData() {
    localStorage.setItem("stylehub-cart", JSON.stringify(cart));
    localStorage.setItem("stylehub-wishlist", JSON.stringify(wishlist));

    updateCounts();
}


// ======================================
// 4. UPDATE NAVBAR COUNTS
// ======================================

function updateCounts() {

    const cartCount = cart.reduce(
        (total, item) => total + item.quantity, 0
    );

    document.getElementById("cart-count").textContent = cartCount;

    document.getElementById("wishlist-count").textContent = wishlist.length;
}


// ======================================
// 5. DISPLAY PRODUCTS
// ======================================

function renderProducts() {

    const productList = document.getElementById("product-list");

    const search = document.getElementById("search-input")
        .value.toLowerCase();

    const category = document.getElementById("category-filter").value;

    const filteredProducts = products.filter(product => {

        const matchesSearch =
            product.name.toLowerCase().includes(search);

        const matchesCategory =
            category === "All" || product.category === category;

        return matchesSearch && matchesCategory;
    });

    productList.innerHTML = "";

    if (filteredProducts.length === 0) {
        productList.innerHTML =
            `<p class="no-products">No products found.</p>`;
        return;
    }

    filteredProducts.forEach(product => {

        const isWishlisted = wishlist.includes(product.id);

        productList.innerHTML += `
            <div class="product-card">

                <div class="product-image"
                     onclick="showProductDetails(${product.id})">

                    <img src="${product.image}"
                         alt="${product.name}"
                         onerror="this.onerror=null;this.src='images/placeholder.jpg';">

                    <button class="wishlist-btn ${isWishlisted ? 'active' : ''}"
                        onclick="event.stopPropagation(); toggleWishlist(${product.id})">
                        ${isWishlisted ? '♥' : '♡'}
                    </button>

                </div>

                <div class="product-info">

                    <p class="product-category">${product.category}</p>

                    <h3>${product.name}</h3>

                    <p class="product-price">₹${product.price.toLocaleString("en-IN")}</p>

                    <button class="add-btn"
                        onclick="addToCart(${product.id})">
                        Add to Bag
                    </button>

                </div>
            </div>
        `;
    });
}


// ======================================
// 6. FILTER CATEGORY
// ======================================

function filterCategory(category) {

    document.getElementById("category-filter").value = category;

    renderProducts();

    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });
}


// ======================================
// 7. PRODUCT DETAILS
// ======================================

function showProductDetails(id) {

    const product = products.find(item => item.id === id);

    if (!product) return;

    selectedProduct = product;

    const sizeOptions =
        product.category === "Accessories" ||
        product.category === "Footwear" ||
        product.name.toLowerCase().includes("bag") ?
        ["Free Size"] :
        ["XS", "S", "M", "L", "XL"];

    selectedSize = sizeOptions[0];

    document.getElementById("product-detail-content").innerHTML = `

        <div class="detail-layout">

            <img src="${product.image}"
                 alt="${product.name}"
                 onerror="this.onerror=null;this.src='images/placeholder.jpg';">

            <div>

                <p class="product-category">${product.category}</p>

                <h2>${product.name}</h2>

                <h3>₹${product.price.toLocaleString("en-IN")}</h3>

                <p class="detail-description">
                    ${product.description}
                </p>

                <label>Select Size</label>

                <select id="product-size"
                    onchange="selectedSize = this.value">

                    ${sizeOptions.map(size =>
                        `<option value="${size}">${size}</option>`
                    ).join("")}

                </select>

                <button class="primary-btn full-btn"
                    onclick="addToCart(selectedProduct.id, selectedSize); closeModal('product-modal')">
                    Add to Bag
                </button>

                <button class="add-btn"
                    onclick="toggleWishlist(${product.id}); showProductDetails(${product.id})">
                    Add to Wishlist ♡
                </button>

            </div>
        </div>
    `;

    openModal("product-modal");
}


// ======================================
// 8. ADD TO CART
// ======================================

function addToCart(id, size = "Free Size") {

    const product = products.find(item => item.id === id);

    if (!product) return;

    const existingItem = cart.find(
        item => item.id === id && item.size === size
    );

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            size: size,
            quantity: 1
        });
    }

    saveData();

    alert(product.name + " added to your bag!");
}


// ======================================
// 9. SHOW CART
// ======================================

function showCart() {

    renderCart();

    openModal("cart-modal");
}


function renderCart() {

    const cartItems = document.getElementById("cart-items");

    const cartTotal = document.getElementById("cart-total");

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = "<p>Your shopping bag is empty.</p>";

        cartTotal.innerHTML = "";

        return;
    }

    let total = 0;

    cart.forEach(item => {

        total += item.price * item.quantity;

        cartItems.innerHTML += `

            <div class="cart-item">

                <img src="${item.image}" alt="${item.name}"
                    onerror="this.onerror=null;this.src='images/placeholder.jpg';">

                <div class="cart-item-info">

                    <h4>${item.name}</h4>

                    <p>₹${item.price.toLocaleString("en-IN")}</p>

                    <p>Size: ${item.size}</p>

                    <div class="quantity-controls">

                        <button onclick="changeQuantity(${item.id}, '${item.size}', -1)">−</button>

                        <span>${item.quantity}</span>

                        <button onclick="changeQuantity(${item.id}, '${item.size}', 1)">+</button>

                    </div>

                </div>

                <button class="remove-btn"
                    onclick="removeFromCart(${item.id}, '${item.size}')">
                    Remove
                </button>

            </div>
        `;
    });

    cartTotal.innerHTML =
        `Total: ₹${total.toLocaleString("en-IN")}`;
}


// ======================================
// 10. CHANGE QUANTITY
// ======================================

function changeQuantity(id, size, change) {

    const item = cart.find(
        item => item.id === id && item.size === size
    );

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {

        cart = cart.filter(
            item => !(item.id === id && item.size === size)
        );
    }

    saveData();

    renderCart();
}


// ======================================
// 11. REMOVE FROM CART
// ======================================

function removeFromCart(id, size) {

    cart = cart.filter(
        item => !(item.id === id && item.size === size)
    );

    saveData();

    renderCart();
}


// ======================================
// 12. WISHLIST
// ======================================

function toggleWishlist(id) {

    if (wishlist.includes(id)) {

        wishlist = wishlist.filter(item => item !== id);

    } else {

        wishlist.push(id);
    }

    saveData();

    renderProducts();
}


function showWishlist() {

    const wishlistItems = document.getElementById("wishlist-items");

    wishlistItems.innerHTML = "";

    if (wishlist.length === 0) {

        wishlistItems.innerHTML = "<p>Your wishlist is empty.</p>";

    } else {

        wishlist.forEach(id => {

            const product = products.find(item => item.id === id);

            if (!product) return;

            wishlistItems.innerHTML += `

                <div class="wishlist-item">

                    <img src="${product.image}" alt="${product.name}"
                        onerror="this.onerror=null;this.src='images/placeholder.jpg';">

                    <div class="wishlist-item-info">

                        <h4>${product.name}</h4>

                        <p>₹${product.price.toLocaleString("en-IN")}</p>

                        <button class="add-btn"
                            onclick="addToCart(${product.id});">
                            Add to Bag
                        </button>

                    </div>

                    <button class="remove-btn"
                        onclick="toggleWishlist(${product.id}); showWishlist()">
                        Remove
                    </button>

                </div>
            `;
        });
    }

    openModal("wishlist-modal");
}


// ======================================
// 13. CHECKOUT
// ======================================

function openCheckout() {

    if (cart.length === 0) {

        alert("Your shopping bag is empty!");

        return;
    }

    closeModal("cart-modal");

    let total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    document.getElementById("checkout-summary").innerHTML = `
        <strong>Order Summary</strong><br>
        Items: ${cart.reduce((sum, item) => sum + item.quantity, 0)}<br>
        Total Amount: ₹${total.toLocaleString("en-IN")}
    `;

    openModal("checkout-modal");
}


// ======================================
// 14. PLACE ORDER
// ======================================

function placeOrder(event) {

    event.preventDefault();

    if (cart.length === 0) {

        alert("Your shopping bag is empty!");

        closeModal("checkout-modal");

        return;
    }

    const orderNumber = "SH" + Date.now().toString().slice(-8);

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    lastOrder = {
        orderNumber: orderNumber,

        customer: {
            name: document.getElementById("customer-name").value,
            phone: document.getElementById("customer-phone").value,
            email: document.getElementById("customer-email").value,
            address: document.getElementById("customer-address").value,
            city: document.getElementById("customer-city").value,
            pincode: document.getElementById("customer-pincode").value
        },

        products: cart.map(item => ({...item})),

        total: total,

        date: new Date().toLocaleString("en-IN")
    };

    // Save demo order in this browser

    let orders = JSON.parse(localStorage.getItem("stylehub-orders")) || [];

    orders.push(lastOrder);

    localStorage.setItem("stylehub-orders", JSON.stringify(orders));

    // Clear shopping cart

    cart = [];

    saveData();

    document.getElementById("checkout-form").reset();

    closeModal("checkout-modal");

    document.getElementById("order-number").textContent =
        "Order ID: " + orderNumber;

    openModal("success-modal");
}


// ======================================
// 15. FINISH ORDER
// ======================================

function finishOrder() {

    closeModal("success-modal");

    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });
}


// ======================================
// 16. MODAL FUNCTIONS
// ======================================

function openModal(id) {

    document.getElementById(id).style.display = "flex";
}

function closeModal(id) {

    document.getElementById(id).style.display = "none";
}


// Close modal when clicking outside

window.addEventListener("click", function(event) {

    if (event.target.classList.contains("modal")) {

        event.target.style.display = "none";
    }
});


// ======================================
// 17. NEWSLETTER
// ======================================

function subscribe(event) {

    event.preventDefault();

    const email = document.getElementById("newsletter-email").value;

    alert("Thank you for subscribing!");

    document.getElementById("newsletter-email").value = "";
}


// ======================================
// 18. INITIALIZE WEBSITE
// ======================================

renderProducts();

updateCounts();
