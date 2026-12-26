function requestNotificationPermission() {
    if("Notification" in window && Notification.permission !== "granted") Notification.requestPermission();
}
function notifyNewOrder(order) {
    if(Notification.permission === "granted") {
        new Notification("🔔 Naya Order Aaya!", { body: `Total: ₹${order.total} | ${order.items.map(i => i.name).join(', ')}`, icon: "https://cdn-icons-png.flaticon.com/512/1046/1046784.png" });
    }
    const audio = new Audio('https://www.soundjay.com/buttons/sounds/button-3.mp3');
    audio.play().catch(() => {});
}
requestNotificationPermission();
