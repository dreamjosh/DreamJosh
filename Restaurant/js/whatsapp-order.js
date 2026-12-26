function sendOrderToWhatsApp(orderDetails) {
    const phone = brandData.phone.replace(/\D/g, '');
    const message = `🍔 *New Order - ${brandData.name}*%0A%0A📋 Items: ${orderDetails.items}%0A💰 Total: ₹${orderDetails.total}%0A⏰ Time: ${orderDetails.time}%0A%0A📍 Please confirm my order.`;
    window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
}
