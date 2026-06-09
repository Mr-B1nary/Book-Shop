/* ==========================================================================
   BOOKSHOP - اسکریپت‌های فروشگاه کتاب
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    /* --------------------------------------------------------------------------
       منوی موبایل
       -------------------------------------------------------------------------- */
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.querySelector('.nav-menu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = menuToggle.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    /* --------------------------------------------------------------------------
       فیلتر کتاب‌ها
       -------------------------------------------------------------------------- */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const bookCards = document.querySelectorAll('.book-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filter = btn.getAttribute('data-filter');
            
            bookCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-type') === filter) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 100);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    /* --------------------------------------------------------------------------
       مودال سبد خرید
       -------------------------------------------------------------------------- */
    const cartBtn = document.getElementById('cartBtn');
    const cartModal = document.getElementById('cartModal');
    const closeModalBtns = document.querySelectorAll('.close-modal');
    const closeCart = document.querySelector('.close-cart');

    if (cartBtn && cartModal) {
        cartBtn.addEventListener('click', () => {
            cartModal.style.display = 'flex';
        });
    }

    closeModalBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            cartModal.style.display = 'none';
            loginModal.style.display = 'none';
        });
    });

    if (closeCart) {
        closeCart.addEventListener('click', () => {
            cartModal.style.display = 'none';
        });
    }

    window.addEventListener('click', (e) => {
        if (e.target === cartModal) cartModal.style.display = 'none';
        if (e.target === loginModal) loginModal.style.display = 'none';
    });

    /* --------------------------------------------------------------------------
       مودال لاگین
       -------------------------------------------------------------------------- */
    const userBtn = document.getElementById('userBtn');
    const loginModal = document.getElementById('loginModal');
    const tabBtns = document.querySelectorAll('.tab-btn');
    const loginTab = document.getElementById('loginTab');
    const registerTab = document.getElementById('registerTab');

    if (userBtn && loginModal) {
        userBtn.addEventListener('click', () => {
            loginModal.style.display = 'flex';
        });
    }

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const tab = btn.getAttribute('data-tab');
            if (tab === 'login') {
                loginTab.classList.add('active');
                registerTab.classList.remove('active');
            } else {
                registerTab.classList.add('active');
                loginTab.classList.remove('active');
            }
        });
    });

    /* --------------------------------------------------------------------------
       هدر و اسکرول
       -------------------------------------------------------------------------- */
    const header = document.querySelector('.header');
    const backToTop = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header?.classList.add('scrolled');
        } else {
            header?.classList.remove('scrolled');
        }
        if (window.scrollY > 500) {
            backToTop?.classList.add('show');
        } else {
            backToTop?.classList.remove('show');
        }
    });

    backToTop?.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    /* --------------------------------------------------------------------------
       افزودن به سبد خرید
       -------------------------------------------------------------------------- */
    const addToCartBtns = document.querySelectorAll('.add-to-cart');
    const cartCount = document.querySelector('.cart-count');

    let cartItemsCount = 3;

    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            cartItemsCount++;
            if (cartCount) cartCount.innerText = cartItemsCount;
            
            const bookTitle = btn.closest('.book-card')?.querySelector('h3')?.innerText;
            alert(`📚 "${bookTitle}" به سبد خرید اضافه شد!`);
        });
    });

    /* --------------------------------------------------------------------------
       فرم خبرنامه
       -------------------------------------------------------------------------- */
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = newsletterForm.querySelector('input[type="email"]')?.value;
            if (email) {
                alert(`✅ ایمیل ${email} با موفقیت ثبت شد!`);
                newsletterForm.reset();
            }
        });
    }

    /* --------------------------------------------------------------------------
       فرم‌های لاگین و ثبت‌نام
       -------------------------------------------------------------------------- */
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('✅ خوش آمدید! وارد حساب کاربری خود شدید.');
            loginModal.style.display = 'none';
        });
    }

    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('✅ ثبت‌نام با موفقیت انجام شد! لطفاً وارد شوید.');
            loginModal.style.display = 'none';
        });
    }

    /* --------------------------------------------------------------------------
       اسکرول صاف
       -------------------------------------------------------------------------- */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
});