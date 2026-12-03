import { auth } from "./firebase.js";

import {
signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

const form = document.getElementById("loginForm");
const mensagem = document.getElementById("mensagem");

form.addEventListener("submit", async (e) => {

e.preventDefault();

const email = document.getElementById("email").value.trim();

const senha = document.getElementById("senha").value;

try {

await signInWithEmailAndPassword(auth, email, senha);

window.location.href = "dashboard.html";

} catch (erro) {

mensagem.innerHTML = erro.message;

}

});
