/* Saves interest forms. When the academy server is running, forms go to its
   API. On static hosting (no server yet) they go to a Google Form instead,
   whose answers collect in a Google Sheet. Passwords are never sent here. */
(function (global) {
  "use strict";

  const ACTION = "https://docs.google.com/forms/d/e/1FAIpQLSeLK33uRhaZgYJrqbOLbyaHCCawhzNxahtSUUkCmxjAPGBCdw/formResponse";
  const ENTRY = {
    first_name: "entry.1471711699",
    last_name: "entry.1029347777",
    email: "entry.1813395334",
    phone: "entry.1916577576",
    message: "entry.764776004",
    course: "entry.1103836031",
    form_type: "entry.1978827961"
  };

  // The reply cannot be read across origins, so a completed request counts as sent.
  async function sendToSheet(values) {
    const body = new URLSearchParams();
    Object.keys(ENTRY).forEach((name) => {
      const value = String(values[name] == null ? "" : values[name]).trim();
      if (value) body.append(ENTRY[name], value);
    });
    await fetch(ACTION, { method: "POST", mode: "no-cors", keepalive: true, body });
  }

  function isJson(response) {
    return (response.headers.get("content-type") || "").includes("application/json");
  }

  /* Tries the server first; falls back to the sheet when there is no server.
     Throws when the server rejects the data or nothing could be saved. */
  async function submit(apiPath, data, sheetValues) {
    let response = null;
    try {
      response = await fetch(apiPath, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
    } catch (_error) { /* no server reachable */ }
    if (response && response.ok) return "server";
    if (response && isJson(response)) {
      const result = await response.json().catch(() => ({}));
      throw new Error(result.error || "rejected");
    }
    await sendToSheet(sheetValues);
    return "sheet";
  }

  global.EuaInterest = { sendToSheet, submit };
})(window);
