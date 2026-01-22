import { auth, db } from "./firebase.js";
import { ref, get } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

onAuthStateChanged(auth, async (user) => {
    if (!user) return;

    const paths = ["users", "vendors", "admins"];

    for (let path of paths) {
        const snap = await get(ref(db, `${path}/${user.uid}`));
        if (snap.exists()) {
            const data = snap.val();
            document.getElementById("name").innerText = data.name;
            document.getElementById("email").innerText = data.email;
            document.getElementById("role").innerText = data.role;
            break;
        }
    }
});

window.goBack = () => history.back();
