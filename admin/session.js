// Sign-in and server calls shared by every admin page. No secrets are in these files: the server checks
// the Google account on every call. Text from users is always shown with textContent, never as HTML.
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import {
  getAuth, connectAuthEmulator, GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut,
  setPersistence, browserSessionPersistence, sendPasswordResetEmail,
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";
import { firebaseConfig } from "./config.js";

const LOCAL = ["localhost", "127.0.0.1"].includes(location.hostname);
const FUNCTIONS = LOCAL
  ? "http://127.0.0.1:5001/demo-upp/us-central1"
  : `https://us-central1-${firebaseConfig.projectId}.cloudfunctions.net`;
export const REPORTS = `${FUNCTIONS}/adminReports`;
export const USERS = `${FUNCTIONS}/adminUsers`;
export const CONSOLE = `${FUNCTIONS}/adminConsole`;
export const WAITLIST = "/api/admin-waitlist";
export const NOTIFY = "/api/admin-notify";

const auth = getAuth(initializeApp(LOCAL ? { ...firebaseConfig, apiKey: "local", projectId: "demo-upp" } : firebaseConfig));
if (LOCAL) connectAuthEmulator(auth, "http://127.0.0.1:9099");

const ERRORS = {
  "sign-in": "Please sign in again.",
  "not-allowed": "This account may not open this page.",
  "owners-only": "Only an owner of Upp can do this.",
  unreachable: "The server did not answer. Check your connection, or this tool may not be switched on yet.",
};

export const $ = (id) => document.getElementById(id);
export function say(text) { $("message").textContent = text; }
export const when = (ms) => (ms ? new Date(ms).toLocaleString() : "–");
// The same email the app sends for "Forgot password".
export const sendPasswordReset = (email) => sendPasswordResetEmail(auth, email);

export function download(name, type, content) {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([content], { type }));
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 10000);
}

export async function call(url, body) {
  const token = await auth.currentUser.getIdToken();
  const response = await fetch(url, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  }).catch(() => { throw Object.assign(new Error("unreachable"), { code: "unreachable" }); });
  const answer = await response.json().catch(() => ({}));
  if (!response.ok) throw Object.assign(new Error(answer.error || "server"), { code: answer.error });
  return answer;
}

export function fail(error, texts = {}) {
  say(texts[error.code] || ERRORS[error.code] || "Something went wrong. Please try again.");
  if (error.code === "sign-in" || error.code === "not-allowed") {
    $("panel").hidden = true;
    $("sign-in").hidden = false;
  }
}

// onSignedIn runs after every sign-in; onSignedOut clears what the page has shown.
export function start(onSignedIn, onSignedOut = () => {}) {
  const enter = (user) => {
    $("sign-in").hidden = true;
    $("panel").hidden = false;
    onSignedIn(user);
  };
  $("sign-in").addEventListener("click", async () => {
    try {
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: "select_account" });
      const before = auth.currentUser?.uid;
      await setPersistence(auth, browserSessionPersistence);
      const { user } = await signInWithPopup(auth, provider);
      // onAuthStateChanged stays silent when the same account signs in again.
      if (user.uid === before) enter(user);
    } catch { say("Sign-in did not work. Please try again."); }
  });
  $("sign-out").addEventListener("click", () => signOut(auth));
  onAuthStateChanged(auth, (user) => {
    $("sign-out").hidden = !user;
    if (user) return enter(user);
    $("panel").hidden = true;
    $("sign-in").hidden = false;
    onSignedOut();
    say("Only for the Upp team.");
  });
}
