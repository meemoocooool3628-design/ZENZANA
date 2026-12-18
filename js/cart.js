/* =====================================
   ZENZANA - SHOPPING CART
===================================== */


/* =====================================
   LOAD SAVED CART
===================================== */

let cart = [];

try {

    const savedCart = JSON.parse(
        localStorage.getItem("zenzana_cart")
    );

    if (Array.isArray(savedCart)) {

        cart = savedCart
            .filter(item => {

                return (
                    item &&
                    Number.isFinite(Number(item.id)) &&
                    Number.isFinite(Number(item.price)) &&
                    Number(item.price) >= 0 &&
                    Number.isInteger(Number(item.quantity)) &&
                    Number(item.quantity) > 0 &&
                    typeof item.name === "string"
                );

            })
            .map(item => ({

                id: Number(item.id),

                name: item.name,

                variantLabel: item.variantLabel || "",

                price: Number(item.price),

                image: item.image || "",

                quantity: Number(item.quantity),

                type: item.type === "offer" ? "offer" : "product"

            }));

    }

} catch (error) {

    cart = [];

}


/* =====================================
   SAVE CART
===================================== */

function saveCart() {

    try {

        localStorage.setItem(
            "zenzana_cart",
            JSON.stringify(cart)
        );

    } catch (error) {

        console.error("تعذر حفظ السلة:", error);

    }

}


/* =====================================
   GET PRODUCT DATA
===================================== */

function getCartProduct(id) {

    const productId = Number(id);

    const product = menuProducts.find(
        item => item.id === productId
    );

    if (product) {

        return {
            ...product,
            type: "product"
        };

    }

    const offer = menuOffers.find(
        item => item.id === productId
    );

    if (offer) {

        return {
            ...offer,
            type: "offer"
        };

    }

    return null;

}


/* =====================================
   ADD TO CART
===================================== */

function addToCart(id) {

    const item = getCartProduct(id);

    if (!item || item.active === false) return;

    const itemId = Number(id);

    const itemPrice = Number(item.price);

    if (!Number.isFinite(itemPrice) || itemPrice < 0) {
        return;
    }

    const existingItem = cart.find(
        cartItem => cartItem.id === itemId
    );

    if (existingItem) {

        existingItem.quantity += 1;

    } else {

        cart.push({

            id: itemId,

            name: item.name,

            variantLabel: item.variantLabel || "",

            price: itemPrice,

            image: item.image || "",

            quantity: 1,

            type: item.type

        });

    }

    saveCart();

    renderCart();

    updateCartCount();

    openCart();

}


/* =====================================
   ADD PRODUCT / OFFER BUTTONS
===================================== */

document.addEventListener("click", event => {

    const productButton = event.target.closest(
        "[data-add-product]"
    );

    const offerButton = event.target.closest(
        "[data-add-offer]"
    );

    if (productButton) {

        addToCart(productButton.dataset.addProduct);

        return;

    }

    if (offerButton) {

        addToCart(offerButton.dataset.addOffer);

    }

});


/* =====================================
   INCREASE QUANTITY
===================================== */

function increaseQuantity(id) {

    const item = cart.find(
        cartItem => cartItem.id === Number(id)
    );

    if (!item) return;

    item.quantity += 1;

    saveCart();

    renderCart();

    updateCartCount();

}


/* =====================================
   DECREASE QUANTITY
===================================== */

function decreaseQuantity(id) {

    const item = cart.find(
        cartItem => cartItem.id === Number(id)
    );

    if (!item) return;

    item.quantity -= 1;

    if (item.quantity <= 0) {

        removeFromCart(id);

        return;

    }

    saveCart();

    renderCart();

    updateCartCount();

}


/* =====================================
   REMOVE ITEM
===================================== */

function removeFromCart(id) {

    cart = cart.filter(
        item => item.id !== Number(id)
    );

    saveCart();

    renderCart();

    updateCartCount();

}


/* =====================================
   CART COUNT
===================================== */

function getCartCount() {

    return cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

}


/* =====================================
   CART TOTAL
===================================== */

function getCartTotal() {

    return cart.reduce(
        (total, item) => {

            return total + (
                item.price * item.quantity
            );

        },
        0
    );

}


/* =====================================
   UPDATE HEADER CART COUNT
===================================== */

function updateCartCount() {

    const countElement = document.getElementById("cartCount");

    if (!countElement) return;

    const count = getCartCount();

    countElement.textContent = count;

    countElement.classList.toggle(
        "has-items",
        count > 0
    );

}


