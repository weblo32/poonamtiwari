/* ==========================================================================
   POONAM TIWARI - Luxury JS Controller (WhatsApp Catalog & Widget System)
   Inspired by houseoffett.com
   ========================================================================= */

document.addEventListener("DOMContentLoaded", () => {
    // Initialize Core UI Elements
    initPreloader();
    initStickyHeader();
    initMobileMenu();
    initFloatingWhatsApp();
    initProductModal();
    initSearchOverlay();
    initHeroSlider();

    if (document.querySelector(".shop-container")) {
        initShopFilters();
    }

    /* ==========================================================================
       1. Hero Slider Controller (Ken Burns & Auto-Play System)
       ========================================================================== */
    function initHeroSlider() {
        const sliderSection = document.querySelector(".hero-slider-section");
        if (!sliderSection) return;

        const slides = sliderSection.querySelectorAll(".slide");
        const indicators = sliderSection.querySelectorAll(".slider-indicator");
        const prevBtn = sliderSection.querySelector(".slider-arrow-prev");
        const nextBtn = sliderSection.querySelector(".slider-arrow-next");

        if (slides.length === 0) return;

        let currentIndex = 0;
        let autoplayTimer = null;
        const autoPlayInterval = 5500; // 5.5s interval

        function goToSlide(index) {
            slides.forEach((slide, i) => {
                if (i === index) {
                    slide.classList.add("active");
                } else {
                    slide.classList.remove("active");
                }
            });

            indicators.forEach((ind, i) => {
                if (i === index) {
                    ind.classList.add("active");
                } else {
                    ind.classList.remove("active");
                }
            });

            currentIndex = index;
        }

        function nextSlide() {
            let newIndex = (currentIndex + 1) % slides.length;
            goToSlide(newIndex);
        }

        function prevSlide() {
            let newIndex = (currentIndex - 1 + slides.length) % slides.length;
            goToSlide(newIndex);
        }

        function startAutoplay() {
            stopAutoplay();
            autoplayTimer = setInterval(nextSlide, autoPlayInterval);
        }

        function stopAutoplay() {
            if (autoplayTimer) {
                clearInterval(autoplayTimer);
                autoplayTimer = null;
            }
        }

        // Arrow control click events
        if (nextBtn) {
            nextBtn.addEventListener("click", () => {
                nextSlide();
                startAutoplay();
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener("click", () => {
                prevSlide();
                startAutoplay();
            });
        }

        // Indicator click events
        indicators.forEach((indicator, index) => {
            indicator.addEventListener("click", () => {
                goToSlide(index);
                startAutoplay();
            });
        });

        // Pause autoplay on mouse enter, resume on leave
        sliderSection.addEventListener("mouseenter", stopAutoplay);
        sliderSection.addEventListener("mouseleave", startAutoplay);

        // Touch Swipe Gestures
        let touchStartX = 0;
        let touchEndX = 0;

        sliderSection.addEventListener("touchstart", (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        sliderSection.addEventListener("touchend", (e) => {
            touchEndX = e.changedTouches[0].screenX;
            const threshold = 40;
            if (touchEndX < touchStartX - threshold) {
                nextSlide();
                startAutoplay();
            } else if (touchEndX > touchStartX + threshold) {
                prevSlide();
                startAutoplay();
            }
        }, { passive: true });

        // Initialize first slide and timer
        goToSlide(0);
        startAutoplay();
    }

    /* ==========================================================================
       2. Preloader Logic
       ========================================================================== */
    function initPreloader() {
        const preloader = document.getElementById("preloader");
        if (!preloader) return;

        document.body.style.overflow = "hidden"; // Lock scroll during preloader

        window.addEventListener("load", () => {
            setTimeout(() => {
                preloader.classList.add("fade-out");
                document.body.style.overflow = ""; // Restore scroll
            }, 2500); // 2.5 seconds premium showcase
        });

        // Fail-safe
        setTimeout(() => {
            if (!preloader.classList.contains("fade-out")) {
                preloader.classList.add("fade-out");
                document.body.style.overflow = "";
            }
        }, 5000);
    }

    /* ==========================================================================
       2. Sticky Header Scroll
       ========================================================================== */
    function initStickyHeader() {
        const header = document.getElementById("header");
        if (!header) return;

        window.addEventListener("scroll", () => {
            if (window.scrollY > 50) {
                header.classList.add("shrink");
            } else {
                header.classList.remove("shrink");
            }
        });
    }

    /* ==========================================================================
       3. Mobile Navigation Drawer
       ========================================================================== */
    function initMobileMenu() {
        const trigger = document.getElementById("mobile-nav-trigger");
        const menu = document.getElementById("mobile-nav-menu");
        const closeBtn = document.getElementById("mobile-nav-close");

        if (!trigger || !menu) return;

        trigger.addEventListener("click", () => {
            menu.classList.add("active");
            document.body.style.overflow = "hidden";
        });

        const closeMenu = () => {
            menu.classList.remove("active");
            document.body.style.overflow = "";
        };

        if (closeBtn) closeBtn.addEventListener("click", closeMenu);

        menu.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", closeMenu);
        });
    }

    /* ==========================================================================
       4. Product Modal Dialog Controller
       ========================================================================== */
    function initProductModal() {
        const modalOverlay = document.getElementById("product-modal-overlay");
        const closeBtn = document.getElementById("modal-close-btn");
        
        if (!modalOverlay) return;

        // Hardcoded product database for popup details
        window.productsDB = {
            "1": {
                title: "Aria Linen Wrap Dress",
                price: "12,000.00",
                image: "assets/prod1.png",
                desc: "An organic luxury wrap midi dress tailored from double-woven flax linen. Features elegant waist gathers, soft kimono sleeves, and hand-finished stitch detailing. Breathable, relaxed, yet tailored for sophisticated resort days.",
                fabric: "100% Handloom Organic Linen",
                code: "PT-DRESS-ARIA-01"
            },
            "2": {
                title: "Sienna Cotton Co-ord Set",
                price: "14,500.00",
                image: "assets/prod2.png",
                desc: "A matching luxury coord set in warm terracotta rust, woven from fine handspun organic cotton. Features relaxed wide-leg tailored pants paired with a clean linen-blended box-cut crop top with premium wooden button details.",
                fabric: "80% Organic Cotton, 20% Soft Linen",
                code: "PT-COORD-SIENNA-02"
            },
            "3": {
                title: "Zuri Mustard Silk Midi",
                price: "18,000.00",
                image: "assets/prod3.png",
                desc: "A stunning bias-cut midi dress crafted from premium Mulberry silk. Draped beautifully with a soft cowl neck and elegant open-back tie details. Embodying luxury evening lounge styling, dyed with non-toxic natural colors.",
                fabric: "100% Pure Mulberry Silk",
                code: "PT-SILK-ZURI-03"
            },
            "4": {
                title: "Sage Green Utility Dress",
                price: "15,200.00",
                image: "assets/prod4.png",
                desc: "A contemporary shirt dress styled with utility flap pockets, waist drawstring, and mother-of-pearl buttons. Crafted from premium medium-weight linen, perfect for chic urban exploration and easy luxury styling.",
                fabric: "100% Premium French Linen",
                code: "PT-UTIL-SAGE-04"
            },
            "5": {
                title: "Mulmul Ivory Kalidar Kurta",
                price: "12,000.00",
                image: "assets/mulmul1.png",
                desc: "A lightweight, diaphanous Kalidar kurta crafted from premium Mulmul cotton. Adorned with delicate hand-block printed panels and lace inserts. Highly breathable, soft, and perfect for warm luxury resort styling.",
                fabric: "100% Fine Handspun Mulmul Cotton",
                code: "PT-MUL-IVORY-05"
            },
            "6": {
                title: "Mulmul Sage Anarkali",
                price: "13,500.00",
                image: "assets/mulmul2.png",
                desc: "A soft sage green flowing Anarkali crafted from ultra-light Mulmul cotton. Drapes beautifully with side ties and soft gathers, finished with signature gold lace borders along the hem.",
                fabric: "100% Organic Mulmul Cotton",
                code: "PT-MUL-SAGE-06"
            },
            "7": {
                title: "Mulmul Indigo Block-Print Set",
                price: "12,800.00",
                image: "assets/mulmul3.png",
                desc: "A classic Mulmul kurta and trouser set dyed in organic indigo, detailed with traditional hand-carved block prints. Feels exceptionally soft against the skin, designed for relaxed lifestyle luxury.",
                fabric: "100% Natural Dyed Indigo Mulmul",
                code: "PT-MUL-INDIGO-07"
            },
            "8": {
                title: "Mulmul Rose Pink Coord Set",
                price: "14,000.00",
                image: "assets/mulmul4.png",
                desc: "A modern two-piece coordinate set featuring a gathered crop top and wide-leg trousers in a soft rose pink hue. Woven from breathable Mulmul cotton for summer comfort.",
                fabric: "100% Fine Handloom Mulmul Cotton",
                code: "PT-MUL-ROSE-08"
            },
            "9": {
                title: "Mulmul Lilac Lounge Kaftan",
                price: "12,500.00",
                image: "assets/mulmul5.png",
                desc: "An easy-breezy lounge kaftan featuring a soft cowl neckline, side slits, and a waist drawstring. Woven from fine Mulmul cotton and dyed in a soothing pastel lilac shade.",
                fabric: "100% Fine Organic Mulmul",
                code: "PT-MUL-LILAC-09"
            },
            "10": {
                title: "Cotton Sienna Tiered Dress",
                price: "13,200.00",
                image: "assets/cotton1.png",
                desc: "A beautiful tiered maxi dress styled in a rich sienna orange color, woven from premium handloom organic cotton. Lightweight, flowy, and features elegant keyhole tie details at the back.",
                fabric: "100% Handloom Organic Cotton",
                code: "PT-COT-SIENNA-10"
            },
            "11": {
                title: "Cotton Terracotta Tailored Set",
                price: "14,500.00",
                image: "assets/cotton2.png",
                desc: "A matching coordinate set consisting of a structured button-down tunic top and tailored trousers. Crafted from premium organic terracotta cotton with subtle textured weave details.",
                fabric: "100% Premium Khadi Cotton",
                code: "PT-COT-TERRA-11"
            },
            "12": {
                title: "Cotton Sage Utility Shirtdress",
                price: "15,200.00",
                image: "assets/prod4.png",
                desc: "A contemporary shirt dress styled with utility flap pockets, waist drawstring, and mother-of-pearl buttons. Crafted from premium medium-weight cotton-linen blend.",
                fabric: "60% Organic Cotton, 40% Fine Linen",
                code: "PT-COT-SAGE-12"
            },
            "13": {
                title: "Cotton Indigo Loom Dress",
                price: "12,600.00",
                image: "assets/hero4.png",
                desc: "A high-fashion lookbook shirt dress styled with a clean Chinese collar and gathered waist detailing, crafted in dark organic indigo cotton handloom.",
                fabric: "100% Organic Indigo Cotton",
                code: "PT-COT-INDIGO-13"
            },
            "14": {
                title: "Cotton Gold Embroidered Coord",
                price: "13,900.00",
                image: "assets/hero5.png",
                desc: "A luxury crop top and tailored trousers coordinate set, hand-finished with delicate gold Zari thread embroidery along the neckline and cuffs. Woven from off-white organic cotton.",
                fabric: "100% Handspun Organic Cotton",
                code: "PT-COT-GOLD-14"
            },
            "15": {
                title: "Organza Midas Gold Saree",
                price: "18,500.00",
                image: "assets/hero2.png",
                desc: "A show-stopping sheer Organza saree in gold hues. Woven with high-density threads to provide a structured yet flowing drape, detailed with signature gold borders.",
                fabric: "100% Silk Organza with Gold Thread",
                code: "PT-ORG-MIDAS-15"
            },
            "16": {
                title: "Organza Pastel Lilac Midi",
                price: "16,800.00",
                image: "assets/hero1.png",
                desc: "An editorial-worthy midi dress layered with sheer lilac Organza. Features a sweetheart neckline, puff sleeves, and a flowing tiered skirt for a romantic resort silhouette.",
                fabric: "100% Premium Sheer Organza",
                code: "PT-ORG-LILAC-16"
            },
            "17": {
                title: "Organza Sage Floral Kurta Set",
                price: "17,200.00",
                image: "assets/hero6.png",
                desc: "A sheer sage green Organza kurta set with delicate hand-painted floral motifs and matching cotton lining. Includes straight-fit pants for a complete elegant look.",
                fabric: "100% Silk Organza, 100% Cotton Lining",
                code: "PT-ORG-SAGE-17"
            },
            "18": {
                title: "Organza Gold Textile Wrap",
                price: "17,900.00",
                image: "assets/hero3.png",
                desc: "A wrap tunic crafted in textured cream Organza, highlighting shimmering gold borders and raw-textured woven threads, blending traditional handloom and modern luxury.",
                fabric: "100% Sheer Silk Organza",
                code: "PT-ORG-GOLD-18"
            },
            "19": {
                title: "Organza Zuri Silk Midi",
                price: "19,000.00",
                image: "assets/prod3.png",
                desc: "A luxury cowl midi dress layered with sheer gold Organza panels over a soft silk base. Drapes spectacularly under light for upscale evening loungewear styling.",
                fabric: "80% Silk Organza, 20% Mulberry Silk",
                code: "PT-ORG-ZURI-19"
            }
        };

        // Open Modal Function
        window.openProductModal = (id) => {
            const prod = window.productsDB[id];
            if (!prod) return;

            // Populate Modal Elements
            document.getElementById("modal-img").src = prod.image;
            document.getElementById("modal-img").alt = prod.title;
            document.getElementById("modal-title").textContent = prod.title;
            document.getElementById("modal-price").textContent = `Rs. ${prod.price}`;
            document.getElementById("modal-desc").textContent = prod.desc;
            document.getElementById("modal-fabric").textContent = prod.fabric;
            document.getElementById("modal-code").textContent = prod.code;

            // Reset Size Selection to 'M'
            const sizeBtns = document.querySelectorAll(".modal-right .size-btn");
            let selectedSize = "M";
            sizeBtns.forEach(btn => {
                btn.classList.remove("active");
                if (btn.dataset.size === "M") btn.classList.add("active");
                
                // Add click listener
                btn.onclick = () => {
                    sizeBtns.forEach(b => b.classList.remove("active"));
                    btn.classList.add("active");
                    selectedSize = btn.dataset.size;
                };
            });

            // Set up WhatsApp button action link
            const waBtn = document.getElementById("whatsapp-inquiry-btn");
            if (waBtn) {
                waBtn.onclick = () => {
                    const phoneNumber = "918090740233"; // Brand Business Number
                    
                    // Construct absolute image URL for WhatsApp link preview
                    // When the site is live, WhatsApp will auto-generate an image preview from this URL in the chat thread.
                    const absoluteImgUrl = window.location.origin + "/" + prod.image;
                    
                    const baseMessage = `Hello Poonam Tiwari, I am interested in inquiring about the following luxury design:\n\n*Product:* ${prod.title}\n*Size:* ${selectedSize}\n*Price:* Rs. ${prod.price}\n*Image Link:* ${absoluteImgUrl}\n\nPlease guide me on availability and how I can complete my purchase. Thank you.`;
                    const waUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(baseMessage)}`;
                    window.open(waUrl, "_blank");
                };
            }

            // Bind accordion toggles inside the modal
            const accordions = document.querySelectorAll(".modal-right .accordion-header");
            accordions.forEach(header => {
                header.onclick = () => {
                    const item = header.closest(".accordion-item");
                    if (item.classList.contains("active")) {
                        item.classList.remove("active");
                    } else {
                        document.querySelectorAll(".modal-right .accordion-item").forEach(i => i.classList.remove("active"));
                        item.classList.add("active");
                    }
                };
            });

            // Open Modal Overlay
            modalOverlay.classList.add("active");
            document.body.style.overflow = "hidden"; // Lock page scroll
        };

        // Close Modal Overlay
        const closeModal = () => {
            modalOverlay.classList.remove("active");
            document.body.style.overflow = ""; // Restore page scroll
        };

        if (closeBtn) closeBtn.addEventListener("click", closeModal);
        modalOverlay.addEventListener("click", (e) => {
            if (e.target === modalOverlay) closeModal();
        });

        // Set up click handlers on all product cards in page grids
        bindCardsToModal();
    }

    function bindCardsToModal() {
        const cards = document.querySelectorAll(".product-card");
        cards.forEach(card => {
            // Remove previous click handlers or redirect styles
            card.onclick = (e) => {
                e.preventDefault();
                const id = card.dataset.id;
                if (id && window.openProductModal) {
                    window.openProductModal(id);
                }
            };

            // Quick Inquiry Overlay Click
            const quickBtn = card.querySelector(".product-quick-add");
            if (quickBtn) {
                quickBtn.textContent = "Quick Inquiry";
                quickBtn.onclick = (e) => {
                    e.stopPropagation(); // Stop opening the modal
                    const id = card.dataset.id;
                    if (id && window.openProductModal) {
                        window.openProductModal(id);
                    }
                };
            }
        });
    }

    /* ==========================================================================
     5. Shop Page Sidebar Filters
     ========================================================================== */
    function initShopFilters() {
        const sortSelect = document.getElementById("shop-sort");
        const productGrid = document.querySelector(".product-grid");
        const checkboxes = document.querySelectorAll(".filter-sidebar input[type='checkbox']");
        const countSpan = document.querySelector(".shop-toolbar span");

        if (!productGrid) return;

        // Clone original products for filter array
        const originalProducts = Array.from(productGrid.children);

        const applyFiltersAndSort = () => {
            let activeFilters = {
                fabric: [],
                category: []
            };

            checkboxes.forEach(chk => {
                if (chk.checked) {
                    const group = chk.dataset.group;
                    const value = chk.dataset.value;
                    if (group) activeFilters[group].push(value);
                }
            });

            let filtered = originalProducts.filter(card => {
                const fabric = card.dataset.fabric;
                const category = card.dataset.category;

                const matchFabric = activeFilters.fabric.length === 0 || activeFilters.fabric.includes(fabric);
                const matchCategory = activeFilters.category.length === 0 || activeFilters.category.includes(category);

                return matchFabric && matchCategory;
            });

            // Update design counts
            if (countSpan) {
                countSpan.textContent = `Showing ${filtered.length} designs`;
            }

            // Sorting calculations
            const sortVal = sortSelect ? sortSelect.value : "featured";
            filtered.sort((a, b) => {
                const priceA = parseFloat(a.dataset.price);
                const priceB = parseFloat(b.dataset.price);

                if (sortVal === "price-low-high") {
                    return priceA - priceB;
                } else if (sortVal === "price-high-low") {
                    return priceB - priceA;
                } else if (sortVal === "alphabetical") {
                    const titleA = a.querySelector(".product-title").textContent.trim();
                    const titleB = b.querySelector(".product-title").textContent.trim();
                    return titleA.localeCompare(titleB);
                }
                return parseFloat(a.dataset.id) - parseFloat(b.dataset.id);
            });

            productGrid.innerHTML = "";
            if (filtered.length === 0) {
                productGrid.innerHTML = `
                    <div style="grid-column: span 4; text-align: center; padding: 80px 0; color: var(--color-text-muted);">
                        <p>No products match your select filters.</p>
                        <button id="clear-filters-btn" style="margin-top: 15px; border-bottom: 1px solid var(--color-text-primary); cursor: pointer; text-transform: uppercase; font-size: 11px; font-weight: 500; letter-spacing: 1px;">Clear Filters</button>
                    </div>
                `;
                document.getElementById("clear-filters-btn").addEventListener("click", () => {
                    checkboxes.forEach(chk => chk.checked = false);
                    applyFiltersAndSort();
                });
            } else {
                filtered.forEach(card => productGrid.appendChild(card));
            }

            // Re-bind click event to product cards after grid updates
            bindCardsToModal();
        };

        if (sortSelect) sortSelect.addEventListener("change", applyFiltersAndSort);
        checkboxes.forEach(chk => chk.addEventListener("change", applyFiltersAndSort));
    }

    /* ==========================================================================
       6. Floating WhatsApp Chat Widget
       ========================================================================== */
    function initFloatingWhatsApp() {
        const trigger = document.getElementById("wa-trigger");
        const chatBox = document.getElementById("wa-chat-box");
        const sendBtn = document.getElementById("wa-send-btn");
        const textInput = document.getElementById("wa-input");

        if (!trigger || !chatBox) return;

        // Toggle chat dialog window
        trigger.addEventListener("click", (e) => {
            e.stopPropagation();
            chatBox.classList.toggle("active");
        });

        // Close when clicking anywhere else
        document.addEventListener("click", (e) => {
            if (!chatBox.contains(e.target) && e.target !== trigger) {
                chatBox.classList.remove("active");
            }
        });

        // Send message routing
        const sendInquiry = () => {
            const rawMsg = textInput.value.trim();
            const phoneNumber = "918090740233"; // Studio Business Number
            
            // If empty, use a premium welcoming message
            const finalMsg = rawMsg !== "" 
                ? rawMsg 
                : "Hello Poonam Tiwari, I am browsing your online collection and would like to inquire about your custom fabrics and bespoke outfits.";
            
            const waUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(finalMsg)}`;
            
            // Open WhatsApp in new window
            window.open(waUrl, "_blank");
            
            // Clean up and close box
            textInput.value = "";
            chatBox.classList.remove("active");
        };

        if (sendBtn) sendBtn.addEventListener("click", sendInquiry);
        
        if (textInput) {
            textInput.addEventListener("keydown", (e) => {
                if (e.key === "Enter") {
                    e.preventDefault();
                    sendInquiry();
                }
            });
        }
    }

    /* ==========================================================================
       7. Full-Screen Search Overlay Logic
       ========================================================================== */
    function initSearchOverlay() {
        const searchTriggers = document.querySelectorAll('.action-btn[aria-label*="Search"]');
        const searchOverlay = document.getElementById("search-overlay");
        const closeBtn = document.getElementById("search-close-btn");
        const searchInput = document.getElementById("search-input");
        const resultsGrid = document.getElementById("search-results-grid");

        if (!searchOverlay || !searchInput || !resultsGrid) return;

        // Open Search
        searchTriggers.forEach(trigger => {
            trigger.onclick = (e) => {
                e.preventDefault();
                searchOverlay.classList.add("active");
                document.body.style.overflow = "hidden";
                setTimeout(() => searchInput.focus(), 100);
            };
        });

        // Close Search
        const closeSearch = () => {
            searchOverlay.classList.remove("active");
            document.body.style.overflow = "";
            searchInput.value = "";
            resultsGrid.innerHTML = "";
        };

        if (closeBtn) closeBtn.onclick = closeSearch;
        searchOverlay.onclick = (e) => {
            if (e.target === searchOverlay) closeSearch();
        };

        // Esc key closes search
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && searchOverlay.classList.contains("active")) {
                closeSearch();
            }
        });

        // Dynamic Real-time Filtering
        searchInput.oninput = () => {
            const query = searchInput.value.toLowerCase().trim();
            resultsGrid.innerHTML = "";

            if (query.length < 2) {
                return;
            }

            const results = [];
            for (const id in window.productsDB) {
                const prod = window.productsDB[id];
                if (
                    prod.title.toLowerCase().includes(query) ||
                    prod.desc.toLowerCase().includes(query) ||
                    prod.fabric.toLowerCase().includes(query)
                ) {
                    results.push({ id, ...prod });
                }
            }

            if (results.length === 0) {
                resultsGrid.innerHTML = `
                    <div style="grid-column: span 4; text-align: center; padding: 60px 0; color: var(--color-text-muted);">
                        <p>No designs match your search term.</p>
                    </div>
                `;
            } else {
                results.forEach(prod => {
                    const card = document.createElement("div");
                    card.className = "product-card";
                    card.dataset.id = prod.id;
                    card.innerHTML = `
                        <div class="product-media">
                            <img src="${prod.image}" alt="${prod.title}" class="product-img">
                            <div class="product-quick-add">Quick View</div>
                        </div>
                        <div class="product-details">
                            <span class="product-brand">Poonam Tiwari</span>
                            <h3 class="product-title">${prod.title}</h3>
                            <div class="product-price-container">
                                <span class="product-price">Rs. ${prod.price}</span>
                            </div>
                        </div>
                    `;
                    resultsGrid.appendChild(card);
                });

                // Re-bind newly created product cards so clicking them opens details modal
                bindCardsToModal();
            }
        };
    }
});
