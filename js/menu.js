/* =====================================
   ZENZANA - MENU DATA & RENDERING
===================================== */

/* =====================================
   CATEGORIES
===================================== */

const menuCategoriesData = [
    {
        id: "sandwich",
        name: "ساندويتش زنزانة",
        icon: "🥪",
        image: "assets/Delicious chicken sandwich.jfif"
    },
    {
        id: "pasta",
        name: "زنزانة باستا وايت صوص",
        icon: "🍝",
        image: "assets/Extra Creamy Macaroni Bechamel with Golden Crust ✨.jfif"
    },
    {
        id: "crepe-mix",
        name: "ميكسات كريب زنزانة",
        icon: "🌯",
        image: "assets/download (1).jpg"
    },
    {
        id: "crepe",
        name: "كريب زنزانة",
        icon: "🌮",
        image: "assets/download.jpg"
    },
    {
        id: "broast",
        name: "بروست زنزانة",
        icon: "🍗",
        image: "assets/Broasted Chicken Meal _  Fries Chicken.jfif"
    },
    {
        id: "extras",
        name: "زنزانة اكسترا",
        icon: "🍟",
        image: "assets/Cheese loaded tub of crispy fries Stock Photo.jfif"
    },
    {
        id: "beef-burger",
        name: "برجر زنزانة - بيف برجر",
        icon: "🍔",
        image: "assets/download (4).jfif"
    },
    {
        id: "chicken-burger",
        name: "برجر زنزانة - فرايد تشيكن",
        icon: "🍔",
        image: "assets/Yammy.jfif"
    },
    {
        id: "waffle",
        name: "وافل زنزانة",
        icon: "🧇",
        image: "assets/Recette Cuisine facile.jfif"
    },
    {
        id: "hawawshi",
        name: "حواوشي زنزانة",
        icon: "🥙",
        image: "assets/download (3).jpg"
    }
];


/* =====================================
   PRODUCTS
   كل اختيار سعر له ID مستقل
===================================== */

let menuProducts = [];

let nextProductId = 1;

function addMenuProduct(category, name, price, options = {}) {

    menuProducts.push({
        id: nextProductId++,
        category,
        name,
        price,
        image: options.image || "",
        description: options.description || "",
        variantLabel: options.variantLabel || "",
        groupId: options.groupId || null,
        displayType: options.displayType || "card"
    });
}


/* =====================================
   1. SANDWICHES
===================================== */

const sandwichItems = [
    ["بطاطس", 35, 30],
    ["بطاطس موتزريلا", 40, 35],
    ["بطاطس شيدر", 40, 35],
    ["تشيكن شاورما", 80, 75],
    ["شيش طاووق", 80, 75],
    ["تشيكن بانية", 80, 75],
    ["تشيكن استريس", 80, 75],
    ["تشيكن كرانشي", 85, 80],
    ["كبدة", 50, 40],
    ["سجق", 50, 40],
    ["هوت دوج", 50, 45]
];

sandwichItems.forEach((item, index) => {

    const groupId = `sandwich-${index}`;

    addMenuProduct("sandwich", item[0], item[1], {
        variantLabel: "فرنساوي",
        groupId
    });

    addMenuProduct("sandwich", item[0], item[2], {
        variantLabel: "سوري",
        groupId
    });

});


/* =====================================
   2. PASTA
===================================== */

const pastaItems = [
    ["باستا كبدة", 85],
    ["باستا سجق", 85],
    ["باستا بشاميل", 90],
    ["باستا جرسكو", 90],
    ["باستا تشيكن الفريدو", 90],
    ["باستا تشيكن استريس", 90],
    ["باستا تشيكن كرانشي", 100],
    ["باستا تشيكن رانش", 90],
    ["باستا تشيكن مشروم", 90],
    ["باستا تشيكن سوبريم", 100],
    ["باستا تشيكن ميكس", 110]
];

pastaItems.forEach(item => {
    addMenuProduct("pasta", item[0], item[1]);
});


/* =====================================
   3. CREPE MIXES
===================================== */

const crepeMixItems = [
    ["كريب ميكس فراخ", 90, "استريس + شاورما"],
    ["كريب ميكس لحوم", 90, "برجر + هوت دوج"],
    ["كريب ميكس أجرام", 90, "استريس + شاورما + بطاطس"],
    ["كريب ميكس اعدام", 90, "استريس + شاورما + هوت دوج"],
    ["كريب ميكس مودب", 90, "برجر + هوت دوج + بطاطس"],
    ["كريب ميكس جن", 70, "موتزريلا + رومي + شيدر"],
    ["كريب ديناميت", 100, "استريس + برجر + شاورما + بطاطس"]
];

