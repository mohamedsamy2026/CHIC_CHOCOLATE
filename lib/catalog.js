// ==================== Image Paths ====================

export const photo = (name) => `/images/photos/${name}.webp`;

export const option = (name) => `/images/options/${name}.webp`;

export const brand = (name) => `/images/brand/${name}.webp`;

export const legacy = (name) =>
    `/images/legacy/chocolatetypeimg/${encodeURIComponent(name)}.webp`;


// ==================== Settings ====================

export const settings = {
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
    apk: process.env.NEXT_PUBLIC_APK_URL || "",
    url: process.env.NEXT_PUBLIC_SITE_URL || "",
    instagram: "https://www.instagram.com/?next=%2F&hl=ar",
    snapchat: "https://www.snapchat.com/add/hamdan.haya",
};


// ==================== Categories ====================

export const categories = [
    {
        id: "custom",
        name: "شوكولاتة حسب ذوقك",
        href: "/custom-box",
        image: photo("Category_Custom_Chocolate"),
        icon: "chocolate",
    },
    {
        id: "dates",
        name: "تمر مغطس بالشوكولاتة",
        href: "/chocolate-dates",
        image: photo("Category_Dates"),
        icon: "leaf",
    },
    {
        id: "assorted",
        name: "بكجات متنوعة",
        href: "/assorted-boxes",
        image: photo("Category_Assorted"),
        icon: "gift",
    },
    {
        id: "occasions",
        name: "شوكولاتة المناسبات",
        href: "/occasions",
        image: photo("Category_Occasions"),
        icon: "cake",
    },
];


// ==================== Flavors ====================

const flavorData = [
    ["dubai", "دبي شوكولاتة", "dubai chocolate", "مقرمش"],
    ["caramel", "كراميل", "caramel", "كريمي"],
    ["rafaello", "رافايلو", "rafaello", "كريمي"],
    ["hazelnut", "بندق", "hazelnuts", "مقرمش"],
    ["oreo", "أوريو", "Oreo", "مقرمش"],
    ["cheesecake", "تشيز كيك", "cheescake", "كريمي"],
    ["nuts", "مكسرات", "nuts", "مقرمش"],
    ["mastic", "مستكة", "Mastic", "كريمي"],
    ["coffee", "قهوة", "coffee", "غني"],
    ["ferrero", "فيريرو", "ferrero", "مقرمش"],
    ["lotus", "لوتس", "lotus", "مقرمش"],
    ["pistachio", "فستق", "pistachio", "غني"],
    [
        "peanut",
        "كراميل وزبدة الفول السوداني",
        "caramelandpeanutbutter",
        "كريمي",
    ],
    ["red-velvet", "ريد فلفت", "redvelvet", "كريمي"],
    ["kinder", "كيندر", "kinder", "كريمي"],
    ["blueberry", "توت أزرق", "blueberry", "كريمي"],
    [
        "hazelnut-caramel",
        "بندق وكراميل",
        "caramelandhazelnuts",
        "غني",
    ],
    ["crunchy", "كرانشي", "crunchy", "مقرمش"],
];

export const flavors = flavorData.map(
    ([id, name, file, mood]) => ({
        id,
        name,
        image: legacy(file),
        mood,
    })
);


// ==================== Chocolate Dates ====================

const dates = [
    [64, 192, "البكج العائلي", "Dates_Box_25"],
    [36, 108, "بكج الضيافة", "Dates_Platter"],
    [25, 75, "بكج متوسط", "Featured_Dates"],
    [16, 48, "بكج العائلة", "Dates_Closed_Gift_Box"],
    [9, 27, "بكج صغير", "Category_Dates"],
];


// ==================== Assorted Boxes ====================

const assorted = [
    [64, 130, 192, "بكج عائلي", "Featured_Family_Box"],
    [36, 70, 110, "بكج الضيافة", "Shop_Family_Box"],
    [25, 50, 75, "بكج متنوع فاخر", "Featured_Assorted_25"],
    [16, 30, 45, "بكج كلاسيك", "Shop_Classic_Gift_Box"],
    [12, 25, 35, "بكج صغير", "Category_Assorted"],
];


// ==================== Products ====================

export const products = [
    ...dates.map(([pieces, price, name, img]) => ({
        id: `dates-${pieces}`,
        category: "dates",
        name: `${name} — تمر مغطس`,
        pieces,
        price,
        image: photo(img),
        available: true,
        description: "بكج تمر مغطس بالشوكولاتة مناسب للهدايا والضيافة.",
    })),

    ...assorted.map(([pieces, small, large, name, img]) => ({
        id: `assorted-${pieces}`,
        category: "assorted",
        name,
        pieces,
        price: large,
        prices: {
            small,
            large,
        },
        image: photo(img),
        available: true,
        description: "تشكيلة متنوعة من قطع الشوكولاتة، اختر حجم الحبة المناسب لك.",
    })),

    {
        id: "custom-chocolate",
        category: "custom",
        name: "شوكولاتة حسب ذوقك",
        price: 2,
        image: photo("Category_Custom_Chocolate"),
        available: true,
        description: "اختر نكهاتك وكمياتك وألوانك لتكوين علبتك.",
    },

    {
        id: "occasion-chocolate",
        category: "occasions",
        name: "شوكولاتة المناسبات",
        price: 3,
        image: photo("Shop_Occasion_Chocolate"),
        available: true,
        description: "شوكولاتة مخصصة لمناسبتك، مع اختيار الألوان والعبارات والتغليف.",
    },
];


