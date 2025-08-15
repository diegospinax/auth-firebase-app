import { initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  setPersistence,
  browserLocalPersistence,
} from "firebase/auth";
import { getFirestore, doc, setDoc, serverTimestamp } from "firebase/firestore";

export type UserRegisterData = {
  email: string;
  password: string;
  name: string;
  maritalStatus: string;
};

// ⛳️ Reemplaza por tus credenciales reales
const firebaseConfig = {
  apiKey: import.meta.env.VITE_firebase_apiKey,
  authDomain: import.meta.env.VITE_firebase_authDomain,
  projectId: import.meta.env.VITE_firebase_projectId,
  storageBucket: import.meta.env.VITE_firebase_storageBucket,
  messagingSenderId: import.meta.env.VITE_firebase_messagingSenderId,
  appId: import.meta.env.VITE_firebase_appId,
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();

// Persistencia en localStorage
setPersistence(auth, browserLocalPersistence).catch((e) =>
  console.error("Persistencia:", e)
);

// --- Email+Password: REGISTRO (con nombre y estado civil)
export async function registerWithEmail(registerData: UserRegisterData) {
  const cred = await createUserWithEmailAndPassword(
    auth,
    registerData.email,
    registerData.password
  );
  await updateProfile(cred.user, { displayName: registerData.name || "" });

  // Guarda extras
  await setDoc(doc(db, "users", cred.user.uid), {
    name: registerData.name || "",
    maritalStatus: registerData.maritalStatus || "",
    email: registerData.email,
    createdAt: serverTimestamp(),
  });

  return cred.user;
}

// --- Email+Password: LOGIN
export async function loginWithEmail(email: string, password: string) {
  const { user } = await signInWithEmailAndPassword(auth, email, password);
  return user;
}

// --- Google: LOGIN
export async function loginWithGoogle() {
  const { user } = await signInWithPopup(auth, googleProvider);
  // merge mínimos
  await setDoc(
    doc(db, "users", user.uid),
    {
      name: user.displayName || "",
      email: user.email || "",
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );
  return user;
}

// --- LOGOUT
export async function logout() {
  await signOut(auth);
}

// Exports agrupados (compatibilidad con tus imports)
export default app;
