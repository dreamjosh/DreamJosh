let brandData = JSON.parse(localStorage.getItem('brandData')) || { name: "Dream Josh", tagline: "Fresh Food | Fast Delivery", phone: "+91 98765 43210", email: "support@dreamjosh.com", address: "Bengaluru, India" };
let offerData = JSON.parse(localStorage.getItem('offerData')) || { title: "Special Combo Offer", desc: "Get Burger + Fries + Drink", discount: "20% OFF" };
let categories = JSON.parse(localStorage.getItem('categories')) || [{ name: "Burgers", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=200&q=80" }];
let dishes = JSON.parse(localStorage.getItem('dishes')) || [{ name: "Cheese Burger", price: 249, rating: 4.6, reviews: 320, category: "Burgers", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&q=80" }];
let services = JSON.parse(localStorage.getItem('services')) || [{ title: "Home Delivery", desc: "Fast & hot food delivered to your doorstep.", icon: "fa-motorcycle" }];
let orders = JSON.parse(localStorage.getItem('orders')) || [];
let coupons = JSON.parse(localStorage.getItem('coupons')) || [];

document.getElementById('brandNameInput').value = brandData.name;
document.getElementById('brandTaglineInput').value = brandData.tagline;
document.getElementById('brandPhoneInput').value = brandData.phone;
document.getElementById('brandEmailInput').value = brandData.email;
document.getElementById('brandAddressInput').value = brandData.address;
document.getElementById('adminBrand').innerHTML = `<i class="fas fa-utensils me-2"></i>${brandData.name}`;
document.getElementById('offerTitleInput').value = offerData.title;
document.getElementById('offerDescInput').value = offerData.desc;
document.getElementById('offerDiscountInput').value = offerData.discount;

function saveBrand() {
    brandData = { name: document.getElementById('brandNameInput').value.trim(), tagline: document.getElementById('brandTaglineInput').value.trim(), phone: document.getElementById('brandPhoneInput').value.trim(), email: document.getElementById('brandEmailInput').value.trim(), address: document.getElementById('brandAddressInput').value.trim() };
    localStorage.setItem('brandData', JSON.stringify(brandData));
    document.getElementById('adminBrand').innerHTML = `<i class="fas fa-utensils me-2"></i>${brandData.name}`;
    alert("Branding Saved!");
}
function saveOffer() {
    offerData = { title: document.getElementById('offerTitleInput').value.trim(), desc: document.getElementById('offerDescInput').value.trim(), discount: document.getElementById('offerDiscountInput').value.trim() };
    localStorage.setItem('offerData', JSON.stringify(offerData));
    alert("Offer Saved!");
}

function renderDashboard() {
    document.getElementById('totalOrders').innerText = orders.length;
    document.getElementById('totalRevenue').innerText = '₹' + orders.reduce((s, o) => s + o.total, 0);
    document.getElementById('totalDishes').innerText = dishes.length;
    document.getElementById('totalCategories').innerText = categories.length;
}

function renderAdmin() {
    renderDashboard();
    const dishTable = document.getElementById('adminDishList');
    dishTable.innerHTML = '';
    dishes.forEach((dish, index) => {
        dishTable.innerHTML += `<tr><td><img src="${dish.img}" width="50" height="50" style="object-fit:cover;border-radius:8px;"></td><td class="fw-bold">${dish.name}</td><td>₹${dish.price}</td><td>⭐ ${dish.rating}</td><td>${dish.category || 'General'}</td><td><button class="btn btn-sm btn-warning" onclick="editDish(${index})"><i class="fas fa-edit"></i></button> <button class="btn btn-sm btn-danger" onclick="deleteDish(${index})"><i class="fas fa-trash"></i></button></td></tr>`;
    });
    const catList = document.getElementById('adminCatList');
    catList.innerHTML = '';
    categories.forEach((cat, index) => {
        catList.innerHTML += `<div class="col-md-3"><div class="border rounded p-3 text-center"><img src="${cat.img}" width="60" height="60" class="rounded-circle mb-2" style="object-fit:cover;"><h6 class="fw-bold mb-0">${cat.name}</h6><button class="btn btn-sm btn-danger mt-2" onclick="deleteCategory(${index})">Remove</button></div></div>`;
    });
    const serviceList = document.getElementById('adminServiceList');
    serviceList.innerHTML = '';
    services.forEach((service, index) => {
        serviceList.innerHTML += `<div class="col-md-3"><div class="border rounded p-3 text-center"><i class="fas ${service.icon} fs-2 text-warning mb-2"></i><h6 class="fw-bold mb-1">${service.title}</h6><p class="small text-muted">${service.desc}</p><button class="btn btn-sm btn-danger" onclick="deleteService(${index})">Remove</button></div></div>`;
    });
    const couponList = document.getElementById('adminCouponList');
    if(couponList) {
        couponList.innerHTML = '';
        coupons.forEach((c, i) => {
            couponList.innerHTML += `<div class="d-flex justify-content-between border-bottom py-2"><span><strong>${c.code}</strong> - ${c.discount}% OFF</span><button class="btn btn-sm btn-danger" onclick="deleteCoupon(${i})">Remove</button></div>`;
        });
    }
    const orderTable = document.getElementById('adminOrderList');
    orderTable.innerHTML = '';
    orders.forEach((order, index) => {
        let items = order.items.map(i => i.name).join(', ');
        let cust = order.customer ? `${order.customer.name} (${order.customer.phone})` : 'Guest';
        orderTable.innerHTML += `<tr><td class="small">${cust}</td><td class="fw-bold">${items}</td><td>₹${order.total}</td><td class="small text-muted">${order.time}</td><td><span class="badge bg-info">${order.status}</span></td><td><button class="btn btn-sm btn-success" onclick="markDone(${index})">Done</button> <button class="btn btn-sm btn-danger" onclick="deleteOrder(${index})">X</button></td></tr>`;
    });
}

function addDish() {
    const name = document.getElementById('dishName').value, price = document.getElementById('dishPrice').value, rating = document.getElementById('dishRating').value || 4.5, category = document.getElementById('dishCategory').value || 'General', img = document.getElementById('dishImg').value || 'https://via.placeholder.com/400';
    if(!name || !price) { alert("Name & Price required"); return; }
    dishes.push({ name, price: Number(price), rating: Number(rating), reviews: 100, category, img });
    localStorage.setItem('dishes', JSON.stringify(dishes));
    document.getElementById('dishName').value = ''; document.getElementById('dishPrice').value = ''; document.getElementById('dishRating').value = ''; document.getElementById('dishCategory').value = ''; document.getElementById('dishImg').value = '';
    renderAdmin();
}
function editDish(index) {
    const d = dishes[index];
    const newName = prompt("Dish Name:", d.name);
    const newPrice = prompt("Price:", d.price);
    const newRating = prompt("Rating:", d.rating);
    if(newName && newPrice) {
        dishes[index] = { ...d, name: newName, price: Number(newPrice), rating: Number(newRating) || d.rating };
        localStorage.setItem('dishes', JSON.stringify(dishes));
        renderAdmin();
    }
}
function deleteDish(index) { if(confirm("Delete this dish?")) { dishes.splice(index, 1); localStorage.setItem('dishes', JSON.stringify(dishes)); renderAdmin(); } }

function addCategory() {
    const name = document.getElementById('catName').value, img = document.getElementById('catImg').value || 'https://via.placeholder.com/200';
    if(!name) { alert("Category Name required"); return; }
    categories.push({ name, img });
    localStorage.setItem('categories', JSON.stringify(categories));
    document.getElementById('catName').value = ''; document.getElementById('catImg').value = '';
    renderAdmin();
}
function deleteCategory(index) { if(confirm("Delete this category?")) { categories.splice(index, 1); localStorage.setItem('categories', JSON.stringify(categories)); renderAdmin(); } }

function addService() {
    const title = document.getElementById('serviceTitle').value, desc = document.getElementById('serviceDesc').value, icon = document.getElementById('serviceIcon').value || 'fa-star';
    if(!title || !desc) { alert("Title & Description required"); return; }
    services.push({ title, desc, icon });
    localStorage.setItem('services', JSON.stringify(services));
    document.getElementById('serviceTitle').value = ''; document.getElementById('serviceDesc').value = ''; document.getElementById('serviceIcon').value = '';
    renderAdmin();
}
function deleteService(index) { if(confirm("Delete this service?")) { services.splice(index, 1); localStorage.setItem('services', JSON.stringify(services)); renderAdmin(); } }

function addCoupon() {
    const code = document.getElementById('couponCode').value.trim().toUpperCase();
    const discount = document.getElementById('couponDiscount').value;
    if(!code || !discount) { alert("Code & Discount required"); return; }
    coupons.push({ code, discount: Number(discount) });
    localStorage.setItem('coupons', JSON.stringify(coupons));
    document.getElementById('couponCode').value = ''; document.getElementById('couponDiscount').value = '';
    renderAdmin();
}
function deleteCoupon(index) { if(confirm("Delete this coupon?")) { coupons.splice(index, 1); localStorage.setItem('coupons', JSON.stringify(coupons)); renderAdmin(); } }

function markDone(index) { orders[index].status = "Completed"; localStorage.setItem('orders', JSON.stringify(orders)); renderAdmin(); }
function deleteOrder(index) { if(confirm("Delete this order?")) { orders.splice(index, 1); localStorage.setItem('orders', JSON.stringify(orders)); renderAdmin(); } }
function logout() { localStorage.removeItem('adminLoggedIn'); window.location.href = 'admin-login.html'; }
function resetData() { if(confirm("Reset everything?")) { localStorage.clear(); location.reload(); } }

if(window.db) {
    listenOrders((data) => { orders = data; renderAdmin(); });
}
renderAdmin();
