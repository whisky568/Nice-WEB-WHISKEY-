// بيانات المنتجات (محاكاة لقاعدة بيانات)
const products = [
    {
        id: 1,
        name: "ساعة ذكية فاخرة",
        price: 250,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 2,
        name: "سماعات لاسلكية",
        price: 120,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 3,
        name: "كاميرا احترافية",
        price: 850,
        image: "https://images.unsplash.com/photo-1526170315870-ef6897388a22?auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 4,
        name: "نظارات شمسية",
        price: 50,
        image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 5,
        name: "حقيبة ظهر عصرية",
        price: 45,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 6,
        name: "هاتف ذكي",
        price: 999,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=500&q=60"
    }
];

// متغير لحفظ عدد العناصر في السلة
let cartCount = 0;

// عناصر DOM
const productsContainer = document.getElementById('products-container');
const cartCountElement = document.getElementById('cart-count');

// وظيفة لعرض المنتجات في الصفحة
function displayProducts() {
    products.forEach(product => {
        const productCard = `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <h4>${product.name}</h4>
                <span class="price">$${product.price}</span>
                <button class="add-to-cart" onclick="addToCart()">إضافة للسلة</button>
            </div>
        `;
        productsContainer.innerHTML += productCard;
    });
}

// وظيفة إضافة منتج للسلة
function addToCart() {
    cartCount++;
    cartCountElement.innerText = cartCount;
    
    // تأثير بسيط عند الإضافة
    cartCountElement.style.transform = "scale(1.3)";
    setTimeout(() => {
        cartCountElement.style.transform = "scale(1)";
    }, 200);

    alert("تم إضافة المنتج إلى السلة بنجاح!");
}

// تشغيل الدالة عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', displayProducts);