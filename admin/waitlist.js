// Waitlist: see everyone, download the list, find an address and remove it. The server is netlify/functions/admin-waitlist.js.
import { $, WAITLIST, call, download, fail, say, start } from "./session.js";

let found = "", entries = [];
const joined = (entry) => (entry.submittedAt ? new Date(entry.submittedAt).toLocaleString() : "");
function clear() { found = ""; $("entry").hidden = true; }

function show(entry) {
  found = entry.email;
  $("entry-email").textContent = entry.email;
  $("entry-when").textContent = joined(entry) && `Joined ${joined(entry)}`;
  $("entry").hidden = false;
  $("entry").scrollIntoView({ block: "nearest" });
}

async function load() {
  ({ entries } = await call(WAITLIST, { action: "list" }));
  $("count").textContent = `Everyone (${entries.length})`;
  $("download").hidden = !entries.length;
  $("entries").replaceChildren(...entries.map((entry) => {
    const row = document.createElement("li"), button = document.createElement("button"), date = document.createElement("span");
    button.type = "button";
    button.textContent = entry.email;
    button.addEventListener("click", () => show(entry));
    date.textContent = joined(entry);
    row.append(button, date);
    return row;
  }));
}

$("search").addEventListener("submit", async (event) => {
  event.preventDefault();
  clear();
  say("Searching…");
  try {
    const { entry } = await call(WAITLIST, { action: "find", email: $("email").value });
    if (!entry) return say("This address is not on the waitlist.");
    show(entry);
    say("");
  } catch (error) { fail(error); }
});

$("remove").addEventListener("click", async () => {
  if (!confirm(`Remove ${found} from the waitlist? This can’t be undone.`)) return;
  $("remove").disabled = true;
  try {
    await call(WAITLIST, { action: "remove", email: found });
    clear();
    $("search").reset();
    await load();
    say("Removed from the waitlist.");
  } catch (error) { fail(error); }
  $("remove").disabled = false;
});

$("download").addEventListener("click", () => {
  // A leading = + - @ would make a spreadsheet run the address as a formula.
  const cell = (value) => `"${value.replace(/^[=+\-@]/, "'$&").replaceAll('"', '""')}"`;
  const lines = entries.map((entry) => `${cell(entry.email)},${cell(entry.submittedAt)}`);
  download("upp-waitlist.csv", "text/csv", ["email,joined", ...lines].join("\r\n"));
});

start(async () => {
  say("Loading…");
  try { await load(); say(""); } catch (error) { fail(error); }
}, () => { clear(); entries = []; $("entries").replaceChildren(); $("search").reset(); });
