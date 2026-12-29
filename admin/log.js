// Activity log. The server is the Firebase function adminConsole.
import { $, CONSOLE, call, fail, say, start, when } from "./session.js";

const ACTIONS = {
  suspend: "suspended an account", restore: "restored an account", delete: "deleted an account",
  "sign-out": "signed an account out everywhere", export: "downloaded a person’s data",
  "switch-on": "turned on", "switch-off": "turned off", "team-add": "added to the team", "team-remove": "removed from the team",
  "post-account": "chose the Upp account for posts", "post-create": "wrote a post", "post-delete": "deleted a written post",
};
const DETAILS = { community: "Community", meal_scan: "AI meal scan", friend_streaks: "Friend streaks", friend_challenges: "Challenges with a friend" };
// These write a second entry when they end. Without it they were interrupted.
const TWO_STEPS = ["delete", "export", "switch-on", "switch-off", "team-add", "team-remove", "post-account", "post-create", "post-delete"];
let last = 0, ended = [];

// The start of an action is left out when its end is shown too.
function withoutStarts(items) {
  const key = ({ moderator, action, uid, detail }) => [moderator, action, uid, detail].join("|");
  ended.push(...items.filter(({ result }) => result !== "started").map((entry) => ({ key: key(entry), at: entry.at })));
  return items.filter((entry) => {
    if (entry.result !== "started") return true;
    const index = ended.findLastIndex((end) => end.key === key(entry) && end.at >= entry.at);
    if (index >= 0) ended.splice(index, 1);
    return index < 0;
  });
}

function row(entry) {
  const node = document.createElement("li"), what = document.createElement("div"), date = document.createElement("span");
  const who = document.createElement("strong");
  who.textContent = entry.moderator;
  what.append(who, ` ${ACTIONS[entry.action] || entry.action}${entry.detail ? `: ${DETAILS[entry.detail] || entry.detail}` : ""}`);
  if (entry.uid) {
    const link = document.createElement("a");
    link.href = `/admin/users#${encodeURIComponent(entry.uid)}`;
    link.textContent = entry.uid;
    what.append(": ", link);
  }
  if (entry.result === "failed") what.append(" – failed");
  if (entry.result === "started" && TWO_STEPS.includes(entry.action)) what.append(" – not finished");
  date.textContent = when(entry.at);
  node.append(what, date);
  return node;
}

async function load(next = false) {
  $("more").disabled = true;
  say("Loading…");
  try {
    const { items, more } = await call(CONSOLE, { action: "log", before: next ? last : undefined });
    if (!next) { $("entries").replaceChildren(); ended = []; }
    $("entries").append(...withoutStarts(items).map(row));
    last = items.at(-1)?.at || 0;
    $("more").hidden = !more;
    say($("entries").children.length ? "" : "Nothing yet.");
  } catch (error) { fail(error); }
  $("more").disabled = false;
}

$("more").addEventListener("click", () => load(true));
start(() => load(), () => $("entries").replaceChildren());
