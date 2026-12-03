import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";

import {
getAuth
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

import {
getFirestore,
collection,
addDoc,
getDocs,
deleteDoc,
doc,
updateDoc
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

import { firebaseConfig } from "./config.js";

// Inicializa o Firebase
const app = initializeApp(firebaseConfig);

// Serviços utilizados
const auth = getAuth(app);
const db = getFirestore(app);

// Exporta para os outros arquivos
export {
auth,
db,
collection,
addDoc,
getDocs,
deleteDoc,
doc,
updateDoc
};