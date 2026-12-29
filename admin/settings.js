// App switches and the team. The server is the Firebase function adminConsole; it lets only owners change anything.
import { $, CONSOLE, call, fail, say, start } from "./session.js";

const SWITCHES = {
  community: ["Community", "Off: nobody can post, like, comment or follow, and the app hides Community. An app that is open can take about an hour to notice."],
  meal_scan: ["AI meal scan", "Off: meals and nutrition labels can’t be scanned with AI, and the app hides the button."],
  friend_streaks: ["Friend streaks", "Off: friends can’t start or continue a streak together."],
  friend_challenges: ["Challenges with a friend", "Off: friends can’t invite each other to challenges."],
};
const ERRORS = {
  "owner-protected": "This is an owner. Owners can be changed in Firebase only.",
  "bad-address": "This does not look like an email address.",
  "not-found": "There is no account with this email address in the app.",
  "account-not-ours": "This account is not on the team and does not end with @glowupp.org, or its address is not confirmed.",
  "account-not-ready": "This account needs a name and a public profile in the app first.",
  "team-full": "The team can have 20 accounts at most.",
};

function switchRow(name, state, owner) {
  const node = $("switch-template").content.firstElementChild.cloneNode(true);
  const set = (field, text) => { node.querySelector(`[data-field="${field}"]`).textContent = text; };
  const [title, about] = SWITCHES[name];
  const button = node.querySelector("button");
  // "app" is missing for features that have only the server half.
  const partly = "app" in state && state.app !== state.server;
  const on = state.server;
  set("name", title);
  set("about", about);
  set("state", partly ? "partly on" : on ? "on" : "off");
  set("problem", partly ? `The server says ${on ? "on" : "off"}, the app’s own setting says ${state.app === null ? "nothing" : state.app ? "on" : "off"}. Set it again.` : "");
  node.dataset.status = partly ? "hidden" : on ? "on" : "removed";
  button.textContent = on ? "Turn off" : "Turn on";
  button.classList.toggle("remove", on);
  button.hidden = !owner;
  button.addEventListener("click", async () => {
    if (!confirm(on ? `Turn off ${title} for everyone who uses Upp?` : `Turn on ${title} for everyone?`)) return;
    button.disabled = true;
    say("Saving…");
    try {
      const answer = await call(CONSOLE, { action: "switch", name, on: !on });
      showSwitches(answer.switches, owner);
      say(answer.appFailed
        ? `${title} is ${on ? "off" : "on"} on the server, but the app’s own setting could not be changed. Change it in Firebase → Remote Config.`
        : `${title} is ${on ? "off" : "on"}.`);
    } catch (error) { fail(error); button.disabled = false; }
  });
  return node;
}
const showSwitches = (switches, owner) => $("switches").replaceChildren(...Object.keys(SWITCHES).map((name) => switchRow(name, switches[name], owner)));

function showTeam({ emails, owners }, owner) {
  $("team").replaceChildren(...emails.map((email) => {
    const row = document.createElement("li"), name = document.createElement("strong"), role = document.createElement("span");
    name.textContent = email;
    role.textContent = owners.includes(email) ? "Owner" : "Moderator";
    row.append(name, role);
    if (owner && !owners.includes(email)) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = "Remove";
      button.addEventListener("click", () => confirm(`Remove ${email} from the team? They lose access at once.`) && change("team-remove", email, button));
      row.append(button);
    }
    return row;
  }));
}

async function change(action, email, button) {
  button.disabled = true;
  try {
    showTeam((await call(CONSOLE, { action, email })).team, true);
    $("add").reset();
    say(action === "team-add" ? `${email} can now open the admin pages.` : `${email} was removed.`);
  } catch (error) { fail(error, ERRORS); }
  button.disabled = false;
}

$("add").addEventListener("submit", (event) => {
  event.preventDefault();
  const email = $("address").value.trim();
  if (confirm(`Give ${email} access to reported posts, accounts and the waitlist?`)) change("team-add", email, $("add").querySelector("button"));
});

const showPostAccount = (account) => { $("post-account").textContent = account ? `${account.name} (${account.email})` : "Not chosen yet"; };
$("choose").addEventListener("submit", async (event) => {
  event.preventDefault();
  const button = $("choose").querySelector("button");
  button.disabled = true;
  try {
    const { postAccount } = await call(CONSOLE, { action: "post-account", email: $("account").value.trim() });
    showPostAccount(postAccount);
    $("choose").reset();
    say(`New posts now come from ${postAccount.name}.`);
  } catch (error) { fail(error, ERRORS); }
  button.disabled = false;
});

start(async () => {
  say("Loading…");
  try {
    const { owner, switches, team, postAccount } = await call(CONSOLE, { action: "settings" });
    for (const item of document.querySelectorAll("[data-owner]")) item.hidden = item.dataset.owner !== String(owner);
    showSwitches(switches, owner);
    showTeam(team, owner);
    showPostAccount(postAccount);
    say("");
  } catch (error) { fail(error); }
}, () => { $("switches").replaceChildren(); $("team").replaceChildren(); });
