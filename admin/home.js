// Admin home: checks that the account is a moderator, then shows the tools.
import { $, REPORTS, USERS, call, fail, say, start } from "./session.js";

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
});
