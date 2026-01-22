import { auth, db } from './firebase.js';
import { ref, push, onValue } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js';
import { onAuthStateChanged, signOut } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js';

window.addProduct = function() {
    const name = document.getElementById("productName").value;
    const price = document.getElementById("price").value;
    const description = document.getElementById("description").value;

    const user = auth.currentUser;
    if (!user) return alert("Not logged in");
    if (!name || !price) return alert("Fill all fields");

    push(ref(db, "products"), {
        name,
        price,
        description,
        vendorId: user.uid
    });

    alert("Product added successfully");
};

onAuthStateChanged(auth, (user) => {
    if (user && document.getElementById("productList")) {
        const productRef = ref(db, "products");
        onValue(productRef, (snapshot) => {
            const list = document.getElementById("productList");
            list.innerHTML = "";

            snapshot.forEach((child) => {
                const data = child.val();
                if (data.vendorId === user.uid) {
                    const li = document.createElement("li");
                    li.textContent = `${data.name} - Rs${data.price}`;
                    list.appendChild(li);
                }
            });
        });
    }
});

window.logoutVendor = function() {
    logAction(auth.currentUser.uid, "vendor", "Vendor logged out");
    signOut(auth).then(() => window.location.href = "vendor-login.html");
};
