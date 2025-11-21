// ===== Mobile Menu Toggle =====
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');

    // Animate hamburger
    const spans = hamburger.querySelectorAll('span');
    if (navMenu.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translateY(10px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translateY(-10px)';
    } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove('active');
        const spans = hamburger.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
});

// ===== Hero Slider =====
const slides = document.querySelectorAll('.hero-slide');
const dots = document.querySelectorAll('.dot');
let currentSlide = 0;

function showSlide(n) {
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    currentSlide = (n + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

function nextSlide() {
    showSlide(currentSlide + 1);
}

// Auto slide every 5 seconds
setInterval(nextSlide, 5000);

// Dot navigation
dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        showSlide(index);
    });
});

// ===== Shopping Cart =====
let cartCount = 0;
const cartCountElement = document.querySelector('.cart-count');
const addToCartButtons = document.querySelectorAll('.btn-add-cart');

addToCartButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();

        // Add animation
        button.textContent = '✓ Ajouté !';
        button.style.background = '#2ed573';

        // Increment cart
        cartCount++;
        cartCountElement.textContent = cartCount;

        // Animate cart icon
        const cartIcon = document.querySelector('.fa-shopping-cart').parentElement;
        cartIcon.style.transform = 'scale(1.3)';
        setTimeout(() => {
            cartIcon.style.transform = 'scale(1)';
        }, 300);

        // Reset button after 2 seconds
        setTimeout(() => {
            button.textContent = 'Ajouter au panier';
            button.style.background = '';
        }, 2000);
    });
});

// ===== Wishlist / Favorites =====
const heartButtons = document.querySelectorAll('.product-overlay .btn-icon:first-child');

heartButtons.forEach(button => {
    button.addEventListener('click', () => {
        const icon = button.querySelector('i');
        if (icon.classList.contains('fas')) {
            icon.style.color = '#ff4757';
            button.style.background = '#ffe0e3';
        } else {
            icon.style.color = '';
            button.style.background = '';
        }
    });
});

// ===== Smooth Scrolling =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            // Close mobile menu if open
            navMenu.classList.remove('active');
        }
    });
});

// ===== Newsletter Form =====
const newsletterForm = document.querySelector('.newsletter-form');

newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = newsletterForm.querySelector('input');
    const button = newsletterForm.querySelector('button');

    // Validate email
    if (input.value && input.checkValidity()) {
        button.textContent = '✓ Abonné !';
        button.style.background = '#2ed573';
        input.value = '';

        setTimeout(() => {
            button.textContent = "S'abonner";
            button.style.background = '';
        }, 3000);
    }
});

// ===== Scroll to Top Button =====
const scrollTopBtn = document.createElement('button');
scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollTopBtn.className = 'scroll-top-btn';
scrollTopBtn.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    font-size: 20px;
    display: none;
    align-items: center;
    justify-content: center;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
    z-index: 1000;
    transition: all 0.3s ease;
`;

document.body.appendChild(scrollTopBtn);

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTopBtn.style.display = 'flex';
    } else {
        scrollTopBtn.style.display = 'none';
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

scrollTopBtn.addEventListener('mouseenter', () => {
    scrollTopBtn.style.transform = 'translateY(-5px)';
});

scrollTopBtn.addEventListener('mouseleave', () => {
    scrollTopBtn.style.transform = 'translateY(0)';
});

// ===== Product Quick View =====
const quickViewButtons = document.querySelectorAll('.product-overlay .btn-icon:last-child');

quickViewButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Create modal overlay
        const modal = document.createElement('div');
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 2000;
            animation: fadeIn 0.3s ease;
        `;

        const modalContent = document.createElement('div');
        modalContent.style.cssText = `
            background: white;
            padding: 40px;
            border-radius: 15px;
            max-width: 600px;
            text-align: center;
            position: relative;
        `;

        modalContent.innerHTML = `
            <button style="position: absolute; top: 10px; right: 10px; background: none; font-size: 24px; color: #999;">×</button>
            <h2 style="margin-bottom: 20px;">Aperçu Rapide</h2>
            <p style="color: #666; margin-bottom: 20px;">Fonctionnalité d'aperçu rapide du produit</p>
            <p style="color: #999; font-size: 14px;">Cette fonctionnalité peut afficher les détails complets du produit, les images supplémentaires, les options de taille/couleur, etc.</p>
        `;

        modal.appendChild(modalContent);
        document.body.appendChild(modal);

        // Close modal
        const closeBtn = modalContent.querySelector('button');
        closeBtn.addEventListener('click', () => {
            modal.remove();
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });
    });
});

// ===== Lazy Loading Images =====
const images = document.querySelectorAll('img');
const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.style.animation = 'fadeInUp 0.6s ease';
            observer.unobserve(img);
        }
    });
});

images.forEach(img => imageObserver.observe(img));

// ===== Product Cards Animation on Scroll =====
const productCards = document.querySelectorAll('.product-card');
const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 100);
        }
    });
}, { threshold: 0.1 });

productCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'all 0.5s ease';
    cardObserver.observe(card);
});

// ===== Search Functionality (Basic) =====
const searchIcon = document.querySelector('.fa-search').parentElement;

searchIcon.addEventListener('click', (e) => {
    e.preventDefault();
    const searchBar = document.createElement('div');
    searchBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100vh;
        background: rgba(0, 0, 0, 0.95);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 3000;
        animation: fadeIn 0.3s ease;
    `;

    searchBar.innerHTML = `
        <div style="max-width: 600px; width: 90%;">
            <input type="text" placeholder="Rechercher des produits..." style="
                width: 100%;
                padding: 20px 30px;
                font-size: 24px;
                border: none;
                border-radius: 50px;
                outline: none;
            ">
            <button style="
                position: absolute;
                top: 20px;
                right: 20px;
                background: none;
                color: white;
                font-size: 36px;
            ">×</button>
        </div>
    `;

    document.body.appendChild(searchBar);
    searchBar.querySelector('input').focus();

    const closeSearch = searchBar.querySelector('button');
    closeSearch.addEventListener('click', () => {
        searchBar.remove();
    });

    searchBar.addEventListener('click', (e) => {
        if (e.target === searchBar) {
            searchBar.remove();
        }
    });
});

console.log('🎉 Site de dropshipping chargé avec succès !');