crepeMixItems.forEach(item => {
    addMenuProduct("crepe-mix", item[0], item[1], {
        description: item[2],
        displayType: "compact"
    });
});


/* =====================================
   4. CREPE
===================================== */

const crepeItems = [
    ["كريب بطاطس", 50],
    ["كريب كبدة", 70],
    ["كريب سجق", 70],
    ["كريب هوت دوج", 70],
    ["كريب برجر فريش", 80],
    ["كريب تشيكن شاورما", 75],
    ["كريب شيش طاووق", 80],
    ["كريب تشيكن بانية بلدي", 85],
    ["كريب تشيكن استريس", 80],
    ["كريب تشيكن كرانشي", 85],
    ["كريب تشيكن سوبريم", 85],
    ["كريب تشيكن رانش", 85]
];

crepeItems.forEach(item => {
    addMenuProduct("crepe", item[0], item[1], {
        displayType: "compact"
    });
});


/* =====================================
   5. BROAST
===================================== */

const broastDescription =
    "طبق ارز + عيش سوري + علبة تومية + بطاطس";

const broastItems = [
    ["وجبة بروست ٢ قطعة وراك", 110],
    ["وجبة بروست ٢ قطعة صدر", 135],
    ["وجبة بروست ٢ قطعة وراك + ١ قطعة استريس", 140],
    ["وجبة بروست ٢ قطعة وراك + ٢ قطعة صدر", 200],
    ["وجبة بروست ٢ قطعة صدر + ٤ قطع وراك", 280],
    ["وجبة بروست ٤ قطع وراك + ٤ قطع صدر", 380]
];

broastItems.forEach(item => {
    addMenuProduct("broast", item[0], item[1], {
        description: broastDescription
    });
});


/* =====================================
   6. EXTRAS
===================================== */

const extrasItems = [
    ["بطاطس", 35],
    ["بطاطس جبنة", 50],
    ["كولو سلو", 10],
    ["كومبو", 50],
    ["كانز", 20],
    ["مياة", 15],
    ["تومية", 10],
    ["ليزو تشيكن", 75]
];

extrasItems.forEach(item => {
    addMenuProduct("extras", item[0], item[1]);
});


/* =====================================
   7. BEEF BURGER
===================================== */

const beefBurgerItems = [
    ["كلاسيك برجر", 90, 150],
    ["رانش برجر", 110, 170],
    ["مشروم برجر", 120, 180],
    ["اسبيشيال برجر", 140, 190]
];

beefBurgerItems.forEach((item, index) => {

    const groupId = `beef-burger-${index}`;

    addMenuProduct("beef-burger", item[0], item[1], {
        variantLabel: "برجر",
        groupId
    });

    addMenuProduct("beef-burger", item[0], item[2], {
        variantLabel: "دبل",
        groupId
    });

});


/* =====================================
   8. CHICKEN BURGER
===================================== */

const chickenBurgerItems = [
    ["كلاسيك تشيكن", 85, 150],
    ["تركي تشيكن", 100, 150],
    ["اسبيشيال تشيكن", 130, 170]
];

chickenBurgerItems.forEach((item, index) => {

    const groupId = `chicken-burger-${index}`;

    addMenuProduct("chicken-burger", item[0], item[1], {
        variantLabel: "برجر",
        groupId
    });

    addMenuProduct("chicken-burger", item[0], item[2], {
        variantLabel: "دبل",
        groupId
    });

});


/* =====================================
   9. WAFFLE
===================================== */

const waffleItems = [
    ["وافل شيكولانة", 30],
    ["وافل وايت شيكولانة", 35],
    ["وافل لوتس", 35],
    ["وافل بونيو", 35],
    ["وافل هوهوز", 35],
    ["وافل شيكولانة موز", 35],
    ["وافل ميكس شيكولانة", 35],
    ["وافل ميكس فواكه", 40],
    ["كريب شيكولانة", 45],
    ["كريب بونيو", 50],
    ["كريب هوهوز", 50],
    ["كريب شيكولانة موز", 50]
];

waffleItems.forEach(item => {
    addMenuProduct("waffle", item[0], item[1]);
});


