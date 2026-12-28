// Waitlist: find an address and remove it. The server is netlify/functions/admin-waitlist.js.
import { $, WAITLIST, call, fail, say, start } from "./session.js";

let found = "";
function clear() { found = ""; $("entry").hidden = true; }

$("search").addEventListener("submit", async (event) => {
  event.preventDefault();
  clear();
  say("Searching…");
  try {
    const { entry } = await call(WAITLIST, { action: "find", email: $("email").value });
    if (!entry) return say("This address is not on the waitlist.");
    found = entry.email;
    $("entry-email").textContent = entry.email;
    $("entry-when").textContent = entry.submittedAt ? `Joined ${new Date(entry.submittedAt).toLocaleString()}` : "";
    $("entry").hidden = false;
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
    say("Removed from the waitlist.");
  } catch (error) { fail(error); }
  $("remove").disabled = false;
});

start(() => { say(""); $("email").focus(); }, () => { clear(); $("search").reset(); });
