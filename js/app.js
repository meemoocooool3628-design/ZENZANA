/* =====================================
   ZENZANA - MAIN APP
===================================== */


/* =====================================
   MOBILE NAVIGATION
===================================== */

function setupMobileNavigation() {

    const menuButton = document.getElementById("mobileMenuBtn");
    const mobileNav = document.getElementById("mobileNav");

    if (!menuButton || !mobileNav) return;

    menuButton.addEventListener("click", () => {

        const isOpen = mobileNav.classList.toggle("active");

        menuButton.classList.toggle("active", isOpen);

        menuButton.setAttribute("aria-expanded", isOpen);

        menuButton.innerHTML = isOpen
            ? '<i class="fa-solid fa-xmark"></i>'
            : '<i class="fa-solid fa-bars"></i>';

    });


    // إغلاق القائمة بعد الضغط على أي رابط
    mobileNav.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            mobileNav.classList.remove("active");
            menuButton.classList.remove("active");

            menuButton.setAttribute("aria-expanded", "false");

            menuButton.innerHTML =
                '<i class="fa-solid fa-bars"></i>';

        });

    });


    // إغلاق القائمة عند الضغط خارجها
    document.addEventListener("click", event => {

        if (
            !mobileNav.contains(event.target) &&
            !menuButton.contains(event.target)
        ) {

            mobileNav.classList.remove("active");
            menuButton.classList.remove("active");

            menuButton.setAttribute("aria-expanded", "false");

            menuButton.innerHTML =
                '<i class="fa-solid fa-bars"></i>';

        }

    });

}


/* =====================================
   FLOATING WHATSAPP BUTTON
===================================== */

function setupFloatingWhatsApp() {

    const whatsappButton = document.getElementById("floatingWhatsapp");

    if (!whatsappButton) return;

    // استخدم نفس رقم المطعم الموجود في checkout.js
    const phone = RESTAURANT_WHATSAPP;

    if (
        !phone ||
        phone.includes("X")
    ) {
        whatsappButton.style.display = "none";
        return;
    }

    whatsappButton.href = `https://wa.me/${phone}`;

    whatsappButton.target = "_blank";

    whatsappButton.rel = "noopener noreferrer";

}


/* =====================================
   SMOOTH SCROLL
===================================== */

function setupSmoothScroll() {

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    });

}


/* =====================================
   HEADER SCROLL EFFECT
===================================== */

function setupHeaderScroll() {

    const header = document.querySelector(".site-header");

    if (!header) return;

    window.addEventListener("scroll", () => {

        header.classList.toggle(
            "scrolled",
            window.scrollY > 30
        );

    }, { passive: true });

}


/* =====================================
   CLOSE CHECKOUT WITH ESCAPE
===================================== */

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeCheckout();
    }

});


/* =====================================
   INITIALIZE APP
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    setupMobileNavigation();

    setupFloatingWhatsApp();

    setupSmoothScroll();

    setupHeaderScroll();

    updateCartCount();

});