/* =====================================
   10. HAWAWSHI
===================================== */

const hawawshiDescription =
    "يقدم مع بطاطس بصوص الجبنة الشيدر - لحمة 100%";

const hawawshiItems = [
    ["حواوشي لحمة فريش", 60],
    ["حواوشي لحمة موتزريلا", 70],
    ["حواوشي لحمة شيدر", 70],
    ["حواوشي لحمة سجق", 75]
];

hawawshiItems.forEach(item => {
    addMenuProduct("hawawshi", item[0], item[1], {
        description: hawawshiDescription
    });
});


/* =====================================
   OFFERS
   لا توجد عروض مؤكدة حاليًا
===================================== */

const menuOffers = [];


/* =====================================
   HELPERS
===================================== */

function formatPrice(price) {
    return `${price} جنيه`;
}

function getProductById(id) {
    return menuProducts.find(product => product.id === Number(id));
}

function normalizeSearchText(text) {
    return String(text || "")
        .toLowerCase()
        .replace(/[أإآ]/g, "ا")
        .replace(/ة/g, "ه")
        .replace(/ى/g, "ي")
        .trim();
}


/* =====================================
   HOME CATEGORIES
===================================== */

function renderHomeCategories() {

    const container = document.getElementById("categoriesList");

    if (!container) return;

    container.innerHTML = menuCategoriesData.map(category => `
        <button
            class="home-category-card"
            type="button"
            data-category="${category.id}"
            onclick="selectMenuCategory('${category.id}')"
        >
            <div class="home-category-image">
                <img
                    src="${category.image}"
                    alt="${category.name}"
                    loading="lazy"
                    onerror="this.style.display='none'; this.parentElement.classList.add('no-image');"
                >

                <span class="category-fallback">${category.icon}</span>

                <div class="home-category-overlay"></div>
            </div>

            <div class="home-category-info">
                <h3>${category.name}</h3>
                <span class="category-arrow">
                    <i class="fas fa-arrow-left"></i>
                </span>
            </div>
        </button>
    `).join("");
}


/* =====================================
   MENU CATEGORIES
===================================== */

function renderMenuCategories() {

    const container = document.getElementById("menuCategories");

    if (!container) return;

    const allCategories = [
        { id: "all", name: "كل الأقسام", icon: "🍽️" },
        ...menuCategoriesData
    ];

    container.innerHTML = allCategories.map(category => `
        <button
            class="menu-category-btn ${activeMenuCategory === category.id ? "active" : ""}"
            type="button"
            data-category="${category.id}"
            onclick="selectMenuCategory('${category.id}')"
        >
            <span class="category-btn-icon">${category.icon}</span>
            <span>${category.name}</span>
        </button>
    `).join("");
}


/* =====================================
   PRODUCT CARD
===================================== */

function createProductCard(product) {

    const groupProducts = product.groupId
        ? menuProducts.filter(item => item.groupId === product.groupId)
        : [product];

    const isCompact = product.displayType === "compact";

    const variantButtons = groupProducts.map(item => `
        <button
            class="add-to-cart-btn variant-add-btn"
            type="button"
            data-add-product="${item.id}"
        >
            ${item.variantLabel
                ? `${item.variantLabel} - ${formatPrice(item.price)}`
                : `أضف للسلة - ${formatPrice(item.price)}`
            }
        </button>
    `).join("");

    return `
        <article class="product-card ${isCompact ? "compact-product-card" : ""}">

            <div class="product-info">

                <h3 class="product-name">
                    ${product.name}
                </h3>

                ${product.description ? `
                    <p class="product-description">
                        ${product.description}
                    </p>
                ` : ""}

            </div>

            <div class="product-actions">
                ${variantButtons}
            </div>

        </article>
    `;
}


/* =====================================
   RENDER MENU PRODUCTS
===================================== */

let activeMenuCategory = "all";

