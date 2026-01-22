import { db } from "./firebase.js";
import { ref, push } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

export function logAction(userId, role, action) {
    push(ref(db, "logs"), {
        userId,
        role,
        action,
        timestamp: new Date().toISOString()
    });

    console.log(`[LOG] ${role} | ${action}`);
}
