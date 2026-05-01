document.addEventListener('DOMContentLoaded', () => {

    /* --- Startup Loader --- */
    const loader = document.getElementById('startup-loader');
    if (loader) {
        // Automatically hide loader after 2.5 seconds (syncs with CSS animation)
        setTimeout(() => {
            loader.classList.add('loader-hide');
            setTimeout(() => {
                loader.style.display = 'none';
            }, 800);
        }, 2500);
    }

    /* --- Navbar Scroll Effect --- */
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    /* --- Scroll Reveal Animations --- */
    const revealElements = document.querySelectorAll('[data-reveal]');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.getAttribute('data-delay') || 0;
                setTimeout(() => {
                    entry.target.classList.add('revealed');
                }, delay);
                observer.unobserve(entry.target);
            }
        });
    }, { rootMargin: "0px 0px -100px 0px" });

    revealElements.forEach(el => revealObserver.observe(el));

    /* --- Stat Counter Animation --- */
    const counters = document.querySelectorAll('.counter');
    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                const target = +entry.target.getAttribute('data-target');
                const duration = 2000;
                const increment = target / (duration / 16);
                
                let current = 0;
                const updateCounter = () => {
                    current += increment;
                    if(current < target) {
                        entry.target.innerText = Math.ceil(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        entry.target.innerText = target;
                    }
                };
                updateCounter();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => counterObserver.observe(counter));

    /* --- Testimonial Carousel --- */
    const track = document.getElementById('testimonialTrack');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    if (track && prevBtn && nextBtn) {
        const cards = Array.from(track.children);
        let currentIndex = 0;
        
        const updateSlider = () => {
            const cardWidth = cards[0].getBoundingClientRect().width;
            const gap = parseFloat(window.getComputedStyle(track).gap) || 0;
            const moveAmount = currentIndex * (cardWidth + gap);
            track.style.transform = `translateX(-${moveAmount}px)`;
        };

        nextBtn.addEventListener('click', () => {
            if (currentIndex < cards.length - 1) {
                currentIndex++;
                updateSlider();
            } else {
                // Loop back
                currentIndex = 0;
                updateSlider();
            }
        });

        prevBtn.addEventListener('click', () => {
            if (currentIndex > 0) {
                currentIndex--;
                updateSlider();
            }
        });

        window.addEventListener('resize', updateSlider);
    }

    /* --- Product Catalog --- */
    const productsData = [
        {
            name: "Luxury Paper Bag",
            cat: "bags",
            price: "₹18 – ₹35 / unit",
            desc: "Premium branded carry bags designed for luxury retail packaging.",
            img: "assets/luxury_bag.png",
            colorClass: "text-neon-blue"
        },
        {
            name: "Magnetic Rigid Box",
            cat: "boxes",
            price: "₹120 – ₹280 / unit",
            desc: "Premium rigid magnetic boxes for luxury packaging.",
            img: "assets/magnetic_box.png",
            colorClass: "text-hot-pink"
        },
        {
            name: "Food Packaging Pouch",
            cat: "pouches",
            price: "₹8 – ₹20 / unit",
            desc: "Flexible food packaging pouches for bakery and snacks.",
            img: "assets/food_pouch.png",
            colorClass: "text-neon-green"
        },
        {
            name: "Bottle Label Packaging",
            cat: "labels",
            price: "₹3 – ₹10 / unit",
            desc: "Premium custom bottle labels for beverages.",
            img: "assets/bottle_label.png",
            colorClass: "text-neon-blue"
        },
        {
            name: "Kraft Shopping Bag",
            cat: "bags",
            price: "₹15 – ₹30 / unit",
            desc: "Eco-friendly kraft shopping bags for retail and takeaway.",
            img: "assets/kraft_bag.png",
            colorClass: "text-hot-pink"
        },
        {
            name: "Bottle Wrap Sleeve",
            cat: "labels",
            price: "₹10 – ₹25 / unit",
            desc: "Protective sleeve packaging for bottles and beverages.",
            img: "assets/bottle_wrap.png",
            colorClass: "text-neon-green"
        }
    ];

    const productGrid = document.querySelector('.product-grid');
    if (productGrid) {
        const renderProducts = (catFilter) => {
            productGrid.innerHTML = productsData
                .filter(p => catFilter === 'all' || p.cat === catFilter)
                .map((p, idx) => {
                    const delay = idx * 100;
                    return `
                    <div class="product-card-premium revealed" data-reveal="fade-up" style="transition-delay: ${delay}ms">
                        <div class="product-img-wrapper-premium">
                            <img src="${p.img}" alt="${p.name}" onerror="this.src=''; this.alt='Image Default';">
                        </div>
                        <div class="product-info-premium">
                            <h3>${p.name}</h3>
                            <p class="${p.colorClass}">${p.price}</p>
                            <p class="product-moq">MOQ - 500</p>
                            <p>${p.desc}</p>
                        </div>
                    </div>
                `;
                }).join('');
            // Re-trigger reveal
            const newCards = document.querySelectorAll('.product-card-premium');
            newCards.forEach(el => revealObserver.observe(el));
        };
        
        renderProducts('all');

        const filterBtns = document.querySelectorAll('.filter-btn');
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                renderProducts(btn.getAttribute('data-filter'));
            });
        });
    }

    /* --- Zig-zag Progress Line --- */
    const timelineProgress = document.getElementById('timelineProgress');
    const timeline = document.querySelector('.zig-zag-timeline');
    if (timeline && timelineProgress) {
        window.addEventListener('scroll', () => {
            const rect = timeline.getBoundingClientRect();
            const topOff = window.innerHeight / 2;
            let progress = 0;
            
            if (rect.top <= topOff) {
                const totalHeight = rect.height;
                const scrolled = topOff - rect.top;
                progress = Math.min((scrolled / totalHeight) * 100, 100);
                if (progress < 0) progress = 0;
            }
            timelineProgress.style.height = progress + '%';
        });
    }

    /* --- Mockup Engine Basic Interactions --- */
    const matSelectors = document.querySelectorAll('.mat-selector');
    const liveMockup = document.querySelector('.live-mockup-img');
    
    if (matSelectors.length > 0 && liveMockup) {
        matSelectors.forEach(selector => {
            selector.addEventListener('click', () => {
                matSelectors.forEach(s => s.classList.remove('active'));
                selector.classList.add('active');
                
                // Just simulate a load effect
                liveMockup.style.opacity = '0.5';
                liveMockup.style.filter = 'blur(5px)';
                setTimeout(() => {
                    liveMockup.style.opacity = '1';
                    liveMockup.style.filter = 'blur(0px)';
                }, 500);
            });
        });
    }

    const productImageUpload = document.getElementById('productImageUpload');
    const uploadedProductPreview = document.getElementById('uploadedProductPreview');
    const uploadStatus = document.getElementById('uploadStatus');

    if (productImageUpload && uploadedProductPreview) {
        productImageUpload.addEventListener('change', () => {
            const file = productImageUpload.files && productImageUpload.files[0];
            if (!file) return;

            if (!file.type.startsWith('image/')) {
                if (uploadStatus) uploadStatus.textContent = 'Please upload a valid image file.';
                return;
            }

            const reader = new FileReader();
            reader.addEventListener('load', () => {
                uploadedProductPreview.src = reader.result;
                uploadedProductPreview.classList.add('is-visible');
                if (uploadStatus) uploadStatus.textContent = file.name;
            });
            reader.readAsDataURL(file);
        });
    }
});
