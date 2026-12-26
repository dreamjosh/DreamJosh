let brandData = JSON.parse(localStorage.getItem('brandData')) || { name: "Dream Josh", tagline: "Fresh Food | Fast Delivery", phone: "+91 98765 43210", email: "support@dreamjosh.com", address: "Bengaluru, India" };
document.title = brandData.name + " - Online Ordering";
document.getElementById('brandName').innerHTML = `<i class="fas fa-utensils text-primary-custom me-2"></i>${brandData.name}`;
document.getElementById('footerBrand').innerText = brandData.name;
document.getElementById('footerTagline').innerText = brandData.tagline;
document.getElementById('footerPhone').innerText = brandData.phone;
document.getElementById('footerEmail').innerText = brandData.email;
document.getElementById('footerAddress').innerText = brandData.address;
document.getElementById('copyrightBrand').innerText = brandData.name;

let offerData = JSON.parse(localStorage.getItem('offerData')) || { title: "Special Combo Offer", desc: "Get Burger + Fries + Drink", discount: "20% OFF" };
document.getElementById('offerTitle').innerText = offerData.title;
document.getElementById('offerDesc').innerText = offerData.desc;
document.getElementById('offerDiscount').innerText = offerData.discount;

const defaultCategories = [
    { name: "Burgers", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=200&q=80" },
    { name: "Pizza", img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=200&q=80" },
    { name: "Biryani", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=200&q=80" }
];
const defaultDishes = [
    { name: "Cheese Burger", price: 249, rating: 4.6, reviews: 320, category: "Burgers", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&q=80" },
    { name: "Veg Pizza", price: 499, rating: 4.5, reviews: 210, category: "Pizza", img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80" },
    { name: "Chicken Biryani", price: 299, rating: 4.8, reviews: 450, category: "Biryani", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=400&q=80" }
];
const defaultServices = [
    { title: "Home Delivery", desc: "Fast & hot food delivered to your doorstep.", icon: "fa-motorcycle" },
    { title: "Table Booking", desc: "Book a table in advance for special occasions.", icon: "fa-chair" },
    { title: "Catering", desc: "Bulk orders & party catering available.", icon: "fa-users" },
    { title: "Takeaway", desc: "Order online and pick up from restaurant.", icon: "fa-shopping-bag" }
];

let categories = JSON.parse(localStorage.getItem('categories')) || defaultCategories;
let dishes = JSON.parse(localStorage.getItem('dishes')) || defaultDishes;
let services = JSON.parse(localStorage.getItem('services')) || defaultServices;

const catList = document.getElementById('category-list');
catList.innerHTML = '';
categories.forEach(cat => {
    catList.innerHTML += `<div class="col-6 col-md-3 col-lg-2"><div class="cat-card"><img src="${cat.img}" alt="${cat.name}"><h6 class="mb-0 fw-bold">${cat.name}</h6></div></div>`;
});

function renderDishes(list) {
    const dishList = document.getElementById('dish-list');
    dishList.innerHTML = '';
    list.forEach((dish, index) => {
        const origIndex = dishes.findIndex(d => d.name === dish.name);
        dishList.innerHTML += `
            <div class="col-md-6 col-lg-3">
                <div class="dish-card">
                    <img src="${dish.img}" alt="${dish.name}">
                    <div class="p-3">
                        <h5 class="fw-bold mb-1">${dish.name}</h5>
                        <div class="text-warning mb-2"><i class="fas fa-star"></i> ${dish.rating} <span class="text-muted">(${dish.reviews})</span></div>
                        <div class="d-flex justify-content-between align-items-center">
                            <span class="dish-price">₹${dish.price}</span>
                            <button class="btn btn-primary-custom rounded-circle" style="width:40px;height:40px;" onclick="addToCart(${origIndex})"><i class="fas fa-shopping-cart"></i></button>
                        </div>
                    </div>
                </div>
            </div>`;
    });
}
renderDishes(dishes);

const serviceList = document.getElementById('service-list');
serviceList.innerHTML = '';
services.forEach(service => {
    serviceList.innerHTML += `<div class="col-md-6 col-lg-3"><div class="service-card"><i class="fas ${service.icon} service-icon"></i><h5 class="fw-bold">${service.title}</h5><p class="text-muted mb-0">${service.desc}</p></div></div>`;
});

let cart = JSON.parse(localStorage.getItem('cart')) || [];
function updateCartUI() {
    document.getElementById('cart-count').innerText = cart.length;
    const cartItems = document.getElementById('cart-items');
    cartItems.innerHTML = '';
    let total = 0;
    cart.forEach((item, index) => {
        total += item.price;
        cartItems.innerHTML += `<div class="d-flex justify-content-between align-items-center mb-2 border-bottom pb-2"><div><strong>${item.name}</strong><br><span class="text-muted">₹${item.price}</span></div><button class="btn btn-sm btn-outline-danger" onclick="removeFromCart(${index})"><i class="fas fa-trash"></i></button></div>`;
    });
    document.getElementById('cart-total').innerText = '₹' + total;
    localStorage.setItem('cart', JSON.stringify(cart));
}
function addToCart(index) { cart.push(dishes[index]); updateCartUI(); alert(dishes[index].name + " cart mein add ho gaya!"); }
function removeFromCart(index) { cart.splice(index, 1); updateCartUI(); }
function toggleCart() { document.getElementById('cartDrawer').classList.toggle('open'); document.getElementById('cartOverlay').classList.toggle('show'); }

function openLogin() {
    const modal = new bootstrap.Modal(document.getElementById('loginModal'));
    modal.show();
}
function saveCustomer() {
    const name = document.getElementById('custName').value;
    const phone = document.getElementById('custPhone').value;
    const address = document.getElementById('custAddress').value;
    if(!name || !phone) { alert("Name & Phone required"); return; }
    localStorage.setItem('customer', JSON.stringify({ name, phone, address }));
    alert("Customer Saved!");
    bootstrap.Modal.getInstance(document.getElementById('loginModal')).hide();
}

function checkout() {
    if(cart.length === 0) { alert("Cart khali hai!"); return; }
    let customer = JSON.parse(localStorage.getItem('customer')) || { name: "Guest", phone: "", address: "" };
    let orders = JSON.parse(localStorage.getItem('orders')) || [];
    let total = cart.reduce((sum, item) => sum + item.price, 0);
    let itemsStr = cart.map(i => `${i.name} (₹${i.price})`).join(', ');
    let order = { customer, items: cart, total, time: new Date().toLocaleString(), status: "New" };
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));
    saveOrderToFirebase(order);
    if(confirm("Order place ho gaya! WhatsApp par bhi bhejna chahte hain?")) {
        sendOrderToWhatsApp({ items: itemsStr, total, time: order.time });
    }
    cart = []; updateCartUI(); toggleCart(); alert("Order place ho gaya!");
}
updateCartUI();
