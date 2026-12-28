// User accounts: find, suspend, restore and delete. The server is functions/adminUsers.js.
import { $, USERS, call, fail, say, start } from "./session.js";

const ERRORS = {
  "not-found": "No account found. Check the spelling, or try the username.",
  protected: "This account belongs to a moderator, so it can’t be changed here.",
  confirm: "The text you typed does not match the account.",
  busy: "This account is already being deleted. Look it up again in a few minutes.",
  "delete-failed": "The deletion stopped before it finished. Try again: it continues where it stopped.",
};
const DELETION = { in_progress: "being deleted", failed: "deletion failed, try again", succeeded: "deleted" };
const when = (ms) => (ms ? new Date(ms).toLocaleString() : "–");

function status(user) {
  if (DELETION[user.deletion]) return ["removed", DELETION[user.deletion]];
  return user.disabled ? ["hidden", "suspended"] : ["visible", "active"];
}

function card(user) {
  const node = $("user-template").content.firstElementChild.cloneNode(true);
  const part = (name) => node.querySelector(`[data-part="${name}"]`);
  const set = (field, text) => { node.querySelector(`[data-field="${field}"]`).textContent = text; };
  const [tone, label] = status(user);
  node.dataset.status = tone;
  set("status", label);
  set("title", user.email || user.username || "Account without an email address");
  set("username", user.username || "–");
  set("created", when(user.createdAt));
  set("lastSignIn", when(user.lastSignInAt));
  set("uid", user.uid);

  const gone = user.deletion === "succeeded";
  const locked = user.moderator || gone || user.deletion === "in_progress";
  part("moderator").hidden = !user.moderator;
  part("actions").hidden = locked;
  part("suspend").hidden = user.disabled || !user.exists;
  part("restore").hidden = !user.disabled;

  const act = async (body, working, done) => {
    node.querySelectorAll("button, input").forEach((item) => { item.disabled = true; });
    say(working);
    $("message").scrollIntoView({ block: "center" });
    try {
      const answer = await call(USERS, { ...body, uid: user.uid });
      node.replaceWith(card(answer.user));
      say(done);
    } catch (error) {
      node.querySelectorAll("button, input").forEach((item) => { item.disabled = false; });
      sync();
      fail(error, {
        ...ERRORS,
        ...(body.action === "delete" && { unreachable: "The connection was lost. The deletion may still be running: look the account up again in a few minutes." }),
      });
    }
  };
  part("suspend").addEventListener("click", () => {
    if (confirm("Suspend this account? The person can’t sign in until you restore it. Their data and posts stay.")) {
      act({ action: "suspend" }, "Suspending…", "Account suspended.");
    }
  });
  part("restore").addEventListener("click", () => act({ action: "restore" }, "Restoring…", "Account restored."));

  // Deleting can't be undone, so the moderator types the address of the account first.
  const form = part("delete-form");
  const typed = form.elements.confirm;
  const expected = user.email || user.uid;
  const sync = () => { part("delete").disabled = typed.value.trim().toLowerCase() !== expected.toLowerCase(); };
  set("expected", expected);
  part("open-delete").addEventListener("click", () => { form.hidden = false; typed.focus(); });
  part("cancel").addEventListener("click", () => { form.hidden = true; typed.value = ""; sync(); });
  typed.addEventListener("input", sync);
  sync();
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    act({ action: "delete", confirm: typed.value.trim() }, "Deleting. This can take a few minutes, so keep this page open…", "Account and data deleted.");
  });
  return node;
}

$("search").addEventListener("submit", async (event) => {
  event.preventDefault();
  const button = $("search").querySelector("button");
  button.disabled = true;
  $("result").replaceChildren();
  say("Searching…");
  try {
    const { user } = await call(USERS, { action: "find", query: $("query").value.trim() });
    $("result").replaceChildren(card(user));
    say("");
  } catch (error) { fail(error, ERRORS); }
  button.disabled = false;
});

start(() => { say(""); $("query").focus(); }, () => { $("result").replaceChildren(); $("search").reset(); });
