const products = [
    {id:1,title:'Wool Overcoat',category:'outerwear',price:399.00,desc:'Mid-length, tailored fit. 100% wool.'},
    {id:2,title:'Merino Crew',category:'knitwear',price:129.00,desc:'Fine merino, soft handle.'},
    {id:3,title:'Oxford Shirt',category:'shirts',price:89.00,desc:'Classic button-down, 2 ply cotton.'},
    {id:4,title:'Cashmere Scarf',category:'accessories',price:149.00,desc:'Lightweight cashmere for layering.'},
    {id:5,title:'Tweed Blazer',category:'outerwear',price:349.00,desc:'Structured, half-lined blazer in herringbone.'},
    {id:6,title:'Silk Pocket Square',category:'accessories',price:39.00,desc:'Hand-rolled edges.'}
];

let cart = [];

const q = (s) => document.querySelector(s);
const qa = (s) => document.querySelectorAll(s);

function formatPrice(n){return n.toFixed(2)}

function renderProducts(list){
    const grid = q('#productGrid');
    grid.innerHTML = '';
    list.forEach(p=>{
        const div = document.createElement('article');
        div.className='product';
        div.innerHTML = `
        <div class="thumb">${p.title}</div>
        <div>
            <h4>${p.title}</h4>
            <p class="small">${p.desc}</p>
        </div>
        <div class="price-row">
            <div>€${formatPrice(p.price)}</div>
            <div><button class="btn" data-id="${p.id}">Add</button></div>
        </div>
        `;
        grid.appendChild(div);
    });
    qa('.product .btn').forEach(b=>b.addEventListener('click',e=>{
        const id = Number(e.currentTarget.dataset.id);
        addToCart(id);
    }));
}

function addToCart(id){
    const product = products.find(p=>p.id===id);
    const existing = cart.find(i=>i.id===id);
    if(existing){ existing.qty += 1 } else { cart.push({...product, qty:1}) }
    updateCartUI();
}
function removeFromCart(id){ cart = cart.filter(i=>i.id!==id); updateCartUI() }
function updateCartUI(){
    q('#cartCount').textContent = cart.reduce((s,i)=>s+i.qty,0);
    const items = q('#cartItems');
    items.innerHTML = '';
    cart.forEach(i=>{
        const el = document.createElement('div');
        el.className = 'cart-item';
        el.innerHTML = `
        <div style="width:56px;height:56px;border-radius:6px;background:rgba(17,34,68,0.04);display:flex;align-items:center;justify-content:center">${i.title.split(' ')[0]}</div>
        <div style="flex:1">
            <div style="font-weight:600">${i.title}</div>
            <div class="small">€${formatPrice(i.price)} × ${i.qty}</div>
        </div>
        <div style="text-align:right">
            <button class="btn small remove" data-id="${i.id}">Remove</button>
        </div>
        `;
        items.appendChild(el);
    });
    const total = cart.reduce((s,i)=>s+i.price*i.qty,0);
    q('#cartTotal').textContent = formatPrice(total);
    qa('.cart-item .remove').forEach(b=>b.addEventListener('click',e=>{
        removeFromCart(Number(e.currentTarget.dataset.id));
    }));
}

function applyFilters(){
    const category = q('#filterSelect').value;
    const qText = q('#searchInput').value.trim().toLowerCase();
    let list = products.slice();
    if(category !== 'all') list = list.filter(p=>p.category===category);
    if(qText) list = list.filter(p=> (p.title+' '+p.desc).toLowerCase().includes(qText));
    renderProducts(list);
}

function setup(){
    renderProducts(products);
    q('#filterSelect').addEventListener('change',applyFilters);
    q('#searchInput').addEventListener('input',applyFilters);
    q('#cartBtn').addEventListener('click',()=>{
        q('#cartModal').style.display='flex';
        q('#cartModal').setAttribute('aria-hidden','false');
    });
    q('#closeCart').addEventListener('click',()=>{
        q('#cartModal').style.display='none';
        q('#cartModal').setAttribute('aria-hidden','true');
    });
    q('#hamburger').addEventListener('click',()=>{
        const m = q('#mobileMenu');
        m.style.display = m.style.display==='block'? 'none' : 'block';
    });
    q('#year').textContent = new Date().getFullYear();
    q('#searchBtn').addEventListener('click',()=> q('#searchInput').focus());
    q('#checkoutBtn').addEventListener('click',()=>{
        if(cart.length===0){ alert('Your cart is empty'); return }
        alert('Checkout demo — integrate payment gateway to proceed.');
    });
}

document.addEventListener('DOMContentLoaded', setup);