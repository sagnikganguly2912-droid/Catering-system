import { auth, db } from './firebase.js';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js';
import { ref, set } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js';

window.registerVendor = function() {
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
            set(ref(db, "vendors/" + user.uid), {
                name,
                email,
                role: "vendor"
            });
            alert("Registration successful");
            window.location.href = "vendor-dashboard.html";
        })
        .catch(error => alert(error.message));
};

window.loginVendor = function() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    signInWithEmailAndPassword(auth, email, password)
        .then((cred) => {
            logAction(cred.user.uid, "vendor", "Vendor logged in");
            window.location.href = "vendor-dashboard.html";
        })
        .catch(error => alert(error.message));
};

window.logoutVendor = function() {
    logAction(auth.currentUser.uid, "vendor", "Vendor logged out");
    signOut(auth).then(() => window.location.href = "vendor-login.html");
};
