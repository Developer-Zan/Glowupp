// User accounts: find, suspend, restore and delete. The server is functions/adminUsers.js.
// The list and "More about this account" come from the Firebase function adminConsole.
// Emails are sent by netlify/functions/admin-notify.js.
import { $, CONSOLE, NOTIFY, USERS, call, download, fail, say, sendPasswordReset, start, when } from "./session.js";

const ERRORS = {
  "not-found": "No account found. Check the spelling, or try the username.",
  protected: "This account belongs to a moderator, so it can’t be changed here.",
  confirm: "The text you typed does not match the account.",
  busy: "This account is already being deleted. Look it up again in a few minutes.",
  "delete-failed": "The deletion stopped before it finished. Try again: it continues where it stopped.",
};
const DELETION = { in_progress: "being deleted", failed: "deletion failed, try again", succeeded: "deleted" };
const SUBMIT = { suspend: "Suspend account", restore: "Restore account", delete: "Delete for good" };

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
  more(node, user, part, set);
  return node;
}

const PROVIDERS = { password: "email and password", "google.com": "Google" };

// Everything under "More about this account". It is loaded when the moderator opens it.
function more(node, user, part, set) {
  const box = part("more");
  const tell = (text) => { part("more-message").textContent = text; };
  box.hidden = !consoleReady || !user.exists || user.deletion === "in_progress";
  part("sign-out").hidden = user.moderator;
  part("open-letter").hidden = !user.email;
  part("posts").href = `/admin/posts#${encodeURIComponent(user.uid)}`;
  set("export-expected", user.email || user.uid);

  box.addEventListener("toggle", async () => {
    if (!box.open || !part("more-panel").hidden) return;
    tell("Loading…");
    try {
      const { owner, account } = await call(CONSOLE, { action: "account", uid: user.uid });
      set("verified", account.verified ? "confirmed" : "not confirmed");
      set("providers", account.providers.map((name) => PROVIDERS[name] || name).join(", ") || "–");
      set("visibility", account.visibility.toLowerCase().replaceAll("_", " ") || "–");
      set("followers", account.followers);
      part("posts").textContent = account.posts;
      part("reset").hidden = !user.email || !account.providers.includes("password");
      part("open-export").hidden = !owner;
      part("more-panel").hidden = false;
      tell("");
    } catch (error) { tell(""); fail(error, ERRORS); }
  });

  // Runs one step with the buttons locked. The answer appears here, next to the button.
  const step = async (working, work) => {
    const items = box.querySelectorAll("button, input, textarea");
    items.forEach((item) => { item.disabled = true; });
    tell(working);
    try { tell(await work()); } catch (error) {
      tell(ERRORS[error.code] || "");
      if (!ERRORS[error.code]) fail(error, { "email-failed": "The email could not be sent." });
      $("message").scrollIntoView({ block: "nearest" });
    }
    items.forEach((item) => { item.disabled = false; });
  };
  const letter = part("letter"), copy = part("export");
  part("open-letter").addEventListener("click", () => { copy.hidden = true; letter.hidden = false; });
  part("open-export").addEventListener("click", () => { letter.hidden = true; copy.hidden = false; });
  for (const button of box.querySelectorAll("[data-close]")) button.addEventListener("click", () => { button.form.hidden = true; });
  letter.addEventListener("submit", (event) => {
    event.preventDefault();
    const { subject, text } = letter.elements;
    step("Sending…", async () => {
      await call(NOTIFY, { kind: "message", uid: user.uid, subject: subject.value, note: text.value });
      letter.reset();
      letter.hidden = true;
      return `Email sent to ${user.email}.`;
    });
  });
  copy.addEventListener("submit", (event) => {
    event.preventDefault();
    const typed = copy.elements.confirm.value;
    step("Collecting the data. This can take a minute…", async () => {
      const data = await call(CONSOLE, { action: "export", uid: user.uid, confirm: typed });
      download(`upp-data-${user.uid}.json`, "application/json", JSON.stringify(data, null, 2));
      copy.reset();
      copy.hidden = true;
      return "The file is in your downloads.";
    });
  });
  part("reset").addEventListener("click", () => {
    if (!confirm(`Send ${user.email} an email with a link to choose a new password?`)) return;
    step("Sending…", async () => { await sendPasswordReset(user.email); return "Password reset email sent."; });
  });
  part("sign-out").addEventListener("click", () => {
    if (!confirm("Sign this person out on all devices? They can sign in again. It can take up to an hour.")) return;
    step("Signing out…", async () => { await call(CONSOLE, { action: "sign-out", uid: user.uid }); return "Signed out everywhere."; });
  });
}

let consoleReady = false, shown = 0, firstList = Promise.resolve();

async function browse(next = false) {
  $("more").disabled = true;
  try {
    const { items, total, incomplete } = await call(CONSOLE, { action: "accounts", filter: $("filter").value, offset: next ? shown : 0 });
    if (!next) { $("accounts").replaceChildren(); shown = 0; }
    shown += items.length;
    $("accounts").append(...items.map((item) => {
      const row = document.createElement("li"), button = document.createElement("button"), about = document.createElement("span");
      button.type = "button";
      button.textContent = item.email || item.username || item.uid;
      button.addEventListener("click", () => find(item.uid));
      about.textContent = [item.email && item.username, item.disabled && "suspended", item.moderator && "team", item.createdAt && new Date(item.createdAt).toLocaleDateString()].filter(Boolean).join(" · ");
      row.append(button, about);
      return row;
    }));
    $("total").textContent = `Accounts (${total}${incomplete ? "+" : ""})`;
    $("more").hidden = shown >= total;
    $("browse").hidden = false;
    consoleReady = true;
  } catch (error) {
    // Without adminConsole the search still works, so an answer that does not come is no error here.
    if (consoleReady || ["sign-in", "not-allowed"].includes(error.code)) fail(error);
  }
  $("more").disabled = false;
}
$("filter").addEventListener("change", () => browse());
$("more").addEventListener("click", () => browse(true));

async function find(query) {
  const button = $("search").querySelector("button");
  button.disabled = true;
  $("result").replaceChildren();
  say("Searching…");
  $("message").scrollIntoView({ block: "center" });
  try {
    const { user } = await call(USERS, { action: "find", query });
    await firstList; // it decides whether "More about this account" is shown
    $("result").replaceChildren(card(user));
    say("");
  } catch (error) { fail(error, ERRORS); }
  button.disabled = false;
}
$("search").addEventListener("submit", (event) => {
  event.preventDefault();
  find($("query").value.trim());
});

start(async () => {
  say("");
  $("query").focus();
  firstList = browse();
  await firstList;
  // Other pages link here with the user ID after the #.
  const uid = decodeURIComponent(location.hash.slice(1));
  if (uid) find(uid);
}, () => {
  $("result").replaceChildren();
  $("accounts").replaceChildren();
  $("browse").hidden = true;
  $("search").reset();
});
