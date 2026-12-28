// Reported posts: keep or remove. The server is functions/adminReports.js.
import { $, REPORTS, call, fail, say, start } from "./session.js";

const REASONS = {
  spam: "Spam or misleading", harassment: "Harassment", inappropriate: "Inappropriate content",
  misinformation: "Misinformation", other: "Other",
};
const STATUS = {
  visible: "visible to everyone", hidden: "hidden until you decide", removed: "removed (Keep brings it back)",
};
const ERRORS = { "post-gone": "This post no longer exists." };
let postId = new URLSearchParams(location.search).get("post");

function card(item) {
  const node = $("report-template").content.firstElementChild.cloneNode(true);
  const set = (field, text) => { node.querySelector(`[data-field="${field}"]`).textContent = text; };
  node.dataset.status = item.status; // admin.css colours the status label by this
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
    const { item } = await call(REPORTS, { action, postId: id });
    node.replaceWith(card(item));
    say(action === "remove" ? "Post removed." : "Post kept.");
  } catch (error) {
    fail(error, ERRORS);
    node.querySelectorAll("button").forEach((button) => { button.disabled = false; });
  }
}

async function load() {
  $("reports").replaceChildren();
  $("show-all").hidden = !postId;
  say("Loading…");
  try {
    const items = postId
      ? [(await call(REPORTS, { action: "get", postId })).item]
      : (await call(REPORTS, { action: "list" })).items;
    $("reports").replaceChildren(...items.map(card));
    say(postId ? "" : items.length ? `${items.length} open` : "No open reports.");
  } catch (error) { fail(error, ERRORS); }
}

$("show-all").addEventListener("click", () => {
  postId = null;
  history.replaceState(null, "", location.pathname);
  load();
});

start(load, () => $("reports").replaceChildren());
