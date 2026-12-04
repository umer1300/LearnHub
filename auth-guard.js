
import { auth } from "./firebase.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

// Hide the page until Firebase checks the login status
document.documentElement.style.visibility = "hidden";

onAuthStateChanged(auth, (user) => {

    if (user) {
        // User is logged in
        document.documentElement.style.visibility = "visible";
    } else {
        // User is not logged in
        window.location.replace("login.html");
    }

});
