import { initializeApp } from "https://www.gstatic.com/firebasejs/11.7.3/firebase-app.js";
      import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    onAuthStateChanged,
    signOut,
    fetchSignInMethodsForEmail,
    sendEmailVerification,
    sendPasswordResetEmail,
    EmailAuthProvider,
    reauthenticateWithCredential
} from "https://www.gstatic.com/firebasejs/11.7.3/firebase-auth.js";
        import {
            getFirestore,
            doc,
            setDoc,
            getDoc,
            collection,
             getDocs,
             onSnapshot
        } from "https://www.gstatic.com/firebasejs/11.7.3/firebase-firestore.js";
const firebaseConfig = {
            apiKey: "AIzaSyBElNNxsQ7R0DKnF_UI0uw1fyGGFqqnvew",
            authDomain: "hondasystem-c4abd.firebaseapp.com",
            projectId: "hondasystem-c4abd",
            storageBucket: "hondasystem-c4abd.firebasestorage.app",
            messagingSenderId: "310544150369",
            appId: "1:310544150369:web:1d7505a560cec831ff1f20"
        };

        const app = initializeApp(firebaseConfig);

       const auth = getAuth(app);
const db = getFirestore(app);

window.firebase = {
    auth,
    db,
sendPasswordResetEmail,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    fetchSignInMethodsForEmail,
    sendEmailVerification,
    onAuthStateChanged,
    signOut,
    EmailAuthProvider,
reauthenticateWithCredential,

    doc,
    setDoc,
    getDoc,
    collection,
getDocs,
onSnapshot,
};