// ==================== Featured Products ====================

export const featured = [
    "assorted-64",
    "dates-25",
    "assorted-25",
    "assorted-16",
    "dates-36",
].map((id) => products.find((p) => p.id === id));


// ==================== Occasions ====================

export const occasions = [
    ["wedding", "زواج", "Wedding_Photography", "rings"],
    ["birthday", "أعياد الميلاد", "Birthday_Photography", "cake"],
    ["graduation", "تخرج", "Graduation_Photography", "graduation"],
    ["baby", "مولود جديد", "Shop_Occasion_Chocolate", "baby"],
    ["engagement", "خطوبة", "Category_Occasions", "heart"],
    ["ramadan", "رمضان", "Ramadan_Photography", "moon"],
    ["eid", "الأعياد", "Eid_Photography", "gift"],
    ["other", "مناسبة أخرى", "Occasions_Gift_Box", "gift"],
].map(([id, name, img, icon]) => ({
    id,
    name,
    image: photo(img),
    icon,
}));


// ==================== Box Shapes ====================

export const shapes = [
    ["rectangle", "مستطيل", "Box_Rectangle"],
    ["square", "مربع", "Box_Square"],
    ["round", "دائري", "Box_Round"],
    ["heart", "قلب", "Box_Heart"],
    ["hexagon", "سداسي", "Box_Hexagonal"],
].map(([id, name, img]) => ({
    id,
    name,
    image: option(img),
    extra: null,
}));


// ==================== Packaging ====================

export const packaging = [
    ["classic", "تغليف كلاسيكي", "Packaging_Classic"],
    ["premium", "تغليف فاخر", "Packaging_Luxury"],
    ["occasion", "تغليف مناسبات", "Shop_Occasion_Chocolate"],
    ["transparent", "تغليف شفاف", "Packaging_Transparent"],
].map(([id, name, img]) => ({
    id,
    name,
    image: photo(img),
    extra: null,
}));


// ==================== Colors ====================

export const colors = [
    ["وردي", "#e49f9d"],
    ["أزرق", "#5b94c5"],
    ["أخضر", "#879653"],
    ["ذهبي", "#d4a843"],
    ["أبيض", "#f4e7d0"],
    ["بنفسجي", "#77506d"],
    ["أحمر", "#ad3b46"],
];


// ==================== FAQ ====================

export const faq = [
    [
        "كيف يمكنني تقديم طلب؟",
        "اختر المنتج أو خصّص علبتك، ثم اضغط اطلب عبر واتساب. يمكنك أيضًا جمع المنتجات في السلة وإرسالها برسالة واحدة.",
    ],
    [
        "ما مدة تجهيز الطلب؟",
        "طلبات المناسبات تحتاج إلى 24–48 ساعة للتجهيز. تُناقش تفاصيل بقية الطلبات عبر واتساب.",
    ],
    [
        "هل يمكن تخصيص الشوكولاتة للمناسبات؟",
        "نعم، اختر نوع المناسبة والألوان والعبارة المطلوبة والكمية. أرسل الصور المرجعية داخل واتساب.",
    ],
    [
        "هل التوصيل متاح لجميع المناطق؟",
        "التوصيل لجميع مناطق فلسطين. يتم الاتفاق على التكلفة والتفاصيل عبر واتساب.",
    ],
    [
        "هل أحتاج إلى حساب للطلب؟",
        "لا. يمكنك التسوق وحفظ السلة والمفضلة من متصفحك ثم التواصل عبر واتساب.",
    ],
    [
        "كيف تُحسب تكلفة العلبة والتغليف؟",
        "يُحسب السعر الأساسي للشوكولاتة وفق العدد والنوع. تفاصيل التكلفة الإضافية للعلبة والتغليف تؤكد عبر واتساب.",
    ],
];


// ==================== Navigation ====================

export const navPages = [
    ["/", "الرئيسية"],
    ["/shop", "المتجر"],
    ["/occasions", "المناسبات"],
    ["/custom-box", "صمم علبتك"],
    ["/flavors", "النكهات"],
    ["/about", "من نحن"],
    ["/contact", "تواصل معنا"],
    ["/faq", "الأسئلة الشائعة"],
    ["/privacy", "سياسة الخصوصية"],
    ["/delivery-policy", "سياسة الطلب والتوصيل"],
    ["/download-app", "تحميل التطبيق"],
    ["/cart", "السلة"],
    ["/wishlist", "المفضلة"],
    ["/chocolate-dates", "التمر المغطس"],
    ["/assorted-boxes", "البكجات المتنوعة"],
];