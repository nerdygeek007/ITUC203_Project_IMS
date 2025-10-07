// Wait for the DOM to be fully loaded before running the script
document.addEventListener('DOMContentLoaded', function() {

    const categories = [
        { src: "img/categories/accessories.jpg", href: "accessories.html", alt: "Accessories", desc: "Accessories - Bags, cases, and extras." },
        { src: "img/categories/audio.jpg", href: "audio.html", alt: "Audio", desc: "Audio - Headphones, speakers." },
        { src: "img/categories/computing.jpg", href: "computing.html", alt: "Computing", desc: "Computing - Laptops, peripherals." },
        { src: "img/categories/electronics.jpg", href: "electronics.html", alt: "Electronics", desc: "Electronics - Gadgets and devices." },
        { src: "img/categories/furniture.jpg", href: "furniture.html", alt: "Furniture", desc: "Furniture - Desks, chairs, and more." },
        { src: "img/categories/lighting.jpg", href: "lighting.html", alt: "Lighting", desc: "Lighting - Lamps and fixtures." },
        { src: "img/categories/others.jpg", href: "others.html", alt: "Others", desc: "Others - Miscellaneous items." },
        { src: "img/categories/stationery.jpg", href: "stationery.html", alt: "Stationery", desc: "Stationery - Office and school supplies." },
        { src: "img/categories/storage.jpg", href: "storage.html", alt: "Storage", desc: "Storage - SSDs, USB drives." },
        { src: "img/categories/wearables.jpg", href: "wearables.html", alt: "Wearables", desc: "Wearables - Smart watches, fitness bands." }
    ];

    const slider = document.querySelector('.image-slider');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    let startIdx = 0;
    let visibleCount = calculateVisibleCount();
    const totalCategories = categories.length;

    function calculateVisibleCount() {
        const w = window.innerWidth;
        if (w >= 1200) return 5;
        if (w >= 900) return 4;
        if (w >= 600) return 3;
        return 2;
    }

    function renderSlider() {
        slider.innerHTML = ''; // Clear existing items

        for (let i = 0; i < totalCategories; i++) {
            const category = categories[i];
            const link = document.createElement('a');
            link.href = category.href || '#';
            link.setAttribute('aria-label', category.alt || category.desc || 'Category');
            link.className = 'slider-link';

            const img = document.createElement('img');
            img.src = category.src;
            img.alt = category.alt || category.desc || '';
            link.appendChild(img);

            const caption = document.createElement('div');
            caption.className = 'slider-caption';
            caption.textContent = category.desc || '';
            caption.style.display = 'none';
            link.appendChild(caption);

            slider.appendChild(link);
        }

        // Scroll to startIdx so that visibleCount items are visible
        const children = Array.from(slider.children);
        if (children[startIdx]) {
            children[startIdx].scrollIntoView({ behavior: 'smooth', inline: 'start' });
        }
    }

    function prev() {
        startIdx = (startIdx - 1 + totalCategories) % totalCategories;
        renderSlider();
    }

    function next() {
        startIdx = (startIdx + 1) % totalCategories;
        renderSlider();
    }

    prevBtn.addEventListener('click', prev);
    nextBtn.addEventListener('click', next);

    // keyboard support
    prevBtn.addEventListener('keyup', (e) => { if (e.key === 'Enter' || e.key === ' ') prev(); });
    nextBtn.addEventListener('keyup', (e) => { if (e.key === 'Enter' || e.key === ' ') next(); });

    // Recalculate visible count on resize and re-render
    window.addEventListener('resize', () => {
        const newCount = calculateVisibleCount();
        if (newCount !== visibleCount) {
            visibleCount = newCount;
            renderSlider();
        }
    });

    // Initial render
    renderSlider();
});