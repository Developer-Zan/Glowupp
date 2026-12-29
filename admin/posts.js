// All Community posts, and writing new ones. The list comes from the Firebase function adminConsole; keep and remove use adminReports, as for reported posts.
import { $, CONSOLE, REPORTS, call, fail, say, start, when } from "./session.js";

const STATUS = { visible: "visible", hidden: "hidden until you decide", removed: "removed" };
const QUESTIONS = {
  remove: "Remove this post? Nobody will see it any more. You can bring it back later.",
  keep: "Make this post visible again?",
  delete: "Delete this post with its likes and comments? This can’t be undone.",
};
const VISIBILITY = { public_feed: "everyone", friends_only: "friends only", private: "only the author" };
// The author's user ID comes after the #, so it is not sent to the website's server.
let author = decodeURIComponent(location.hash.slice(1));
let last = 0, owner = false;

function card(post) {
  const node = $("post-template").content.firstElementChild.cloneNode(true);
  const set = (field, text) => { node.querySelector(`[data-field="${field}"]`).textContent = text; };
  const link = node.querySelector('[data-part="author"]');
  const paint = (status) => {
    node.dataset.status = status;
    set("status", STATUS[status] || status);
    node.querySelector('[data-action="remove"]').hidden = post.written || status === "removed";
    node.querySelector('[data-action="delete"]').hidden = !post.written || !owner;
    node.querySelector('[data-action="keep"]').hidden = status === "visible";
  };
  set("title", post.title || "(no title)");
  set("description", post.description);
  link.textContent = post.authorName || post.authorId;
  link.href = `/admin/users#${encodeURIComponent(post.authorId)}`;
  set("created", when(post.createdAt));
  set("visibility", VISIBILITY[post.visibility] || post.visibility || "–");
  set("activity", `${post.likes} likes, ${post.comments} comments, ${post.reports} reports`);
  const details = Object.entries(post.details).map(([key, value]) => `${key}: ${value}`).join("\n");
  set("details", details);
  node.querySelector("details").hidden = !details;
  paint(post.status);
  for (const button of node.querySelectorAll("[data-action]")) {
    button.addEventListener("click", async () => {
      const { action } = button.dataset;
      if (!confirm(QUESTIONS[action])) return;
      const buttons = node.querySelectorAll("button");
      buttons.forEach((item) => { item.disabled = true; });
      try {
        if (action === "delete") {
          await call(CONSOLE, { action: "post-delete", postId: post.postId });
          node.remove();
          return say("Post deleted.");
        }
        paint((await call(REPORTS, { action, postId: post.postId })).item.status);
        say(action === "remove" ? "Post removed." : "Post is visible again.");
      } catch (error) { fail(error, { "post-gone": "This post no longer exists." }); }
      buttons.forEach((item) => { item.disabled = false; });
    });
  }
  return node;
}

async function load(next = false) {
  if (!next) $("posts").replaceChildren();
  $("everyone").hidden = !author;
  $("filter").disabled = Boolean(author);
  $("more").disabled = true;
  say("Loading…");
  try {
    const answer = await call(CONSOLE, { action: "posts", filter: $("filter").value, author: author || undefined, before: next ? last : undefined });
    const { items, more } = answer;
    owner = answer.owner;
    $("posts").append(...items.map(card));
    last = items.at(-1)?.createdAt || 0;
    $("more").hidden = !more;
    say($("posts").children.length ? (author ? "Posts of one person" : "") : "No posts here.");
  } catch (error) { fail(error); }
  $("more").disabled = false;
}

$("filter").addEventListener("change", () => load());
$("more").addEventListener("click", () => load(true));
$("everyone").addEventListener("click", () => {
  author = "";
  history.replaceState(null, "", location.pathname);
  load();
});

// ---- Writing a post. Only owners can; the server checks it and the length of the text again.
const LIMITS = { text: { title: 50, text: 110 }, number: { title: 24, text: 90 } };
const form = $("new"), fields = form.elements;
let postId = "";

function preview() {
  const style = fields.style.value, limits = LIMITS[style];
  const set = (name, text) => { form.querySelector(`[data-preview="${name}"]`).textContent = text; };
  form.querySelector(".app-post").dataset.style = style;
  form.querySelector("[data-number]").hidden = style !== "number";
  fields.number.required = style === "number";
  for (const name of ["title", "text"]) {
    fields[name].maxLength = limits[name];
    form.querySelector(`[data-count="${name}"]`).textContent = `${fields[name].value.length} of ${limits[name]}`;
    // maxLength does not stop text that was typed before the look was changed.
    fields[name].setCustomValidity(fields[name].value.length > limits[name] ? `Use at most ${limits[name]} characters.` : "");
  }
  set("title", fields.title.value || "Title");
  set("text", fields.text.value);
  set("number", style === "number" ? fields.number.value || "7" : "");
}
function closeForm() {
  form.reset();
  form.hidden = true;
  $("write").hidden = false;
}

async function showWriting() {
  const { owner: mayWrite, postAccount } = await call(CONSOLE, { action: "settings" });
  $("write").hidden = !mayWrite || !postAccount || !form.hidden;
  $("no-account").hidden = !mayWrite || Boolean(postAccount);
  form.querySelector('[data-preview="author"]').textContent = postAccount?.name || "";
}

form.addEventListener("input", preview);
$("open-new").addEventListener("click", () => {
  postId = crypto.randomUUID(); // the same post sent twice stays one post
  $("write").hidden = true;
  form.hidden = false;
  preview();
  fields.title.focus();
});
$("close-new").addEventListener("click", closeForm);
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!confirm("Publish this post to everyone who uses Community?")) return;
  const buttons = form.querySelectorAll("button");
  buttons.forEach((button) => { button.disabled = true; });
  say("Publishing…");
  try {
    const style = fields.style.value;
    await call(CONSOLE, {
      action: "post-create", id: postId, style, title: fields.title.value, text: fields.text.value,
      number: style === "number" ? fields.number.value : "",
    });
    closeForm();
    author = "";
    history.replaceState(null, "", location.pathname);
    $("filter").value = "all";
    await load();
    say("Published. It appears when people open or refresh Community.");
  } catch (error) {
    fail(error, {
      "community-off": "Community is turned off, so nothing was published.",
      "no-post-account": "First choose the Upp account in App and team.",
      "account-not-ready": "The Upp account needs a public profile in the app first.",
      "account-not-ours": "The Upp account must be on the team or end with @glowupp.org.",
      "bad-request": "Check the text. A big number can’t be 0.",
    });
  }
  buttons.forEach((button) => { button.disabled = false; });
  $("message").scrollIntoView({ block: "center" });
});

start(async () => {
  await load();
  try { await showWriting(); } catch { /* load() has already said what is wrong */ }
}, () => {
  $("posts").replaceChildren();
  closeForm();
  $("write").hidden = $("no-account").hidden = true;
});
