// FuryMart - cart + category filtering
// Cart is stored in localStorage so it carries over between pages.

function getCart() {
    const stored = localStorage.getItem("furymart_cart");
    return stored ? JSON.parse(stored) : [];
}

function saveCart(cart) {
    localStorage.setItem("furymart_cart", JSON.stringify(cart));
}

function updateCartBadge() {
    const cart = getCart();
    const badges = document.querySelectorAll(".nav-icon-link .badge");
    badges.forEach(badge => (badge.textContent = cart.length));
}

function showToast(message) {
    let toast = document.querySelector(".cart-toast");
    if (!toast) {
        toast = document.createElement("div");
        toast.className = "cart-toast";
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 1800);
}

function addToCart(name, price) {
    const cart = getCart();
    cart.push({ name, price: parseFloat(price) });
    saveCart(cart);
    updateCartBadge();
    showToast(name + " added to cart");
}

function removeFromCart(index) {
    const cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);
    renderCartPage();
    updateCartBadge();
}

function renderCartPage() {
    const list = document.getElementById("cartItemsList");
    if (!list) return;

    const cart = getCart();
    const emptyMsg = document.getElementById("emptyCartMsg");
    const summaryBox = document.getElementById("cartSummaryBox");

    if (cart.length === 0) {
        list.innerHTML = "";
        if (emptyMsg) emptyMsg.style.display = "block";
        if (summaryBox) summaryBox.style.display = "none";
        return;
    }

    if (emptyMsg) emptyMsg.style.display = "none";
    if (summaryBox) summaryBox.style.display = "block";

    list.innerHTML = "";
    let total = 0;
    cart.forEach((item, index) => {
        total += item.price;
        const row = document.createElement("div");
        row.className = "cart-item-row";
        row.innerHTML = `
            <span>${item.name}</span>
            <div class="d-flex align-items-center gap-3">
                <span class="fw-bold">$${item.price.toFixed(2)}</span>
                <button class="cart-item-remove" onclick="removeFromCart(${index})">
                    <i class="bi bi-trash"></i>
                </button>
            </div>`;
        list.appendChild(row);
    });

    const countEl = document.getElementById("summaryCount");
    const totalEl = document.getElementById("summaryTotal");
    if (countEl) countEl.textContent = cart.length;
    if (totalEl) totalEl.textContent = "$" + total.toFixed(2);
}

// Category filter - used on categories.html
function filterCategory(category) {
    const sections = document.querySelectorAll(".category-section");
    sections.forEach(section => {
        section.style.display =
            category === "all" || section.id === category ? "block" : "none";
    });

    const cards = document.querySelectorAll(".category-card");
    cards.forEach(card => {
        card.classList.toggle("active", card.getAttribute("data-category") === category);
    });
}

document.addEventListener("DOMContentLoaded", () => {
    updateCartBadge();
    renderCartPage();

    // wire up any add-to-cart buttons that use data attributes
    document.querySelectorAll(".add-to-cart-btn[data-name]").forEach(btn => {
        btn.addEventListener("click", () => {
            addToCart(btn.getAttribute("data-name"), btn.getAttribute("data-price"));
        });
    });

    // clear cart button on cart page
    const clearBtn = document.getElementById("clearCartBtn");
    if (clearBtn) {
        clearBtn.addEventListener("click", () => {
            saveCart([]);
            renderCartPage();
            updateCartBadge();
        });
    }
});
