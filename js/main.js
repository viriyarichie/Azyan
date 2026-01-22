document.addEventListener('DOMContentLoaded', () => {
    const mobileMenuBtn = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.nav');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            nav.classList.toggle('active');
            // Toggle hamburger animation state if desired
            mobileMenuBtn.classList.toggle('is-active');
        });
    }

    // Close menu when clicking a link
    const navLinks = document.querySelectorAll('.nav-list a, .nav-btn');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
            if (mobileMenuBtn) mobileMenuBtn.classList.remove('is-active');
        });
    });

    // Smooth scroll with offset for fixed header
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Header height offset (approximate from CSS)
                const headerOffset = 80; 
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        
                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    // --- Dynamic Menu Rendering ---
    
    const menuData = {
        pastries: [
            {
                name: "Pain au Chocolat",
                price: "24K",
                category: "Classic",
                description: "Classic French Chocolatine.",
                image: "assets/pain_au_chocolat.png",
                isPlaceholder: false
            },
            {
                name: "Grandma's Butter",
                price: "22K",
                category: "Signature",
                description: "The buttery original taste of croissant.",
                image: "Grandma's Butter", // Using text for placeholder logic
                isPlaceholder: true
            },
            {
                name: "Signature Almond",
                price: "33K",
                category: "Sweet",
                description: "Almond Frangipane and Almond Nuts.",
                image: "Almond",
                isPlaceholder: true
            },
            {
                name: "Dubai Chocolat",
                price: "55K",
                category: "Trending",
                description: "Chocolate Corveture, Kunafa, Pistachio.",
                image: "Cromboloni", // Placeholder text
                isPlaceholder: true
            }
        ],
        savory: [
            {
                name: "Beef Wellington",
                price: "35K",
                category: "Signature Savory",
                description: "Patty, Smoke Beef, Mushroom, Secret Sauce, Mozarella.",
                image: "assets/beef_wellington.png",
                isPlaceholder: false
            },
            {
                name: "Chicken Parmigiana",
                price: "33K",
                category: "Savory",
                description: "Chicken, Smoke Beef, Mozarella, Bolognaise.",
                image: "Chicken Parmigiana",
                isPlaceholder: true
            }
        ],
        drinks: [
            {
                name: "Kopi Floral",
                price: "20K",
                category: "Espresso Based",
                description: "Espresso, milk, and osmanthus syrup.",
                image: "Kopi Floral",
                isPlaceholder: true
            },
            {
                name: "Kopi Butterscotch",
                price: "22K",
                category: "Signature",
                description: "Espresso, milk, iced, butterscotch syrup.",
                image: "Butterscotch",
                isPlaceholder: true
            },
            {
                name: "Classic Azyan Matcha",
                price: "22K",
                category: "Non-Coffee",
                description: "Premium Matcha latte (Ice).",
                image: "Matcha",
                isPlaceholder: true
            }
        ]
    };

    function renderMenuSection(items, containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;

        container.innerHTML = items.map(item => {
            // Determine image HTML based on whether it's a real file or a placeholder
            let imgHtml;
            if (item.isPlaceholder) {
                imgHtml = `
                    <div style="width:100%; height:100%; background: #E8DCCA; display:flex; align-items:center; justify-content:center; color:#5D4037;">
                        <span>${item.image}</span>
                    </div>
                `;
            } else {
                imgHtml = `<img src="${item.image}" alt="${item.name}">`;
            }

            return `
                <div class="menu-item">
                    <div class="menu-img">
                        ${imgHtml}
                    </div>
                    <div class="menu-details">
                        <span class="menu-category">${item.category}</span>
                        <div style="display:flex; justify-content:space-between; align-items:center;">
                            <h3>${item.name}</h3>
                            <span style="font-weight:700; color:var(--color-primary);">${item.price}</span>
                        </div>
                        <p>${item.description}</p>
                    </div>
                </div>
            `;
        }).join('');
    }

    // Initial Render
    renderMenuSection(menuData.pastries, 'pastry-grid');
    renderMenuSection(menuData.savory, 'savory-grid');
    renderMenuSection(menuData.drinks, 'drinks-grid');

});
