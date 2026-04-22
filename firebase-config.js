// ============================================================
// THE GLAM MART — Firebase Configuration
// Replace these values with your actual Firebase project config
// ============================================================

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

const db       = firebase.firestore();
const auth     = firebase.auth();
const storage  = firebase.storage ? firebase.storage() : null;

// ── Firestore helpers ──────────────────────────────────────

// Collections
const COLLECTIONS = {
  products   : "products",
  orders     : "orders",
  deals      : "deals",
  categories : "categories",
  customers  : "customers",
  settings   : "settings"
};

// Generic CRUD
async function addDoc(col, data) {
  return db.collection(col).add({ ...data, createdAt: firebase.firestore.FieldValue.serverTimestamp() });
}
async function setDoc(col, id, data) {
  return db.collection(col).doc(id).set(data, { merge: true });
}
async function updateDoc(col, id, data) {
  return db.collection(col).doc(id).update({ ...data, updatedAt: firebase.firestore.FieldValue.serverTimestamp() });
}
async function deleteDoc(col, id) {
  return db.collection(col).doc(id).delete();
}
async function getDoc(col, id) {
  const snap = await db.collection(col).doc(id).get();
  return snap.exists ? { id: snap.id, ...snap.data() } : null;
}
async function getDocs(col, constraints = []) {
  let ref = db.collection(col);
  constraints.forEach(c => { ref = ref[c.method](...c.args); });
  const snap = await ref.get();
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

// Real-time listener
function onSnapshot(col, callback, constraints = []) {
  let ref = db.collection(col);
  constraints.forEach(c => { ref = ref[c.method](...c.args); });
  return ref.onSnapshot(snap => {
    callback(snap.docs.map(d => ({ id: d.id, ...d.data() })));
  });
}

// Settings helpers
async function getSetting(key) {
  const doc = await getDoc(COLLECTIONS.settings, key);
  return doc ? doc.value : null;
}
async function setSetting(key, value) {
  return setDoc(COLLECTIONS.settings, key, { value });
}

// Auth helpers
async function loginAdmin(email, password) {
  return auth.signInWithEmailAndPassword(email, password);
}
async function logoutAdmin() {
  return auth.signOut();
}
function onAuthChange(callback) {
  return auth.onAuthStateChanged(callback);
}

window.GlamFirebase = {
  db, auth,
  COLLECTIONS,
  addDoc, setDoc, updateDoc, deleteDoc, getDoc, getDocs,
  onSnapshot, getSetting, setSetting,
  loginAdmin, logoutAdmin, onAuthChange
};