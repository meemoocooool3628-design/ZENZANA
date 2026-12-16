/* =====================================
   ZENZANA - CHECKOUT
===================================== */

// رقم واتساب المطعم
// اكتبه بكود الدولة بدون + أو مسافات
// مثال مصر: 201xxxxxxxxx

const RESTAURANT_WHATSAPP = "201158066714";


/* =====================================
   CHECKOUT ELEMENTS
===================================== */

function openCheckout() {

    if (!Array.isArray(cart) || cart.length === 0) {
        alert("السلة فارغة!");
        return;
    }

    closeCart();

    const overlay = document.getElementById("checkoutOverlay");
    const modal = document.getElementById("checkoutModal");

    if (!overlay || !modal) return;

    overlay.classList.add("active");
    modal.classList.add("active");

    document.body.style.overflow = "hidden";

}


function closeCheckout() {

    const overlay = document.getElementById("checkoutOverlay");
    const modal = document.getElementById("checkoutModal");

    if (!overlay || !modal) return;

    overlay.classList.remove("active");
    modal.classList.remove("active");

    document.body.style.overflow = "";

}


/* =====================================
   DELIVERY / PICKUP
===================================== */

function setupOrderType() {

    const orderTypes = document.querySelectorAll(
        'input[name="orderType"]'
    );

    const addressGroup = document.getElementById("addressGroup");
    const addressInput = document.getElementById("customerAddress");

    function updateOrderType() {

        const selectedType = document.querySelector(
            'input[name="orderType"]:checked'
        );

        const isDelivery = selectedType?.value === "delivery";

        if (addressGroup) {
            addressGroup.classList.toggle("active", isDelivery);
        }

        if (addressInput) {
            addressInput.required = isDelivery;

            if (!isDelivery) {
                addressInput.value = "";
            }
        }

    }

    orderTypes.forEach(input => {
        input.addEventListener("change", updateOrderType);
    });

    // ضبط الحالة عند تحميل الصفحة
    updateOrderType();

}


/* =====================================
   BUILD WHATSAPP MESSAGE
===================================== */

function buildWhatsAppMessage(customer) {

    let message = "";

    message += "🍔 *طلب جديد من ZenZana*\n";
    message += "━━━━━━━━━━━━━━\n\n";

    message += "👤 *بيانات العميل*\n";
    message += `الاسم: ${customer.name}\n`;
    message += `رقم الهاتف: ${customer.phone}\n`;

    if (customer.orderType === "delivery") {

        message += "نوع الطلب: توصيل 🚚\n";
        message += `العنوان: ${customer.address}\n`;

    } else {

        message += "نوع الطلب: استلام من المطعم 🏪\n";

    }

    message += "\n━━━━━━━━━━━━━━\n";
    message += "🛒 *تفاصيل الطلب*\n\n";

    cart.forEach((item, index) => {

        message += `${index + 1}- ${item.name}\n`;
        message += `   الكمية: ${item.quantity}\n`;
        message += `   السعر: ${formatPrice(item.price * item.quantity)}\n\n`;

    });

    message += "━━━━━━━━━━━━━━\n";
    message += `💰 *الإجمالي: ${formatPrice(getCartTotal())}*\n`;

    if (customer.notes) {

        message += "\n📝 *ملاحظات الطلب*\n";
        message += `${customer.notes}\n`;

    }

    message += "\n━━━━━━━━━━━━━━\n";
    message += "تم إرسال الطلب من موقع ZenZana ❤️";

    return message;

}


/* =====================================
   SEND ORDER TO WHATSAPP
===================================== */

function sendOrderToWhatsApp(customer) {

    if (!Array.isArray(cart) || cart.length === 0) {
        alert("السلة فارغة!");
        return;
    }

    const phone = RESTAURANT_WHATSAPP.trim();

    if (
        !phone ||
        phone.includes("X") ||
        !/^\d{8,15}$/.test(phone)
    ) {
        alert("من فضلك أضف رقم واتساب المطعم الصحيح داخل ملف checkout.js");
        return;
    }

    const message = buildWhatsAppMessage(customer);

    const whatsappURL =
        `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");

}


/* =====================================
   FORM SUBMISSION
===================================== */

function setupCheckoutForm() {

    const form = document.getElementById("checkoutForm");

    if (!form) return;

    form.addEventListener("submit", event => {

        event.preventDefault();

        if (!form.reportValidity()) return;

        if (!Array.isArray(cart) || cart.length === 0) {
            alert("السلة فارغة!");
            closeCheckout();
            return;
        }

        const nameInput = document.getElementById("customerName");
        const phoneInput = document.getElementById("customerPhone");
        const addressInput = document.getElementById("customerAddress");
        const notesInput = document.getElementById("orderNotes");

        const name = nameInput?.value.trim() || "";
        const phone = phoneInput?.value.trim() || "";

        const orderType = document.querySelector(
            'input[name="orderType"]:checked'
        )?.value;

        const address = addressInput?.value.trim() || "";
        const notes = notesInput?.value.trim() || "";

        if (!name || !phone || !orderType) {
            alert("من فضلك أكمل البيانات المطلوبة.");
            return;
        }

        if (orderType === "delivery" && !address) {
            alert("من فضلك اكتب عنوان التوصيل.");
            addressInput?.focus();
            return;
        }

        const customer = {
            name,
            phone,
            orderType,
            address,
            notes
        };

        sendOrderToWhatsApp(customer);

    });

}


/* =====================================
   INITIALIZE CHECKOUT
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    const checkoutButton = document.getElementById("checkoutBtn");
    const closeButton = document.getElementById("closeCheckout");
    const overlay = document.getElementById("checkoutOverlay");
    const modal = document.getElementById("checkoutModal");

    if (checkoutButton) {
        checkoutButton.addEventListener("click", openCheckout);
    }

    if (closeButton) {
        closeButton.addEventListener("click", closeCheckout);
    }

    // الإغلاق عند الضغط على الخلفية فقط
    if (overlay) {
        overlay.addEventListener("click", event => {

            if (event.target === overlay) {
                closeCheckout();
            }

        });
    }

    // منع الضغط داخل النافذة من الوصول للخلفية
    if (modal) {
        modal.addEventListener("click", event => {
            event.stopPropagation();
        });
    }

    setupOrderType();
    setupCheckoutForm();

});