/* =====================================
   RENDER CART
===================================== */

function renderCart() {

    const container = document.getElementById("cartItems");

    const emptyMessage = document.getElementById("cartEmpty");

    const footer = document.getElementById("cartFooter");

    const totalElement = document.getElementById("cartTotal");

    if (!container) return;


    // السلة فارغة

    if (cart.length === 0) {

        container.innerHTML = "";

        if (emptyMessage) {
            emptyMessage.style.display = "flex";
        }

        if (footer) {
            footer.style.display = "none";
        }

        if (totalElement) {
            totalElement.textContent = formatPrice(0);
        }

        return;

    }


    // السلة تحتوي على منتجات

    if (emptyMessage) {
        emptyMessage.style.display = "none";
    }

    if (footer) {
        footer.style.display = "block";
    }


    // عرض العناصر

    container.innerHTML = cart.map(item => `

        <div class="cart-item">

            <div class="cart-item-image">

                <img
                    src="${item.image || ""}"
                    alt="${item.name}"
                    loading="lazy"
                    onerror="this.style.display='none'"
                >

            </div>


            <div class="cart-item-info">

                <h4>
                    ${item.name}
                    ${item.variantLabel ? ` - ${item.variantLabel}` : ""}
                </h4>

                <span class="cart-item-price">
                    ${formatPrice(item.price * item.quantity)}
                </span>


                <div class="cart-item-controls">

                    <button
                        class="quantity-btn"
                        type="button"
                        data-increase="${item.id}"
                        aria-label="زيادة كمية ${item.name}"
                    >
                        +
                    </button>


                    <span class="quantity-number">
                        ${item.quantity}
                    </span>


                    <button
                        class="quantity-btn"
                        type="button"
                        data-decrease="${item.id}"
                        aria-label="تقليل كمية ${item.name}"
                    >
                        −
                    </button>


                    <button
                        class="remove-cart-item"
                        type="button"
                        data-remove="${item.id}"
                        aria-label="حذف ${item.name} من السلة"
                    >
                        <i class="fa-solid fa-trash"></i>
                    </button>

                </div>

            </div>

        </div>

    `).join("");


    // تحديث الإجمالي

    if (totalElement) {

        totalElement.textContent = formatPrice(
            getCartTotal()
        );

    }

}


/* =====================================
   CART CONTROLS
===================================== */

document.addEventListener("click", event => {

    const increaseButton = event.target.closest(
        "[data-increase]"
    );

    const decreaseButton = event.target.closest(
        "[data-decrease]"
    );

    const removeButton = event.target.closest(
        "[data-remove]"
    );


    if (increaseButton) {

        increaseQuantity(
            increaseButton.dataset.increase
        );

        return;

    }


    if (decreaseButton) {

        decreaseQuantity(
            decreaseButton.dataset.decrease
        );

        return;

    }


    if (removeButton) {

        removeFromCart(
            removeButton.dataset.remove
        );

    }

});


/* =====================================
   OPEN CART
===================================== */

function openCart() {

    const drawer = document.getElementById("cartDrawer");

    const overlay = document.getElementById("cartOverlay");

    if (!drawer || !overlay) return;

    drawer.classList.add("active");

    overlay.classList.add("active");

    document.body.style.overflow = "hidden";

}


/* =====================================
   CLOSE CART
===================================== */

function closeCart() {

    const drawer = document.getElementById("cartDrawer");

    const overlay = document.getElementById("cartOverlay");

    if (!drawer || !overlay) return;

    drawer.classList.remove("active");

    overlay.classList.remove("active");

    document.body.style.overflow = "";

}


/* =====================================
   CART BUTTONS
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    const cartButton = document.getElementById("cartBtn");

    const closeButton = document.getElementById("closeCart");

    const overlay = document.getElementById("cartOverlay");


    if (cartButton) {

        cartButton.addEventListener("click", openCart);

    }


  if (cartButton) {

    cartButton.addEventListener("click", () => {

        const drawer = document.getElementById("cartDrawer");

        if (drawer.classList.contains("active")) {
            closeCart();
        } else {
            openCart();
        }

    });

}


    if (overlay) {

        overlay.addEventListener("click", closeCart);

    }


    renderCart();

    updateCartCount();

});


/* =====================================
   ESCAPE KEY
===================================== */

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        closeCart();

    }

});
