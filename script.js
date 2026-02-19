/**
 * LOTUS FRAME | ENGINE v8.0
 * 40+ Unique Assets | Responsive State Handler
 */

const LotusStore = (() => {
    let state = {
        cart: JSON.parse(localStorage.getItem('lotus_session_cart')) || [],
        inventory: []
    };

    const $ = (s) => document.querySelector(s);
    const $$ = (s) => document.querySelectorAll(s);

    // 1. GENERATE 40+ PHOTOS
    const initInventory = () => {
        const categories = ["NEON", "VOID", "ETHER", "SILICON"];
        for(let i = 0; i < 42; i++) {
            state.inventory.push({
                id: i,
                name: `ACQUISITION_${1000 + i}`,
                price: 1800 + (Math.random() * 6000),
                img: `https://picsum.photos/seed/${i + 700}/800/1000`,
                cat: categories[i % 4]
            });
        }
    };

    // 2. NAV & VISUALS
    const initVisuals = () => {
        let lastScroll = 0;
        const header = $('#main-header');
        
        window.addEventListener('scroll', () => {
            const current = window.pageYOffset;
            if (current <= 0) header.classList.remove('nav-hidden', 'nav-scrolled');
            else if (current > lastScroll) header.classList.add('nav-hidden');
            else {
                header.classList.remove('nav-hidden');
                header.classList.add('nav-scrolled');
            }
            lastScroll = current;
        });

        const c = $('#cursor'), b = $('#cursor-blur');
        if (c && b) {
            window.addEventListener('mousemove', e => {
                gsap.to(c, { x: e.clientX, y: e.clientY, duration: 0 });
                gsap.to(b, { x: e.clientX - 22, y: e.clientY - 22, duration: 0.15 });
            });
        }
    };

    // 3. UI RENDERING
    const render = () => {
        const grid = $('#store-grid');
        if (!grid) return;
        grid.innerHTML = state.inventory.map(item => `
            <div class="grid-item" data-reveal>
                <img src="${item.img}" loading="lazy">
                <div class="item-overlay">
                    <span style="font-size:0.5rem; letter-spacing:3px; color:var(--accent)">${item.cat}</span>
                    <h3 style="font-family:var(--font-head); font-size:0.9rem; margin:10px 0">${item.name}</h3>
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-top:15px">
                        <span>$${Math.floor(item.price).toLocaleString()}</span>
                        <button class="action-btn" onclick="LotusStore.addItem(${item.id})">COLLECT</button>
                    </div>
                </div>
            </div>
        `).join('');
    };

    const updateCart = () => {
        const list = $('#cart-items');
        const count = $('.cart-count');
        if (count) count.innerText = state.cart.length;
        if (list) {
            list.innerHTML = state.cart.map((item, idx) => `
                <div class="cart-item-row">
                    <img src="${item.img}" style="width:65px; height:65px; object-fit:cover; border-radius:2px;">
                    <div style="flex:1">
                        <p style="font-size:0.75rem; letter-spacing:1px">${item.name}</p>
                        <p style="color:var(--accent); font-size:0.85rem">$${Math.floor(item.price).toLocaleString()}</p>
                    </div>
                    <button onclick="LotusStore.removeItem(${idx})" style="color:red; font-size:1.8rem; background:none; border:none;">&times;</button>
                </div>
            `).join('') || '<p style="text-align:center; opacity:0.2; margin-top:50px; letter-spacing:2px;">COLLECTION EMPTY</p>';
        }
        $('#cart-total').innerText = `$${state.cart.reduce((a,b) => a + b.price, 0).toLocaleString()}`;
        localStorage.setItem('lotus_session_cart', JSON.stringify(state.cart));
    };

    return {
        init: () => {
            initInventory();
            initVisuals();
            render();
            updateCart();
            const obs = new IntersectionObserver(ents => ents.forEach(e => e.isIntersecting && e.target.classList.add('active')));
            $$('[data-reveal]').forEach(el => obs.observe(el));
        },
        addItem: (id) => {
            state.cart.push(state.inventory.find(i => i.id === id));
            updateCart();
            LotusStore.toggleCart(true);
        },
        removeItem: (idx) => { state.cart.splice(idx, 1); updateCart(); },
        toggleCart: (s) => $('#cart-drawer').classList.toggle('open', s),
        toggleSidebar: (s) => $('#mobile-sidebar').classList.toggle('active', s),
        toggleTheme: () => {
            const t = document.body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            document.body.setAttribute('data-theme', t);
        }
    };
})();

document.addEventListener('DOMContentLoaded', LotusStore.init);
