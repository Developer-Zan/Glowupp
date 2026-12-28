// User accounts: find, suspend, restore and delete. The server is functions/adminUsers.js.
// The email about it is sent by netlify/functions/admin-notify.js.
import { $, NOTIFY, USERS, call, fail, say, start } from "./session.js";

const ERRORS = {
  "not-found": "No account found. Check the spelling, or try the username.",
  protected: "This account belongs to a moderator, so it can’t be changed here.",
  confirm: "The text you typed does not match the account.",
  busy: "This account is already being deleted. Look it up again in a few minutes.",
  "delete-failed": "The deletion stopped before it finished. Try again: it continues where it stopped.",
};
const DELETION = { in_progress: "being deleted", failed: "deletion failed, try again", succeeded: "deleted" };
const SUBMIT = { suspend: "Suspend account", restore: "Restore account", delete: "Delete for good" };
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
  part("open-suspend").hidden = user.disabled || !user.exists;
  part("open-restore").hidden = !user.disabled;

  const lock = (locked) => node.querySelectorAll("button, input, select, textarea").forEach((item) => { item.disabled = locked; });
  // email: { reason, note } to tell the person, or null.
  const act = async (body, email, working, done) => {
    lock(true);
    say(working);
    $("message").scrollIntoView({ block: "center" });
    let changed;
    try {
      changed = (await call(USERS, { ...body, uid: user.uid })).user;
    } catch (error) {
      lock(false);
      sync();
      return fail(error, {
        ...ERRORS,
        ...(body.action === "delete" && { unreachable: "The connection was lost. The deletion may still be running: look the account up again in a few minutes. No email was sent." }),
      });
    }
    node.replaceWith(card(changed));
    if (!email) return say(done);
    say(`${done} Sending the email…`);
    try {
      await call(NOTIFY, { kind: body.action, uid: user.uid, email: user.email, ...email });
      say(`${done} Email sent to ${user.email}.`);
    } catch { say(`${done} The email could not be sent. Please write to ${user.email} yourself.`); }
  };

  // One form for all three decisions. Deleting can't be undone, so there the moderator also types the address.
  const form = part("form");
  const { email, reason, note, confirm: typed } = form.elements;
  const expected = user.email || user.uid;
  let kind = "suspend";
  set("expected", expected);
  part("email-choice").hidden = !user.email;
  email.checked = Boolean(user.email);
  function sync() {
    const deleting = kind === "delete", restoring = kind === "restore";
    for (const name of ["suspend", "restore", "delete"]) part(`about-${name}`).hidden = name !== kind;
    part("reason-field").hidden = restoring;
    part("email-label").textContent = restoring ? "Email the person that the account is active again" : "Email the person and tell them why";
    part("confirm-field").hidden = !deleting;
    part("email-fields").hidden = !email.checked;
    part("note-label").textContent = restoring ? "Message (optional)" : reason.value === "other" ? "Reason, in your own words" : "Details (optional)";
    for (const option of reason.options) option.hidden = option.disabled = !option.value || (option.dataset.only || kind) !== kind;
    const explained = !email.checked || restoring || (reason.value && (reason.value !== "other" || note.value.trim()));
    const confirmed = !deleting || typed.value.trim().toLowerCase() === expected.toLowerCase();
    part("submit").disabled = !explained || !confirmed;
    part("submit").textContent = SUBMIT[kind];
    part("submit").classList.toggle("remove", !restoring);
  }
  const open = (next) => {
    kind = next;
    reason.value = "";
    note.value = typed.value = "";
    form.hidden = false;
    sync();
    form.scrollIntoView({ block: "nearest" });
  };
  part("open-suspend").addEventListener("click", () => open("suspend"));
  part("open-restore").addEventListener("click", () => open("restore"));
  part("open-delete").addEventListener("click", () => open("delete"));
  part("cancel").addEventListener("click", () => { form.hidden = true; });
  form.addEventListener("input", sync);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const message = email.checked ? { reason: reason.value, note: note.value.trim() } : null;
    if (kind === "suspend") return act({ action: "suspend" }, message, "Suspending…", "Account suspended.");
    if (kind === "restore") return act({ action: "restore" }, message, "Restoring…", "Account restored.");
    act({ action: "delete", confirm: typed.value.trim() }, message, "Deleting. This can take a few minutes, so keep this page open…", "Account and data deleted.");
  });
  sync();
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
