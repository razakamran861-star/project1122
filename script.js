// Dummy Data for Products
const products = {
    mobiles: [
        { id: 1, name: "Samsung Galaxy S24 Ultra", category: "Smartphone", price: "$1,299", oldPrice: "$1,399", image: "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=500&q=80" },
        { id: 2, name: "iPhone 15 Pro Max", category: "Smartphone", price: "$1,199", oldPrice: "$1,299", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&q=80" },
        { id: 3, name: "Tecno Phantom V Fold", category: "Foldable", price: "$1,099", oldPrice: "$1,299", image: "https://images.unsplash.com/photo-1523206489230-c012c64b2b48?w=500&q=80" },
        { id: 4, name: "Vivo X100 Pro", category: "Smartphone", price: "$899", oldPrice: "$1,050", image: "https://images.unsplash.com/photo-1556656793-08538906a9f8?w=500&q=80" },
        { id: 13, name: "OnePlus 12", category: "Smartphone", price: "$799", oldPrice: "$899", image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=500&q=80" },
        { id: 14, name: "Google Pixel 8 Pro", category: "Smartphone", price: "$999", oldPrice: "$1,099", image: "https://images.unsplash.com/photo-1598327105666-5b89351cbc31?w=500&q=80" }
    ],
    laptops: [
        { id: 5, name: "HP Spectre x360", category: "Laptop", price: "$1,399", oldPrice: "$1,599", image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500&q=80" },
        { id: 6, name: "Dell XPS 15", category: "Laptop", price: "$1,799", oldPrice: "$1,999", image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=500&q=80" },
        { id: 7, name: "Lenovo ThinkPad X1", category: "Ultrabook", price: "$1,499", oldPrice: "$1,699", image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500&q=80" },
        { id: 8, name: "MacBook Pro M3", category: "Laptop", price: "$1,999", oldPrice: "$2,299", image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&q=80" },
        { id: 15, name: "Lenovo Legion Pro 7", category: "Gaming Laptop", price: "$1,899", oldPrice: "$2,100", image: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=500&q=80" },
        { id: 16, name: "HP Omen 16", category: "Gaming Laptop", price: "$1,299", oldPrice: "$1,499", image: "https://images.unsplash.com/photo-1530893609608-32a9af3aa95c?w=500&q=80" }
    ],
    accessories: [
        { id: 9, name: "AirPods Pro 3", category: "Audio", price: "$249", oldPrice: "$299", image: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=500&q=80" },
        { id: 10, name: "Sony WH-1000XM6", category: "Headphones", price: "$349", oldPrice: "$399", image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&q=80" },
        { id: 11, name: "Logitech MX Master 4", category: "Mouse", price: "$99", oldPrice: "$129", image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&q=80" },
        { id: 12, name: "Apple Watch Ultra 3", category: "Wearable", price: "$799", oldPrice: "$850", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80" }
    ]
};

// Function to generate product cards
function createProductCard(product) {
    return `
        <div class="product-card" data-id="${product.id}">
            <div class="product-image-container">
                <img src="${product.image}" alt="${product.name}" class="product-img">
            </div>
            <span class="product-category">${product.category}</span>
            <h3 class="product-title">${product.name}</h3>
            <div class="product-price-row">
                <div class="product-price">
                    ${product.price}
                    <small>${product.oldPrice}</small>
                </div>
                <button class="add-to-cart" aria-label="Add to cart">
                    <i class='bx bx-cart-add'></i>
                </button>
            </div>
        </div>
    `;
}

// Render Products
function renderProducts() {
    const mobilesGrid = document.getElementById('mobiles-grid');
    const laptopsGrid = document.getElementById('laptops-grid');
    const accessoriesGrid = document.getElementById('accessories-grid');

    if (mobilesGrid) {
        mobilesGrid.innerHTML = products.mobiles.map(createProductCard).join('');
    }

    if (laptopsGrid) {
        laptopsGrid.innerHTML = products.laptops.map(createProductCard).join('');
    }

    if (accessoriesGrid) {
        accessoriesGrid.innerHTML = products.accessories.map(createProductCard).join('');
    }
}

// Smooth scrolling for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        // Update active class
        document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
        this.classList.add('active');

        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80, // Adjust for navbar height
                behavior: 'smooth'
            });
        }
    });
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();

    // Simple intersection observer to trigger active states on scroll
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(a => {
            a.classList.remove('active');
            if (a.getAttribute('href') === `#${current}`) {
                a.classList.add('active');
            }
        });
    });
});
