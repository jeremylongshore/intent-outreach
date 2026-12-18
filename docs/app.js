/* Intent Outreach prototype. Static, sample data only; nothing is sent anywhere. */
(() => {
  "use strict";

  const STEPS = [
    { id: "campaign", label: "Campaign" },
    { id: "research", label: "Research" },
    { id: "enrich", label: "Enrich" },
    { id: "drafts", label: "Drafts" },
    { id: "approvals", label: "Approvals" },
    { id: "send", label: "Send check" },
  ];

  /* ---------- sample data ---------- */
  const PACKS = {
    b2b: {
      id: "b2b-sdr",
      name: "Selling to companies",
      blurb: "Any industry. Research companies by domain and draft to the right role.",
      targetLabel: "Company domains",
      targets: "northwind-ops.example, larkspur-health.example, quarry-logistics.example, tidewater-saas.example",
      icp: "B2B software companies with 20 to 200 staff that sell to operations teams",
      channel: "email",
      leadNoun: "companies",
      connectors: [
        { name: "apollo", on: true }, { name: "hunter", on: true }, { name: "exa", on: true },
        { name: "peopledatalabs", on: false }, { name: "crunchbase", on: false }, { name: "leadmagic", on: false },
        { name: "clay", on: false }, { name: "clearbit", on: false }, { name: "zoominfo", on: false },
      ],
      sender: "Jane Founder, Example Co LLC\n123 Main St, Suite 4, Springfield, ST 00000\nNot the right person or not interested? Reply \"unsubscribe\" and I won't contact you again.",
      leads: [
        { key: "northwind-ops.example", title: "Northwind Ops", sub: "Field service scheduling software", signals: [["85 staff", "apollo"], ["Hiring two sales roles", "exa 2026-12-10"]] },
        { key: "larkspur-health.example", title: "Larkspur Health", sub: "Clinic scheduling platform", signals: [["140 staff", "apollo"], ["Opened a Denver office", "exa 2026-11-28"]] },
        { key: "quarry-logistics.example", title: "Quarry Logistics", sub: "Freight brokerage tools", signals: [["40 staff", "apollo"], ["New VP Operations in November", "apollo"]] },
        { key: "tidewater-saas.example", title: "Tidewater SaaS", sub: "Billing software for agencies", signals: [["22 staff", "apollo"]], error: "apollo: rate limited (429) after 3 retries" },
      ],
      contacts: [
        { key: "dana@northwind-ops.example", lead: "northwind-ops.example", name: "Dana Whitfield", role: "VP Operations", point: "dana@northwind-ops.example", status: "verified", src: "hunter" },
        { key: "marcus@northwind-ops.example", lead: "northwind-ops.example", name: "Marcus Lee", role: "CTO", point: "marcus@northwind-ops.example", status: "catch-all", src: "hunter" },
        { key: "Priya Raman@larkspur-health.example", lead: "larkspur-health.example", name: "Priya Raman", role: "COO", point: null, status: "unknown", src: "apollo" },
        { key: "sam@quarry-logistics.example", lead: "quarry-logistics.example", name: "Sam Ortiz", role: "VP Operations", point: "sam@quarry-logistics.example", status: "verified", src: "hunter", blocked: "suppressed:email", blockedWhy: "Replied unsubscribe on 2026-11-02" },
        { key: "theo@tidewater-saas.example", lead: "tidewater-saas.example", name: "Theo Grant", role: "Head of Operations", point: "theo@tidewater-saas.example", status: "verified", src: "hunter" },
      ],
      drafts: {
        "dana@northwind-ops.example": {
          score: 82,
          reasons: [["Hiring two sales roles points to more field work to schedule", "exa 2026-12-10"], ["85 staff sits inside the 20 to 200 band", "apollo"]],
          subject: "Dispatch at Northwind as you hire",
          body: "Hi Dana,\n\nI saw Northwind is hiring two sales roles, which usually means more field jobs to schedule soon. We help operations teams around your size move dispatch out of spreadsheets and into one queue their techs can trust.\n\nIf scheduling is on your list for the new year, I can show you how a similar team set it up.",
          cta: "Worth 15 minutes next week?",
        },
        "marcus@northwind-ops.example": {
          score: 58,
          reasons: [["85 staff sits inside the 20 to 200 band", "apollo"], ["A CTO is a secondary buyer for an operations tool", "profile buyer titles"]],
          subject: "Northwind dispatch",
          body: "Hi Marcus,\n\nTeams like yours lose hours to dispatch — we fix that. See how at https://example-co.example/case before Friday.",
          cta: "Open to a call?",
          issues: ["voice: em dash (body)", "body: url not present in inputs (https://example-co.example/case)"],
          flags: ["—", "https://example-co.example/case"],
        },
        "Priya Raman@larkspur-health.example": {
          score: 71,
          reasons: [["Opened a Denver office, a second site to schedule", "exa 2026-11-28"], ["140 staff sits inside the 20 to 200 band", "apollo"]],
          subject: "Scheduling across a second office",
          body: "Hi Priya,\n\nCongratulations on the Denver office. A second site is often when clinic scheduling stops fitting in one person's head. We help operations leaders keep both locations in one view.\n\nHappy to share what that looked like for a team at a similar stage.",
          cta: "Would a short call help?",
        },
        "theo@tidewater-saas.example": {
          score: 64,
          reasons: [["22 staff sits inside the 20 to 200 band", "apollo"], ["No growth signal found, so the score stays modest", "research"]],
          subject: "Operations tooling at Tidewater",
          body: "Hi Theo,\n\nI work with small operations teams at software companies who want their scheduling in one place before they grow into it. If that is a project for next year, I can walk you through how others started.",
          cta: "Worth a quick look?",
        },
      },
    },
    re: {
      id: "residential-re",
      name: "Residential property owners",
      blurb: "Letters to owners of record by ZIP or parcel, with real estate rules built in.",
      targetLabel: "ZIP codes",
      targets: "32507",
      icp: "Listing agent for owner-occupied coastal homes held 10 years or more",
      channel: "mail",
      leadNoun: "parcels",
      connectors: [
        { name: "fl-dor-parcels", on: true }, { name: "fema-nfhl", on: true },
        { name: "apollo", on: false }, { name: "hunter", on: false }, { name: "exa", on: false },
      ],
      sender: "Jane Agent, Example Realty LLC\nFL license SL0000000 (sample)\n100 Sample St, Pensacola, FL 32500\nNot interested? Reply or call and I will not write again.",
      leads: [
        { key: "12033:SAMPLE-0001", title: "14 Example Dune Ln", sub: "Owner of record: R. and K. Holloway", signals: [["Held since 2009", "fl-dor-parcels"], ["Homestead exemption", "fl-dor-parcels"], ["Flood zone AE", "fema-nfhl"]] },
        { key: "12033:SAMPLE-0002", title: "88 Sample Bayou Ct", sub: "Owner of record: Marisol Duarte", signals: [["Held since 2012", "fl-dor-parcels"], ["Mailing address out of state", "fl-dor-parcels"]] },
        { key: "12033:SAMPLE-0003", title: "5 Demo Gulf Way", sub: "Owner of record: Estate of W. Pruitt", signals: [["Held since 1998", "fl-dor-parcels"]] },
        { key: "12033:SAMPLE-0004", title: "301 Fictional Pass Rd", sub: "Owner of record: Gulfside Holdings LLC", signals: [["Held since 2016", "fl-dor-parcels"]], error: "fema-nfhl: timed out after 10 s" },
      ],
      contacts: [
        { key: "party:holloway", lead: "12033:SAMPLE-0001", name: "R. and K. Holloway", role: "Owner of record, owner-occupied", point: "14 Example Dune Ln, Perdido Key, FL 32507", status: "mailing address", src: "fl-dor-parcels" },
        { key: "party:duarte", lead: "12033:SAMPLE-0002", name: "Marisol Duarte", role: "Owner of record, absentee", point: "2200 Sample Ave, Atlanta, GA 30000", status: "mailing address", src: "fl-dor-parcels" },
        { key: "party:pruitt", lead: "12033:SAMPLE-0003", name: "Estate of W. Pruitt", role: "Owner of record", point: "5 Demo Gulf Way, Perdido Key, FL 32507", status: "mailing address", src: "fl-dor-parcels", blocked: "manual-review:probate", blockedWhy: "Probate signal: a person reviews before any letter" },
        { key: "party:gulfside", lead: "12033:SAMPLE-0004", name: "Gulfside Holdings LLC", role: "Owner of record", point: "PO Box 100, Pensacola, FL 32500", status: "mailing address", src: "fl-dor-parcels", blocked: "listing:active", blockedWhy: "Listed with another agent" },
      ],
      drafts: {
        "party:holloway": {
          score: 78,
          reasons: [["Owner-occupied with a homestead exemption", "fl-dor-parcels"], ["Held since 2009, inside the 10-year rule", "fl-dor-parcels"]],
          subject: "",
          body: "Dear R. and K. Holloway,\n\nI work with homeowners on Perdido Key and wanted to introduce myself in case you ever wonder what your home on Example Dune Lane might be worth today.\n\nIf a no-obligation review would help, I am glad to put one together.",
          cta: "Call or reply whenever it suits you.",
        },
        "party:duarte": {
          score: 66,
          reasons: [["Held since 2012", "fl-dor-parcels"], ["Out-of-state mailing address", "fl-dor-parcels"]],
          subject: "",
          body: "Dear Marisol Duarte,\n\nNow that the kids are grown, it may be time to think about your Sample Bayou Court home. It sits in a safe neighborhood that buyers ask for.",
          cta: "Call me to talk it over.",
          issues: ["fair-housing: \"kids\" in body", "fair-housing: \"safe neighborhood\" in body"],
          flags: ["kids", "safe neighborhood"],
        },
      },
    },
  };

  /* ---------- state ---------- */
  const fresh = () => ({
    researched: false, researching: false, picked: new Set(), retried: new Set(),
    enriched: false, enriching: false, drafted: false, saved: false,
    queue: [], current: null, draftView: null, suppressed: new Set(),
    sendPick: null, verdict: null,
  });
  let packKey = "b2b";
  let S = fresh();
  let step = "campaign";

  const P = () => PACKS[packKey];
  const $ = (sel, el = document) => el.querySelector(sel);
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const main = $("#main");

  async function digestOf(m) {
    const text = JSON.stringify([m.channel, m.subject, m.body, m.cta]);
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
  }
  const stamp = () => new Date().toISOString().replace("T", " ").slice(0, 16) + " UTC";

  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("is-on");
    clearTimeout(toast.h);
    toast.h = setTimeout(() => t.classList.remove("is-on"), 2600);
  }

  /* ---------- routing (state in the URL) ---------- */
  function readHash() {
    const q = new URLSearchParams(location.hash.slice(1));
    const p = q.get("pack");
    if (p && PACKS[p] && p !== packKey) { packKey = p; S = fresh(); }
    const s = q.get("step");
    step = STEPS.some((x) => x.id === s) && reachable(s) ? s : (STEPS.some((x) => x.id === s) ? lastReachable() : "campaign");
  }
  function go(s) {
    step = s;
    const q = new URLSearchParams({ pack: packKey, step: s });
    history.replaceState(null, "", "#" + q.toString());
    render();
    main.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  }
  function reachable(s) {
    return { campaign: true, research: S.researched || S.researching, enrich: S.enriched || S.enriching, drafts: S.drafted, approvals: S.saved, send: S.saved }[s];
  }
  function lastReachable() { return [...STEPS].reverse().find((x) => reachable(x.id)).id; }
  function done(s) {
    return { campaign: S.researched, research: S.enriched, enrich: S.drafted, drafts: S.saved, approvals: S.queue.some((q) => q.status === "approved"), send: !!S.verdict }[s];
  }

  /* ---------- shell ---------- */
  function renderSteps() {
    $("#steps").innerHTML = STEPS.map((s, i) => `
      <li role="presentation"><button class="step" role="tab" id="tab-${s.id}" aria-controls="main" aria-selected="${s.id === step}" data-go="${s.id}" ${reachable(s.id) ? "" : "disabled"}>
        <span class="step__n">${i + 1}</span>${s.label}${done(s.id) ? '<span class="step__done">done</span>' : ""}
      </button></li>`).join("");
  }

  function head(title, sub, actions = "") {
    return `<div class="screen__head"><div><h1>${title}</h1><p>${sub}</p></div><div class="screen__actions">${actions}</div></div>`;
  }

  /* ---------- 1. campaign ---------- */
  function campaign() {
    const p = P();
    const on = p.connectors.filter((c) => c.on);
    return head("Set up a campaign", "Describe who you sell to and where to look.", `<button class="btn btn--primary" data-act="research">Start research</button>`) + `
    <div class="cols">
      <section class="panel" aria-labelledby="c-what"><div class="panel__head"><h2 id="c-what">What to run</h2><span class="chip">pack: <span class="measured">${p.id}</span></span></div>
        <div class="panel__body">
          <fieldset class="packs"><legend class="label">Campaign type</legend>
            <div class="pack"><input type="radio" name="pack" id="pk-b2b" value="b2b" ${packKey === "b2b" ? "checked" : ""}><label for="pk-b2b">${PACKS.b2b.name}<span>${PACKS.b2b.blurb}</span></label></div>
            <div class="pack"><input type="radio" name="pack" id="pk-re" value="re" ${packKey === "re" ? "checked" : ""}><label for="pk-re">${PACKS.re.name}<span>${PACKS.re.blurb}</span></label></div>
            <div class="pack"><input type="radio" name="pack" id="pk-x" disabled><label for="pk-x">Your industry<span>Add a rule pack: its checks, prompts and draft rules over the same engine.</span></label></div>
          </fieldset>
          <div class="field"><label for="f-icp">Who you sell to</label><textarea class="textarea" id="f-icp" rows="3">${esc(p.icp)}</textarea></div>
          <div class="field"><label for="f-t">${p.targetLabel}</label><input class="input" id="f-t" value="${esc(p.targets)}"><small>Sample values. In this prototype the results below stay the same.</small></div>
          <div class="grid2">
            <div class="field"><label for="f-ch">Channel</label><input class="input" id="f-ch" value="${p.channel}" readonly></div>
            <div class="field"><label for="f-min">Minimum fit score</label><input class="input" id="f-min" value="60" inputmode="numeric" readonly></div>
          </div>
        </div>
      </section>
      <section class="panel" aria-labelledby="c-src"><div class="panel__head"><h2 id="c-src">Data sources on this machine</h2><span class="chip chip--machine">${on.length} of ${p.connectors.length} configured</span></div>
        <div class="table-wrap"><table><thead><tr><th scope="col">Connector</th><th scope="col">Status</th></tr></thead><tbody>
          ${p.connectors.map((c) => `<tr class="${c.on ? "" : "is-blocked"}"><td class="measured">${c.name}</td><td>${c.on ? '<span class="chip chip--ok">key found</span>' : "skipped, no key"}</td></tr>`).join("")}
        </tbody></table></div>
        <div class="panel__foot">Keys are read from your environment and sent only to each provider.</div>
      </section>
    </div>`;
  }

  /* ---------- 2. research ---------- */
  function leadRow(l) {
    const err = l.error && !S.retried.has(l.key);
    if (err) {
      return `<tr class="is-error"><td></td><td><div class="cell-title">${esc(l.key)}</div><div class="cell-sub">Research failed for this ${P().leadNoun === "parcels" ? "parcel" : "company"}; the rest of the run continued.</div></td>
        <td colspan="2"><span class="src">${esc(l.error)}</span></td><td><button class="btn" data-act="retry" data-key="${esc(l.key)}">Retry</button></td></tr>`;
    }
    const checked = S.picked.has(l.key);
    return `<tr class="${checked ? "is-selected" : ""}">
      <td><label class="check"><input type="checkbox" data-pick="${esc(l.key)}" ${checked ? "checked" : ""} ${S.enriched ? "disabled" : ""}><span class="visually-hidden">Pick ${esc(l.title)}</span></label></td>
      <td><div class="cell-title">${esc(l.title)}</div><div class="cell-sub measured">${esc(l.key)}</div></td>
      <td>${esc(l.sub)}</td>
      <td><ul class="signals">${l.signals.map(([t, s]) => `<li>${esc(t)} <span class="src">${esc(s)}</span></li>`).join("")}</ul></td>
      <td></td></tr>`;
  }
  function research() {
    const p = P();
    const n = S.picked.size;
    const actions = S.researching ? "" : `<span class="measured">${n} picked</span><button class="btn btn--primary" data-act="enrich" ${n && !S.enriched ? "" : "disabled"}>Enrich ${n || ""} ${n === 1 ? "lead" : "leads"}</button>`;
    const body = S.researching
      ? `<tbody aria-busy="true">${[1, 2, 3, 4].map(() => `<tr><td></td><td><span class="skel skel--w60"></span></td><td><span class="skel skel--w80"></span></td><td><span class="skel skel--w40"></span></td><td></td></tr>`).join("")}</tbody>`
      : `<tbody>${p.leads.map(leadRow).join("")}</tbody>`;
    return head("Pick the leads worth enriching", "Connectors ran in a fixed order. You choose what goes on.", actions) + `
      <section class="panel" aria-label="Research results">
        <div class="panel__head"><h2>${S.researching ? "Researching" : p.leads.length + " " + p.leadNoun}</h2><span class="chip chip--person">Checkpoint: your pick</span></div>
        <div class="table-wrap"><table><thead><tr><th scope="col"><span class="visually-hidden">Pick</span></th><th scope="col">${p.leadNoun === "parcels" ? "Parcel" : "Company"}</th><th scope="col">About</th><th scope="col">What the sources returned</th><th scope="col"><span class="visually-hidden">Action</span></th></tr></thead>${body}</table></div>
        <div class="panel__foot">Skipped, no key: <span class="measured">${p.connectors.filter((c) => !c.on).map((c) => c.name).join(", ")}</span></div>
      </section>`;
  }

  /* ---------- 3. enrich ---------- */
  function enrich() {
    const p = P();
    const rows = p.contacts.filter((c) => S.picked.has(c.lead));
    const actions = S.enriching ? "" : `<button class="btn btn--primary" data-act="draft" ${S.drafted ? "disabled" : ""}>Score and draft</button>`;
    if (S.enriching) {
      return head("Finding the right people", "Enrichment runs per lead; one failure never stops the rest.") + `<section class="panel" aria-busy="true"><div class="panel__body">${[1, 2, 3].map(() => `<span class="skel skel--w80"></span><span class="skel skel--w40"></span>`).join("")}</div></section>`;
    }
    const statusChip = (c) => c.blocked ? `<span class="chip chip--bad">blocked</span>` : c.status === "verified" ? `<span class="chip chip--ok">verified</span>` : c.status === "unknown" ? `<span class="chip">unknown</span>` : `<span class="chip chip--machine">${esc(c.status)}</span>`;
    return head("Review who would get a draft", "Blocked contacts are never drafted.", actions) + `
      <section class="panel" aria-label="Contacts">
        <div class="panel__head"><h2>${rows.length} contacts</h2><span class="chip">opt-out list checked first</span></div>
        <div class="table-wrap"><table><thead><tr><th scope="col">Person</th><th scope="col">${p.channel === "mail" ? "Mailing address" : "Email"}</th><th scope="col">Status</th><th scope="col">Gate</th></tr></thead><tbody>
          ${rows.map((c) => `<tr class="${c.blocked ? "is-blocked" : ""}">
            <td><div class="cell-title">${esc(c.name)}</div><div class="cell-sub">${esc(c.role)}</div></td>
            <td>${c.point ? `<span class="measured">${esc(c.point)}</span>` : `<span class="cell-sub">Unknown. No provider returned one.</span>`} <span class="src">${esc(c.src)}</span></td>
            <td>${statusChip(c)}</td>
            <td>${c.blocked ? `<span class="src src--bad">${esc(c.blocked)}</span><div class="cell-sub">${esc(c.blockedWhy)}</div>` : '<span class="chip chip--ok">clean</span>'}</td>
          </tr>`).join("")}
        </tbody></table></div>
      </section>`;
  }

  /* ---------- 4. drafts ---------- */
  function draftable() { return P().contacts.filter((c) => S.picked.has(c.lead) && !c.blocked && P().drafts[c.key]); }
  function highlight(text, flags = []) {
    let out = esc(text);
    flags.forEach((f) => { const e = esc(f); out = out.split(e).join(`<mark class="flag">${e}</mark>`); });
    return out;
  }
  function checksFor(d) {
    const fail = (prefix) => (d.issues || []).some((i) => i.startsWith(prefix) || i.includes(prefix));
    const list = [
      ["Links, emails and phones come from the inputs", !(fail("url not present") || fail("email address not present") || fail("phone number"))],
      ["Numbers and claims are grounded", !fail("claim:")],
      ["Voice rules (no dashes, no banned phrases)", !fail("voice:")],
      ["Length under the cap", !fail("words exceeds")],
    ];
    if (packKey === "re") list.push(["Fair-housing language", !fail("fair-housing")]);
    return list;
  }
  function drafts() {
    const list = draftable();
    const ok = list.filter((c) => !P().drafts[c.key].issues);
    const bad = list.filter((c) => P().drafts[c.key].issues);
    const blocked = P().contacts.filter((c) => S.picked.has(c.lead) && c.blocked);
    if (!S.draftView || !list.some((c) => c.key === S.draftView)) S.draftView = list[0]?.key;
    const c = list.find((x) => x.key === S.draftView);
    const d = c && P().drafts[c.key];
    const item = (x) => `<li><button data-view="${esc(x.key)}" aria-current="${x.key === S.draftView}"><span class="cell-title">${esc(x.name)}</span><span class="cell-sub">fit <span class="measured">${P().drafts[x.key].score}</span></span></button></li>`;
    const actions = `<button class="btn btn--primary" data-act="save" ${S.saved || !ok.length ? "disabled" : ""}>Save ${ok.length} to the approval queue</button>`;
    const detail = !d ? `<div class="empty"><p>No drafts for the leads you picked.</p></div>` : `
      <div class="panel__head"><h2>${esc(c.name)}</h2>${d.issues ? '<span class="chip chip--bad">rejected by the guard</span>' : '<span class="chip chip--ok">passed every check</span>'}</div>
      <div class="panel__body">
        <div class="reading-row"><span class="reading">${d.score}<small> / 100 fit</small></span><span class="chip chip--machine">scored by MiniMax-M3</span></div>
        <ul class="trail" aria-label="Why this score">${d.reasons.map(([t, s]) => `<li><span>${esc(t)}</span><span class="trail__meta"><span class="src">${esc(s)}</span></span></li>`).join("")}</ul>
        <div class="letter">${d.subject ? `<div class="letter__subject">${esc(d.subject)}</div>` : ""}${highlight(d.body, d.flags)}\n\n${esc(d.cta)}${d.issues ? "" : `<div class="letter__footer"><span class="letter__note">Added by code from your profile, not written by the model</span>${esc(P().sender)}</div>`}</div>
        ${d.issues ? `<div class="notice notice--bad"><strong>Kept for audit, never saved as a message.</strong><ul class="checks">${d.issues.map((i) => `<li><span class="measured">${esc(i)}</span></li>`).join("")}</ul></div>` : ""}
        ${!d.issues && !c.point ? `<div class="notice">No address yet. This draft can be approved, but the send check will refuse it until one is added.</div>` : ""}
        <div><span class="label">Draft guard</span><ul class="checks">${checksFor(d).map(([t, pass]) => `<li><span>${t}</span>${pass ? '<span class="chip chip--ok">pass</span>' : '<span class="chip chip--bad">fail</span>'}</li>`).join("")}</ul></div>
      </div>`;
    return head("Read every draft and the checks it passed", "The model writes in two places: the fit score and the draft.", actions) + `
      <div class="cols cols--wide">
        <section class="panel" aria-label="Drafts list"><ul class="list">
          ${ok.length ? `<li class="list__group">Passed (${ok.length})</li>${ok.map(item).join("")}` : ""}
          ${bad.length ? `<li class="list__group">Rejected by the guard (${bad.length})</li>${bad.map(item).join("")}` : ""}
          ${blocked.length ? `<li class="list__group">Blocked before drafting (${blocked.length})</li>${blocked.map((x) => `<li><button disabled><span class="cell-title">${esc(x.name)}</span><span class="src">${esc(x.blocked)}</span></button></li>`).join("")}` : ""}
        </ul></section>
        <section class="panel" aria-live="polite">${detail}</section>
      </div>`;
  }

  /* ---------- 5. approvals (the signature) ---------- */
  const statusChip = (q) => ({
    waiting: '<span class="chip">waiting</span>',
    approved: '<span class="chip chip--person">approved</span>',
    rejected: '<span class="chip chip--bad">rejected</span>',
    void: '<span class="chip chip--bad">edited, approval void</span>',
  }[q.status]);
  function approvals() {
    if (!S.queue.length) {
      return head("Approval queue", "Every saved draft waits for a person.") + `<section class="panel"><div class="empty"><p>Nothing is waiting. Drafts appear here once you save them.</p><button class="btn" data-goto="drafts">Go to drafts</button></div></section>`;
    }
    if (!S.current) S.current = S.queue[0].key;
    const q = S.queue.find((x) => x.key === S.current);
    const short = (h) => (h ? h.slice(0, 12) : "none");
    return head("Approve the exact text", "Approval is bound to a digest. Change one word and it no longer counts.", `<button class="btn" data-goto="send" ${S.queue.some((x) => x.status === "approved") ? "" : "disabled"}>Run the send check</button>`) + `
      <div class="cols cols--wide">
        <section class="panel" aria-label="Queue"><div class="table-wrap"><table><thead><tr><th scope="col">Recipient</th><th scope="col">Status</th><th scope="col">Digest</th></tr></thead><tbody>
          ${S.queue.map((x) => `<tr class="row-btn ${x.key === S.current ? "is-selected" : ""}" data-pickq="${esc(x.key)}" tabindex="0"><td><div class="cell-title">${esc(x.name)}</div><div class="cell-sub">${esc(x.channel)}</div></td><td>${statusChip(x)}</td><td class="measured">${short(x.digest)}</td></tr>`).join("")}
        </tbody></table></div></section>
        <section class="panel" aria-labelledby="q-h">
          <div class="panel__head"><h2 id="q-h">${esc(q.name)}</h2>${statusChip(q)}</div>
          <div class="panel__body">
            ${q.subject ? `<div class="field"><label for="q-subj">Subject</label><input class="input" id="q-subj" data-edit="subject" value="${esc(q.subject)}"></div>` : ""}
            <div class="field"><label for="q-body">Body</label><textarea class="textarea" id="q-body" data-edit="body" rows="8">${esc(q.body)}</textarea><small>Try changing a word after approving.</small></div>
            <div class="reading-row"><span class="label">Digest now</span><span class="measured" id="q-dig">${esc(q.digest)}</span></div>
            <ul class="trail" aria-label="Record">${q.trail.map((t) => `<li><span>${esc(t.what)}</span><span class="trail__meta"><span class="${t.kind === "person" ? "who" : "src"}">${esc(t.who)}</span><span class="src">${esc(t.when)}</span>${t.digest ? `<span class="measured">${short(t.digest)}</span>` : ""}</span></li>`).join("")}</ul>
            <div class="screen__actions">
              <button class="btn btn--primary" data-act="approve" ${q.status === "approved" ? "disabled" : ""}>Approve this text</button>
              <button class="btn" data-act="reject" ${q.status === "rejected" ? "disabled" : ""}>Reject</button>
            </div>
          </div>
        </section>
      </div>`;
  }

  /* ---------- 6. send check ---------- */
  function send() {
    if (!S.sendPick || !S.queue.some((x) => x.key === S.sendPick)) S.sendPick = (S.queue.find((x) => x.status === "approved") || S.queue[0]).key;
    const q = S.queue.find((x) => x.key === S.sendPick);
    const v = S.verdict;
    const verdict = !v ? `<div class="empty"><p>Pick a message and run the check. This is what your sender calls right before it sends.</p></div>` : `
      <div class="panel__body">
        <div class="reading-row"><span class="reading">exit ${v.sendable ? 0 : 3}</span>${v.sendable ? '<span class="chip chip--ok">sendable</span>' : '<span class="chip chip--bad">do not send</span>'}</div>
        <pre class="code">$ intent-outreach check-send &lt; message.json
{
  <span class="k">"sendable"</span>: <span class="${v.sendable ? "ok" : "bad"}">${v.sendable}</span>,
  <span class="k">"reasons"</span>: [${v.reasons.map((r) => `<span class="bad">"${esc(r)}"</span>`).join(", ")}]
}</pre>
        <p class="cell-sub">The prototype stops here. Intent Outreach never sends; whatever does the sending must treat any non-zero exit as no.</p>
      </div>`;
    return head("Check at the moment of sending", "A reply, a revoked consent or an edit can arrive after drafting.") + `
      <div class="cols">
        <section class="panel" aria-labelledby="s-h"><div class="panel__head"><h2 id="s-h">The message</h2></div>
          <div class="panel__body">
            <div class="field"><label for="s-pick">Message</label>
              <select class="input" id="s-pick">${S.queue.map((x) => `<option value="${esc(x.key)}" ${x.key === S.sendPick ? "selected" : ""}>${esc(x.name)} (${x.status})</option>`).join("")}</select></div>
            <label class="check"><input type="checkbox" id="s-unsub" ${S.suppressed.has(q.key) ? "checked" : ""}> The recipient has since asked not to be contacted</label>
            <div class="notice">Status: ${statusChip(q)} ${q.point ? `<span class="measured">${esc(q.point)}</span>` : "no address on file"}</div>
            <button class="btn btn--primary" data-act="check">Run check-send</button>
          </div>
        </section>
        <section class="panel" aria-live="polite" aria-label="Verdict">${verdict}</section>
      </div>`;
  }

  async function runCheck() {
    const q = S.queue.find((x) => x.key === S.sendPick);
    const reasons = [];
    const now = await digestOf(q);
    if (q.status === "rejected") reasons.push("approval:rejected");
    else if (!q.approvedDigest || q.approvedDigest !== now) reasons.push("approval:missing");
    if (!q.point) reasons.push("contact-point:missing");
    if (S.suppressed.has(q.key)) reasons.push(q.channel === "mail" ? "suppressed:address" : "suppressed:email");
    S.verdict = { sendable: reasons.length === 0, reasons };
    render();
  }

  /* ---------- actions ---------- */
  async function act(a, el) {
    const p = P();
    if (a === "research") {
      S.researching = true; go("research");
      setTimeout(() => { S.researching = false; S.researched = true; p.leads.forEach((l) => { if (!l.error) S.picked.add(l.key); }); render(); toast(`${p.leads.length - 1} ${p.leadNoun} researched, 1 failed and was isolated`); }, 900);
    } else if (a === "retry") {
      el.setAttribute("aria-busy", "true"); el.disabled = true; el.textContent = "Retrying";
      setTimeout(() => { S.retried.add(el.dataset.key); render(); toast("Retry succeeded"); }, 700);
    } else if (a === "enrich") {
      S.enriching = true; go("enrich");
      setTimeout(() => { S.enriching = false; S.enriched = true; render(); }, 900);
    } else if (a === "draft") {
      S.drafted = true; go("drafts");
    } else if (a === "save") {
      const items = draftable().filter((c) => !p.drafts[c.key].issues);
      S.queue = await Promise.all(items.map(async (c) => {
        const d = p.drafts[c.key];
        const m = { key: c.key, name: c.name, point: c.point, channel: p.channel, subject: d.subject, body: d.body, cta: d.cta, status: "waiting", approvedDigest: null };
        m.digest = await digestOf(m);
        m.trail = [{ what: "Drafted and passed the guard", who: "MiniMax-M3", kind: "machine", when: "2026-12-17 09:41 UTC", digest: m.digest }];
        return m;
      }));
      S.saved = true; S.current = null; go("approvals"); toast(`${S.queue.length} drafts saved, waiting for a person`);
    } else if (a === "approve" || a === "reject") {
      const q = S.queue.find((x) => x.key === S.current);
      q.digest = await digestOf(q);
      if (a === "approve") { q.status = "approved"; q.approvedDigest = q.digest; q.trail.push({ what: "Approved this exact text", who: "you", kind: "person", when: stamp(), digest: q.digest }); }
      else { q.status = "rejected"; q.approvedDigest = null; q.trail.push({ what: "Rejected", who: "you", kind: "person", when: stamp() }); }
      S.verdict = null; render();
    } else if (a === "check") {
      await runCheck();
    }
  }

  async function onEdit(el) {
    const q = S.queue.find((x) => x.key === S.current);
    q[el.dataset.edit] = el.value;
    q.digest = await digestOf(q);
    const dig = $("#q-dig"); if (dig) dig.textContent = q.digest;
    const cell = main.querySelector(`[data-pickq="${CSS.escape(q.key)}"] .measured`); if (cell) cell.textContent = q.digest.slice(0, 12);
    if (q.status === "approved" && q.approvedDigest !== q.digest) {
      q.status = "void";
      q.trail.push({ what: "Edited after approval, so the approval no longer applies", who: "you", kind: "person", when: stamp(), digest: q.digest });
      S.verdict = null;
      const pos = el.selectionStart; const id = el.id;
      render();
      const again = document.getElementById(id); if (again) { again.focus(); again.setSelectionRange(pos, pos); }
    } else if (q.status === "void" && q.approvedDigest === q.digest) {
      q.status = "approved"; render();
    }
  }

  /* ---------- render + wiring ---------- */
  function render() {
    renderSteps();
    main.innerHTML = { campaign, research, enrich, drafts, approvals, send }[step]();
    document.title = `${STEPS.find((s) => s.id === step).label} | Intent Outreach Prototype`;
    const sel = document.querySelector('.step[aria-selected="true"]'); if (sel) sel.scrollIntoView({ block: "nearest", inline: "nearest" });
  }

  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-go],[data-goto],[data-act],[data-view],[data-pickq]");
    if (!t || t.disabled) return;
    if (t.dataset.go) go(t.dataset.go);
    else if (t.dataset.goto) go(t.dataset.goto);
    else if (t.dataset.act) act(t.dataset.act, t);
    else if (t.dataset.view) { S.draftView = t.dataset.view; render(); const b = main.querySelector(`[data-view="${CSS.escape(S.draftView)}"]`); if (b) b.focus(); }
    else if (t.dataset.pickq) { S.current = t.dataset.pickq; render(); }
  });
  document.addEventListener("keydown", (e) => {
    const r = e.target.closest?.("[data-pickq]");
    if (r && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); S.current = r.dataset.pickq; render(); const n = main.querySelector(`[data-pickq="${CSS.escape(S.current)}"]`); if (n) n.focus(); }
    const tab = e.target.closest?.(".step");
    if (tab && (e.key === "ArrowRight" || e.key === "ArrowLeft")) {
      const tabs = [...document.querySelectorAll(".step:not(:disabled)")];
      const i = tabs.indexOf(tab) + (e.key === "ArrowRight" ? 1 : -1);
      const next = tabs[(i + tabs.length) % tabs.length]; next.focus();
    }
  });
  document.addEventListener("change", (e) => {
    const t = e.target;
    if (t.name === "pack" && t.value !== packKey) { packKey = t.value; S = fresh(); go("campaign"); toast(`Switched to ${P().name.toLowerCase()}`); }
    else if (t.dataset.pick) { t.checked ? S.picked.add(t.dataset.pick) : S.picked.delete(t.dataset.pick); render(); }
    else if (t.id === "s-pick") { S.sendPick = t.value; S.verdict = null; render(); }
    else if (t.id === "s-unsub") { t.checked ? S.suppressed.add(S.sendPick) : S.suppressed.delete(S.sendPick); S.verdict = null; render(); }
  });
  document.addEventListener("input", (e) => { if (e.target.dataset.edit) onEdit(e.target); });
  window.addEventListener("hashchange", () => { readHash(); render(); });

  readHash();
  render();
})();
