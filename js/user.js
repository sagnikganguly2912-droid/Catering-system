import { logAction } from "./logger.js";
import { auth, db } from './firebase.js';
import { 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword, 
    onAuthStateChanged, 
    signOut 
} from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js';
import { ref, set, push, onValue } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js';


window.registerUser = function() {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (!name || !email || !password) {
        alert("Fill all fields");
        return;
    }

    createUserWithEmailAndPassword(auth, email, password)
        .then(userCredential => {
            const user = userCredential.user;
            set(ref(db, "users/" + user.uid), {
                name,
                email,
                role: "user"
            });
            
            logAction(user.uid, "user", "User registered");
            alert("User Registered");
            window.location.href = "user-dashboard.html";
        })
        .catch(error => alert(error.message));

};

window.loginUser = function() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    signInWithEmailAndPassword(auth, email, password)
    .then((cred) => {
    logAction(cred.user.uid, "user", "User logged in");
    window.location.href = "user-dashboard.html";
     })
      .catch(err => alert(err.message));

};

window.logoutUser = function () {
    logAction(auth.currentUser.uid, "user", "User logged out");
    signOut(auth).then(() => window.location.href = "user-login.html");
};


onAuthStateChanged(auth, (user) => {
    if (user && document.getElementById("productList")) {
        const productRef = ref(db, "products");
        onValue(productRef, (snapshot) => {
            const productList = document.getElementById("productList");
            productList.innerHTML = "";

            snapshot.forEach((child) => {
                const product = child.val();
                const li = document.createElement("li");
                li.textContent = `${product.name} - Rs${product.price}`;

                const button = document.createElement("button");
                button.textContent = "Add to cart";
                button.onclick = () => addToCart(product);

                li.appendChild(button);
                productList.appendChild(li);
            });
        });
    }
});

function addToCart(product) {
    const user = auth.currentUser;
    if (!user) {
        alert("Please login first");
        return;
    }

    push(ref(db, "cart/" + user.uid), product);
    alert("Added to cart");
    logAction(user.uid, "user", "Added product to cart");

}

window.placeOrder = function() {
    const user = auth.currentUser;
    if (!user) return alert("Login required");

    const cartRef = ref(db, "cart/" + user.uid);
    onValue(cartRef, (snapshot) => {
        if (!snapshot.exists()) {
            alert("Cart empty");
            return;
        }

        push(ref(db, "orders"), {
            userId: user.uid,
            items: snapshot.val(),
            status: "Placed"
        });

        logAction(user.uid, "user", "Order placed");
        alert("Order placed");
    }, { onlyOnce: true });
    

};