function renderMenuProducts(categoryId = activeMenuCategory) {

    const container = document.getElementById("menuContent");

    if (!container) return;

    activeMenuCategory = categoryId;

    const searchInput = document.getElementById("menuSearch");
    const searchText = normalizeSearchText(searchInput?.value || "");

    let filteredProducts = menuProducts;

    if (categoryId !== "all") {
        filteredProducts = filteredProducts.filter(
            product => product.category === categoryId
        );
    }

    if (searchText) {
        filteredProducts = filteredProducts.filter(product => {

            const searchableText = normalizeSearchText(
                product.name + " " + product.description
            );

            return searchableText.includes(searchText);
        });
    }

    if (filteredProducts.length === 0) {
        container.innerHTML = `
            <div class="empty-menu">
                <span>🔎</span>
                <h3>ملقيناش الصنف ده</h3>
                <p>جرب تبحث باسم تاني</p>
            </div>
        `;
        return;
    }

    // تجميع المنتجات التي لها أكثر من اختيار سعر
    function groupProducts(products) {

        const groupedProducts = [];

        products.forEach(product => {

            const groupKey = product.groupId || `single-${product.id}`;

            const existingGroup = groupedProducts.find(
                group => group.key === groupKey
            );

            if (existingGroup) {
                existingGroup.products.push(product);
            } else {
                groupedProducts.push({
                    key: groupKey,
                    products: [product]
                });
            }

        });

        return groupedProducts;
    }

    // عرض كروت المنتجات
    function renderProductCards(products) {

        return groupProducts(products).map(group => {
            return createProductCard(group.products[0]);
        }).join("");

    }

    // الفواصل تظهر فقط عند عرض المنيو بالكامل بدون بحث
    const showDividers = categoryId === "all" && !searchText;

    if (showDividers) {

        // صور الفواصل التسعة
        const dividerImages = [
            "assets/divider-1.jpg.jfif",
            "assets/divider-2.jpg.jfif",
            "assets/divider-3.jpg.jfif",
            "assets/divider-4.jpg.jfif",
            "assets/divider-5.jpg.jfif",
            "assets/divider-6.jpg.jfif",
            "assets/divider-7.jpg.jfif",
            "assets/divider-8.jpg.jfif",
            "assets/divider-9.jpg.jfif"
        ];

        const sections = menuCategoriesData.map((category, index) => {

            const categoryProducts = filteredProducts.filter(
                product => product.category === category.id
            );

            if (categoryProducts.length === 0) return "";

            // كروت منتجات القسم
            const productsHTML = `
                <div class="menu-category-section">
                    ${renderProductCards(categoryProducts)}
                </div>
            `;

            // لا نضيف فاصل بعد القسم الأخير
            const dividerHTML = index < menuCategoriesData.length - 1 ? `
                <div class="menu-image-divider">

                    <img
                        src="${dividerImages[index]}"
                        alt="ZenZana Food"
                        loading="lazy"
                        onerror="this.style.display='none'"
                    >

                    <div class="menu-divider-overlay">
                        <span>ZENZANA</span>
                        <p>الطعم اللي يستاهل التجربة ❤️</p>
                    </div>

                </div>
            ` : "";

            return productsHTML + dividerHTML;

        });

        container.innerHTML = sections.join("");

        return;
    }

    // العرض العادي عند اختيار قسم أو البحث
    container.innerHTML = renderProductCards(filteredProducts);

}

/* =====================================
   CATEGORY SELECTION
===================================== */

function selectMenuCategory(categoryId) {

    renderMenuProducts(categoryId);

    document.querySelectorAll("[data-category]").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.category === categoryId
        );
    });

    const menuSection = document.getElementById("menuContent");

    if (menuSection) {
        menuSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }
}


/* =====================================
   OFFERS
===================================== */

function renderOffers() {

    const container = document.getElementById("offersGrid");

    if (!container) return;

    if (!menuOffers.length) {
        container.innerHTML = "";
        return;
    }

    container.innerHTML = menuOffers.map(offer => `
        <article class="offer-card">
            <h3>${offer.name}</h3>
            <p>${offer.description || ""}</p>
            <strong>${formatPrice(offer.price)}</strong>
            <button
                type="button"
                data-add-offer="${offer.id}"
            >
                أضف للسلة
            </button>
        </article>
    `).join("");
}


/* =====================================
   SEARCH
===================================== */

function setupMenuSearch() {

    const searchInput = document.getElementById("menuSearch");

    if (!searchInput) return;

    searchInput.addEventListener("input", () => {
        renderMenuProducts(activeMenuCategory);
    });

}


/* =====================================
   INITIALIZE MENU
===================================== */

function initializeMenu() {

    renderHomeCategories();
    renderMenuCategories();
    renderMenuProducts("all");
    renderOffers();
    setupMenuSearch();

}

document.addEventListener("DOMContentLoaded", initializeMenu);
