// Admin home: checks that the account is a moderator, then shows the tools.
import { $, CONSOLE, REPORTS, USERS, call, fail, say, start } from "./session.js";

const NUMBERS = [["accounts", "Accounts"], ["newAccounts", "New in 7 days"], ["suspended", "Suspended"], ["posts", "Posts"]];

start(async (user) => {
  $("panel").hidden = true;
  say("Loading…");
  try {
    const { items } = await call(REPORTS, { action: "list" });
    $("reports-note").textContent = items.length ? `${items.length} open` : "None open";
    $("panel").hidden = false;
    say(`Signed in as ${user.email}`);
  } catch (error) { return fail(error); }
  // The accounts tool needs its own server function. Say so while it is missing.
  call(USERS, { action: "check" }).then(
    () => { $("users-note").textContent = ""; },
    () => { $("users-note").textContent = "Not switched on yet"; },
  );
  // So do the overview and the tools marked with data-console.
  const notes = document.querySelectorAll("[data-console]");
  try {
    const numbers = await call(CONSOLE, { action: "overview" });
    $("numbers").replaceChildren(...NUMBERS.map(([key, label]) => {
      const box = document.createElement("div"), term = document.createElement("dt"), value = document.createElement("dd");
      term.textContent = label;
      value.textContent = `${numbers[key].toLocaleString()}${numbers.incomplete && key !== "posts" ? "+" : ""}`;
      box.append(term, value);
      return box;
    }));
    $("numbers").hidden = false;
    notes.forEach((note) => { note.textContent = ""; });
    if (numbers.failedDeletions) $("users-note").textContent = `${numbers.failedDeletions} deletion failed`;
  } catch { notes.forEach((note) => { note.textContent = "Not switched on yet"; }); }
});
