function applyCoupon() {
    const code = document.getElementById('couponCode')?.value.trim().toUpperCase();
    if(!code) return;
    let coupons = JSON.parse(localStorage.getItem('coupons')) || [];
    const found = coupons.find(c => c.code === code);
    if(found) {
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        let total = cart.reduce((s, i) => s + i.price, 0);
        let discount = Math.round(total * found.discount / 100);
        alert(`Coupon Applied! ${found.discount}% OFF = ₹${discount} saved.`);
        document.getElementById('cart-total').innerText = '₹' + (total - discount);
        localStorage.setItem('appliedCoupon', JSON.stringify(found));
    } else { alert("Invalid Coupon Code!"); }
}
