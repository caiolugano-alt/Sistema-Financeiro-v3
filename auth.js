import { auth } from "./firebase.js";

import {

onAuthStateChanged,

signOut

} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

onAuthStateChanged(auth, (usuario) => {

if (!usuario) {

window.location.href = "index.html";

}

});

const btnSair = document.getElementById("btnSair");

if (btnSair) {

btnSair.addEventListener("click", async () => {

await signOut(auth);

window.location.href = "index.html";

});

}
