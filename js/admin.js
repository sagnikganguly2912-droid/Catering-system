import { auth, db } from './firebase.js';
import { signInWithEmailAndPassword, onAuthStateChanged, signOut } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js';
import { ref, push, onValue } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js';

window.adminLogin = function() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    signInWithEmailAndPassword(auth, email, password)
        .then((cred) => {
            logAction(cred.user.uid, "admin", "Admin logged in");
            window.location.href = "admin-dashboard.html";
        })
        .catch(error => alert(error.message));
};

window.addProduct = function() {
    const name = document.getElementById("productName").value;
    const price = document.getElementById("price").value;
    if (!name || !price) return alert("Fill all fields");

    push(ref(db, "products"), { name, price });
    alert("Product added");
};

onAuthStateChanged(auth, (user) => {
    if (user && document.getElementById("orderList")) {
        const orderRef = ref(db, "orders");
        onValue(orderRef, (snapshot) => {
            const orderList = document.getElementById("orderList");
            orderList.innerHTML = "";

            snapshot.forEach((child) => {
                const order = child.val();
                const li = document.createElement("li");
                li.textContent = `Order by User: ${order.userId} | Status: ${order.status}`;
                orderList.appendChild(li);
            });
        });
    }
});

window.logoutAdmin = function() {
    logAction(auth.currentUser.uid, "admin", "Admin logged out");
    signOut(auth).then(() => window.location.href = "admin-login.html");
};
