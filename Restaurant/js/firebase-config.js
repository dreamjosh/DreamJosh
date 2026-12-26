// Firebase Configuration - Apni config yahan paste karein
// https://console.firebase.google.com se project banayein
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    databaseURL: "https://YOUR_PROJECT-default-rtdb.firebaseio.com",
    projectId: "YOUR_PROJECT",
    storageBucket: "YOUR_PROJECT.appspot.com",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
};

// Firebase SDK loaded? Check karein
if(typeof firebase !== 'undefined' && firebaseConfig.apiKey !== "YOUR_API_KEY") {
    firebase.initializeApp(firebaseConfig);
    window.db = firebase.database();
    console.log("Firebase Connected!");
} else {
    window.db = null;
    console.log("Firebase not configured - using localStorage only");
}

// Save Order to Firebase
function saveOrderToFirebase(order) {
    if(window.db) { window.db.ref('orders').push(order); }
}

// Listen Orders Real-time
function listenOrders(callback) {
    if(window.db) {
        window.db.ref('orders').on('value', (snapshot) => {
            const data = snapshot.val();
            if(data) callback(Object.values(data));
        });
    }
}
