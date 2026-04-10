const allProducts = [
    { id: 1, name: "Tênis FLEX Air Max", price: 800, promo: 20, cat: "Masculino", img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400" },
    { id: 2, name: "Camiseta FLEX Essential", price: 150, promo: 0, cat: "Masculino", img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400" },
    { id: 3, name: "Jaqueta Windbreaker Noir", price: 400, promo: 30, cat: "Masculino", img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400" },
    { id: 4, name: "Legging FLEX Pro", price: 200, promo: 40, cat: "Feminino", img: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=400" },
    { id: 5, name: "Tênis Infantil Run", price: 250, promo: 20, cat: "Infantil", img: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=400" },
    { id: 6, name: "Boné FLEX Heritage", price: 120, promo: 0, cat: "Acessórios", img: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=400" },
    { id: 7, name: "Shorts FLEX Dry-Fit", price: 180, promo: 30, cat: "Masculino", img: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=400" },
    { id: 8, name: "Mochila Urban Tech", price: 350, promo: 40, cat: "Acessórios", img: "https://images.unsplash.com/photo-1553062407-98eeb94c6a62?w=400" }
];

let cart = JSON.parse(localStorage.getItem('cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

document.addEventListener('DOMContentLoaded', () => {
    renderProducts(allProducts);
    updateCounts();
});

function renderProducts(productsToRender) {
    const list = document.getElementById('product-list');
    list.innerHTML = productsToRender.map(p => {
        const finalPrice = p.promo > 0 ? p.price * (1 - p.promo/100) : p.price;
        return `
        <div class="product-card">
            <div class="img-wrapper">
                <img src="${p.img}">
                <div class="card-actions">
                    <button onclick="addToWish(${p.id})"><i class="fa-solid fa-heart"></i></button>
                    <button onclick="addToCart(${p.id})"><i class="fa-solid fa-cart-plus"></i></button>
                </div>
                ${p.promo > 0 ? `<span class="badge">-${p.promo}%</span>` : ''}
            </div>
            <div class="p-info">
                <h3>${p.name}</h3>
                <p>${p.cat}</p>
                <div class="prices">
                    <span class="${p.promo > 0 ? 'old-price' : ''}">R$ ${p.price.toFixed(2)}</span>
                    ${p.promo > 0 ? `<span class="new-price">R$ ${finalPrice.toFixed(2)}</span>` : ''}
                </div>
            </div>
        </div>`;
    }).join('');
}

// LÓGICA DO CARRINHO
function addToCart(id) {
    const product = allProducts.find(p => p.id === id);
    cart.push(product);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCounts();
    document.getElementById('cart-sidebar').classList.add('active');
}

function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCounts();
}

function renderCartItems() {
    const cartContainer = document.getElementById('cart-items');
    const totalContainer = document.getElementById('cart-total');
    let total = 0;

    if (cart.length === 0) {
        cartContainer.innerHTML = "<p style='padding:20px; text-align:center'>Carrinho vazio</p>";
        totalContainer.innerText = "R$ 0,00";
        return;
    }

    cartContainer.innerHTML = cart.map((item, index) => {
        const price = item.promo > 0 ? item.price * (1 - item.promo/100) : item.price;
        total += price;
        return `
            <div style="display:flex; gap:10px; margin-bottom:15px; align-items:center">
                <img src="${item.img}" width="60">
                <div style="flex:1">
                    <h4 style="font-size:14px">${item.name}</h4>
                    <p>R$ ${price.toFixed(2)}</p>
                </div>
                <i class="fa-solid fa-trash" onclick="removeFromCart(${index})" style="cursor:pointer; color:red"></i>
            </div>`;
    }).join('');
    totalContainer.innerText = `R$ ${total.toFixed(2)}`;
}

// LÓGICA DOS FAVORITOS
function addToWish(id) {
    if(wishlist.find(p => p.id === id)) return alert("Já está nos favoritos!");
    const product = allProducts.find(p => p.id === id);
    wishlist.push(product);
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    updateCounts();
}

function removeFromWish(index) {
    wishlist.splice(index, 1);
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    updateCounts();
}

function renderWishlistItems() {
    const wishContainer = document.getElementById('wishlist-items');
    if (wishlist.length === 0) {
        wishContainer.innerHTML = "<p style='padding:20px; text-align:center'>Nenhum favorito</p>";
        return;
    }
    wishContainer.innerHTML = wishlist.map((item, index) => `
        <div style="display:flex; gap:10px; margin-bottom:15px; align-items:center">
            <img src="${item.img}" width="60">
            <div style="flex:1">
                <h4 style="font-size:14px">${item.name}</h4>
            </div>
            <i class="fa-solid fa-trash" onclick="removeFromWish(${index})" style="cursor:pointer; color:red"></i>
        </div>`).join('');
}

// UTILITÁRIOS
function updateCounts() {
    document.getElementById('cart-count').innerText = cart.length;
    document.getElementById('wish-count').innerText = wishlist.length;
    renderCartItems();
    renderWishlistItems();
}

function filterByPromo(val) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    event.target.classList.add('active');
    renderProducts(val === 'all' ? allProducts : allProducts.filter(p => p.promo === val));
}

function searchProducts() {
    const term = document.getElementById('main-search').value.toLowerCase();
    renderProducts(allProducts.filter(p => p.name.toLowerCase().includes(term)));
}

function toggleCart() { document.getElementById('cart-sidebar').classList.toggle('active'); }
function toggleWishlist() { document.getElementById('wishlist-sidebar').classList.toggle('active'); }
function openLogin() { document.getElementById('login-modal').style.display = 'block'; }
function closeLogin() { document.getElementById('login-modal').style.display = 'none'; }