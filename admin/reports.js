// Working parts of the private page for reported posts. No secrets are in this file: the server checks
// the Google account on every call (functions/adminReports.js). Post text is written by users, so it is
// always shown with textContent, never as HTML.
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import {
  getAuth, connectAuthEmulator, GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut,
  setPersistence, browserSessionPersistence,
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";
import { firebaseConfig } from "./config.js";

const LOCAL = ["localhost", "127.0.0.1"].includes(location.hostname);
const API = LOCAL
  ? "http://127.0.0.1:5001/demo-upp/us-central1/adminReports"
  : `https://us-central1-${firebaseConfig.projectId}.cloudfunctions.net/adminReports`;

const auth = getAuth(initializeApp(LOCAL ? { ...firebaseConfig, apiKey: "local", projectId: "demo-upp" } : firebaseConfig));
if (LOCAL) connectAuthEmulator(auth, "http://127.0.0.1:9099");

const $ = (id) => document.getElementById(id);
const REASONS = {
  spam: "Spam or misleading", harassment: "Harassment", inappropriate: "Inappropriate content",
  misinformation: "Misinformation", other: "Other",
};
const STATUS = {
  visible: "visible to everyone", hidden: "hidden until you decide", removed: "removed (Keep brings it back)",
};
const ERRORS = {
  "sign-in": "Please sign in again.", "not-allowed": "This account may not open this page.",
  "post-gone": "This post no longer exists.",
};
let postId = new URLSearchParams(location.search).get("post");

function say(text) { $("message").textContent = text; }

async function call(action, id) {
  const token = await auth.currentUser.getIdToken();
  const response = await fetch(API, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ action, postId: id }),
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw Object.assign(new Error(body.error || "server"), { code: body.error });
  return body;
}

function card(item) {
  const node = $("report-template").content.firstElementChild.cloneNode(true);
  node.dataset.status = item.status; // admin.css colours the status label by this
  const set = (field, text) => { node.querySelector(`[data-field="${field}"]`).textContent = text; };
  set("title", item.post.title || "(no title)");
  set("description", item.post.description);
  set("author", item.post.authorName);
  set("reasons", Object.entries(item.reasons).map(([key, n]) => `${REASONS[key] || key} × ${n}`).join(", ") || "none");
  set("when", item.lastReportedAt ? new Date(item.lastReportedAt).toLocaleString() : "–");
  set("status", STATUS[item.status]);
  set("details", Object.entries(item.post.details).map(([key, value]) => `${key}: ${value}`).join("\n"));
  for (const button of node.querySelectorAll("[data-action]")) {
    button.addEventListener("click", () => decide(node, item.postId, button.dataset.action));
  }
  return node;
}

async function decide(node, id, action) {
  const question = action === "remove"
    ? "Remove this post? Nobody will see it any more. You can bring it back later."
    : "Keep this post? Everyone who may see it will see it.";
  if (!confirm(question)) return;
  node.querySelectorAll("button").forEach((button) => { button.disabled = true; });
  try {
    const { item } = await call(action, id);
    node.replaceWith(card(item));
    say(action === "remove" ? "Post removed." : "Post kept.");
  } catch (error) {
    fail(error);
    node.querySelectorAll("button").forEach((button) => { button.disabled = false; });
  }
}

function fail(error) {
  say(ERRORS[error.code] || "Something went wrong. Please try again.");
  if (error.code === "sign-in" || error.code === "not-allowed") $("sign-in").hidden = false;
}

async function load() {
  $("reports").replaceChildren();
  $("sign-in").hidden = true;
  $("show-all").hidden = !postId;
  say("Loading…");
  try {
    const items = postId ? [(await call("get", postId)).item] : (await call("list")).items;
    $("reports").replaceChildren(...items.map(card));
    say(postId ? "" : items.length ? `${items.length} open` : "No open reports.");
  } catch (error) { fail(error); }
}

$("sign-in").addEventListener("click", async () => {
  try {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });
    await setPersistence(auth, browserSessionPersistence);
    await signInWithPopup(auth, provider); // onAuthStateChanged below loads the reports
  } catch { say("Sign-in did not work. Please try again."); }
});
$("sign-out").addEventListener("click", () => signOut(auth));
$("show-all").addEventListener("click", () => {
  postId = null;
  history.replaceState(null, "", location.pathname);
  load();
});

onAuthStateChanged(auth, (user) => {
  $("sign-out").hidden = !user;
  if (user) {
    load();
  } else {
    $("reports").replaceChildren();
    $("show-all").hidden = true;
    $("sign-in").hidden = false;
    say("Only for the Upp team.");
  }
});
