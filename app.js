(() => {
  const STORAGE_KEY = "community-hours-tracker-v1";
  const TARGET_DEFAULT = 10;

  const ICONS = {
    plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 5v14M5 12h14"/></svg>`,
    file: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/></svg>`,
    pin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.2"/></svg>`,
    close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M6 6l12 12M18 6L6 18"/></svg>`,
  };

  const INITIAL_ENTRIES = [
    {
      id: "completed-leap",
      organisation: "Leap Science & Maths School – Living and Learning Lab",
      activity: "Community service",
      date: "",
      hours: 1,
      location: "",
      contactPerson: "",
      proof: "",
      notes: "Recorded completed hours. Date and certificate details were not provided — add them when you have them.",
      status: "completed",
      fromFile: false,
      lockedCore: true,
    },
    {
      id: "completed-rays",
      organisation: "Rays of Hope – The Heart of Alexandra",
      activity: "Community service",
      date: "",
      hours: 1,
      location: "Alexandra",
      contactPerson: "",
      proof: "",
      notes: "Recorded completed hours. Date and certificate details were not provided — add them when you have them.",
      status: "completed",
      fromFile: false,
      lockedCore: true,
    },
    {
      id: "completed-cupcakes",
      organisation: "Cupcakes for Hope",
      activity: "Community service",
      date: "",
      hours: 2,
      location: "",
      contactPerson: "",
      proof: "",
      notes: "Recorded completed hours. Date and certificate details were not provided — add them when you have them.",
      status: "completed",
      fromFile: false,
      lockedCore: true,
    },
    {
      id: "completed-meal",
      organisation: "Helping One Meal at a Time",
      activity: "Community service",
      date: "",
      hours: 2,
      location: "",
      contactPerson: "",
      proof: "",
      notes: "Recorded completed hours. Date and certificate details were not provided — add them when you have them.",
      status: "completed",
      fromFile: false,
      lockedCore: true,
    },
    {
      id: "file-slot-1",
      organisation: "",
      activity: "",
      date: "",
      hours: "",
      location: "",
      contactPerson: "",
      proof: "",
      notes: "",
      status: "from-file",
      fromFile: true,
      placeholder: true,
    },
    {
      id: "file-slot-2",
      organisation: "",
      activity: "",
      date: "",
      hours: "",
      location: "",
      contactPerson: "",
      proof: "",
      notes: "",
      status: "from-file",
      fromFile: true,
      placeholder: true,
    },
    {
      id: "file-slot-3",
      organisation: "",
      activity: "",
      date: "",
      hours: "",
      location: "",
      contactPerson: "",
      proof: "",
      notes: "",
      status: "from-file",
      fromFile: true,
      placeholder: true,
    },
    {
      id: "planned-slot-1",
      organisation: "",
      activity: "Recommended local opportunity",
      date: "",
      hours: "",
      location: "Glenvista / Johannesburg South",
      contactPerson: "",
      proof: "",
      notes: "Use the Recommended Plan or Nearby Opportunities to fill this in. Hours stay at 0 until you add a real booking.",
      status: "planned",
      fromFile: false,
      placeholder: true,
    },
    {
      id: "planned-slot-2",
      organisation: "",
      activity: "Recommended local opportunity",
      date: "",
      hours: "",
      location: "Glenvista / Johannesburg South",
      contactPerson: "",
      proof: "",
      notes: "Optional second session if one organisation cannot cover all remaining hours.",
      status: "planned",
      fromFile: false,
      placeholder: true,
    },
  ];

  const OPPORTUNITIES = [
    {
      id: "epic",
      name: "EPIC Foundation",
      verification: "verified",
      location: "Unit D10, Supreme Industrial Park, corner Heidelberg Road and Southern Klipriviersberg Road, Steeledale",
      distance: "About 10–15 minutes from Glenvista (Johannesburg South)",
      type: "Sorting donations, packing comfort packs, organising supplies, general office assistance, optional donation-based community hours",
      estimatedHours: "Saturday sessions run 09:00–12:00 (3 hours). Weekday mornings 09:00–12:00 are listed on their volunteer form. A full 4-hour allocation is not confirmed.",
      estimatedHoursValue: 3,
      students: "Yes — they specifically advertise community-service hours for school students.",
      booking: "Yes. Complete the volunteer application form and contact them before visiting. Some Saturdays the office is closed.",
      proof: "They issue a certificate for donation-based community hours. Ask them to confirm sign-off for in-person volunteering hours when you book.",
      bring: "Completed volunteer application form, ID/school details, and any donated items plus till slip if using the donation-hours option. Confirm dress and what to bring when booking.",
      contact: "Alta McMaster · 082 940 6230 · info@epicfoundation.org.za",
      website: "https://www.epicfoundation.org.za/web/volunteer-applications.asp",
      formUrl: "https://www.epicfoundation.org.za/images/info/EPIC-Foundation-Volunteer-Application-Form-2025.pdf",
      why: "Closest organisation that clearly offers school community-service hours, with simple packing/sorting work and a published Saturday 3-hour slot. Best first call for the remaining 4 hours.",
      recommended: true,
      planHours: 3,
      planLabel: "EPIC Foundation — Saturday packing/sorting",
    },
    {
      id: "door",
      name: "Door of Hope",
      verification: "verified",
      location: "Barbara House, 15 Barbara Avenue, Glenvista",
      distance: "In Glenvista — the closest option",
      type: "School community-service tasks such as filing, sorting and tidying. Baby-care volunteering is a separate, more committed track.",
      estimatedHours: "Hours are arranged with them. Their site asks for a school letter stating the number of hours required. No public 4-hour session is listed.",
      estimatedHoursValue: null,
      students: "Yes — they specifically invite learners who need school community-service hours. Minimum age 16.",
      booking: "Yes. Application form, SAPS police clearance, and Form 30 (sexual-offenders clearance) are required. They prefer a 6-month weekly commitment for caregiver volunteering. Police clearance often takes 6–8 weeks.",
      proof: "They ask for a school letter with required hours. Confirm that they will sign off / certificate your hours before you start.",
      bring: "School letter stating required hours, completed application, SAPS police clearance, Form 30. Email documents to info@doorofhope.co.za.",
      contact: "011 432 8273 · info@doorofhope.co.za",
      website: "https://doorofhope.co.za/get-involved/volunteer/",
      why: "It is in Glenvista and openly accepts school community-service hours. The clearance delay makes it a weaker option if you need 4 hours soon.",
      recommended: false,
      planHours: null,
      planLabel: "Door of Hope — filing / sorting / tidying",
    },
    {
      id: "sojo",
      name: "SOJO Helping Hands Foundation",
      verification: "needs-confirmation",
      location: "Charity shop: Mall of the South, Level 0, Entrance 1. Community farm: Resthaven Ministries, 10 North Road, Townsview",
      distance: "Mall of the South is next to Glenvista (about 5–10 minutes). Townsview farm is about 15 minutes away.",
      type: "Possible sorting of donated goods at the charity shop; farm help such as weeding/harvesting; past learner projects have included clothing-pack sorting and soup-kitchen assistance with partners.",
      estimatedHours: "Not published for individual student shifts. School groups have completed community-hour days here, but a 4-hour individual slot is not confirmed.",
      estimatedHoursValue: null,
      students: "School groups have been hosted for community hours (for example Waterstone College Grade 10–11 learners). Individual walk-in student volunteering is not confirmed.",
      booking: "Yes. Contact them to ask whether an individual student can volunteer and whether hours can be signed off.",
      proof: "Not stated on their public pages. Confirm sign-off / a letter before you go.",
      bring: "Confirm with them. Likely closed shoes, water, and a school letter if they can host you.",
      contact: "Nicky Vakaloudis · 082 481 8746 / 078 658 8862 · nicky@sojo.co.za · Janine Cameron · 071 336 7531 · sales@sojo.co.za",
      website: "https://www.sojo.co.za",
      why: "Very close to Glenvista and has hosted learners for community hours. Easy to reach at Mall of the South, but you must confirm that they can take you for about 4 hours and provide proof.",
      recommended: false,
      planHours: null,
      planLabel: "SOJO Helping Hands — local volunteer session",
    },
    {
      id: "foodforward",
      name: "FoodForward SA (Gauteng warehouse)",
      verification: "verified",
      location: "Warehouse H1, Isando Business Park, corner Gewel Street and Hulley Road, Johannesburg",
      distance: "About 35–45 minutes from Glenvista — farther than Steeledale, but a published student-friendly packing session",
      type: "Warehouse tour plus food sorting, picking and packing. No specialised skills required.",
      estimatedHours: "Published volunteer sessions are 2 hours. Not a confirmed 4-hour session.",
      estimatedHoursValue: 2,
      students: "Yes. They host individuals, companies, schools and universities.",
      booking: "Yes. Email info@foodforwardsa.org to book a session.",
      proof: "Not stated that they issue school community-service certificates. Ask for written confirmation of hours when you book.",
      bring: "Confirm with them when booking. Warehouse work usually needs closed shoes.",
      contact: "info@foodforwardsa.org · foodforwardsa.org",
      website: "https://www.foodforwardsa.org/join-foodforward-sas-volunteer-programme/",
      why: "Straightforward packing work with a published 2-hour format and school groups welcome. Best as a backup to add hours if EPIC can only confirm 3 hours.",
      recommended: true,
      planHours: 2,
      planLabel: "FoodForward SA — 2-hour packing session",
    },
    {
      id: "mow",
      name: "Meals on Wheels Community Services (City Deep / Johannesburg South)",
      verification: "needs-confirmation",
      location: "A business listing places MOWCS at Unit 3, Production Park, 83 Heidelberg Road, City Deep. Confirm the current volunteer venue before travelling.",
      distance: "City Deep is about 15–25 minutes from Glenvista via Heidelberg Road, if that site is the correct volunteer location.",
      type: "Possible food preparation, packing or distribution — this is typical of Meals on Wheels work, but current student shifts at City Deep are not published.",
      estimatedHours: "Not confirmed. Do not assume a 4-hour placement exists until they say so.",
      estimatedHoursValue: null,
      students: "MOWCS SA Caregivers have partnered with SOJO to host Johannesburg South learners for community hours. Direct student volunteering at City Deep is not confirmed on a current public page.",
      booking: "Yes. Contact the organisation first. Do not arrive unannounced.",
      proof: "Not confirmed. Ask whether they can sign off school hours.",
      bring: "Confirm after they accept you.",
      contact: "National site: mow.org.za. Directory listing for City Deep: 011 618 6875. Confirm before using this number.",
      website: "https://mow.org.za/",
      why: "It is on the Johannesburg South / Heidelberg Road side, which is practical from Glenvista, and the organisation does feeding work. The City Deep student-hours offer still needs a phone call.",
      recommended: false,
      planHours: null,
      planLabel: "Meals on Wheels — City Deep (only if confirmed)",
    },
  ];

  const defaultState = () => ({
    targetHours: TARGET_DEFAULT,
    entries: structuredClone(INITIAL_ENTRIES),
    calendarMonth: new Date().toISOString().slice(0, 7),
    opportunityFilter: "all",
  });

  let state = loadState();
  let modal = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      if (!parsed.entries || !Array.isArray(parsed.entries)) return defaultState();
      return {
        targetHours: Number(parsed.targetHours) || TARGET_DEFAULT,
        entries: migrateEntries(parsed.entries),
        calendarMonth: parsed.calendarMonth || new Date().toISOString().slice(0, 7),
        opportunityFilter: parsed.opportunityFilter || "all",
      };
    } catch {
      return defaultState();
    }
  }

  function migrateEntries(entries) {
    const ids = new Set(entries.map((e) => e.id));
    const extras = INITIAL_ENTRIES.filter((e) => e.placeholder && !ids.has(e.id));
    return extras.length ? entries.concat(structuredClone(extras)) : entries;
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      targetHours: state.targetHours,
      entries: state.entries,
      calendarMonth: state.calendarMonth,
      opportunityFilter: state.opportunityFilter,
    }));
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function hoursOf(entry) {
    const n = Number(entry.hours);
    return Number.isFinite(n) && n > 0 ? n : 0;
  }

  function isFilled(entry) {
    return Boolean(entry.organisation && hoursOf(entry) > 0);
  }

  function isCompleted(entry) {
    return isFilled(entry) && (entry.status === "completed" || (entry.fromFile && entry.status !== "planned" && entry.status !== "needs-confirmation"));
  }

  function totals() {
    const completed = state.entries
      .filter((e) => e.status === "completed" || (e.fromFile && isFilled(e) && e.status !== "planned" && e.status !== "needs-confirmation"))
      .reduce((sum, e) => sum + hoursOf(e), 0);
    const fromFile = state.entries
      .filter((e) => e.fromFile && isFilled(e))
      .reduce((sum, e) => sum + hoursOf(e), 0);
    const planned = state.entries
      .filter((e) => e.status === "planned" || e.status === "needs-confirmation")
      .reduce((sum, e) => sum + hoursOf(e), 0);
    const target = Number(state.targetHours) || TARGET_DEFAULT;
    const remaining = Math.max(0, round1(target - completed));
    const overall = round1(completed + planned);
    return {
      completed: round1(completed),
      fromFile: round1(fromFile),
      planned: round1(planned),
      remaining,
      target,
      overall,
    };
  }

  function round1(n) {
    return Math.round(n * 10) / 10;
  }

  function formatHours(n) {
    if (!n) return "0 hrs";
    return n === 1 ? "1 hr" : `${n} hrs`;
  }

  function progressBlocks(t) {
    const done = Math.round((t.completed / t.target) * 10);
    const plan = Math.round((t.planned / t.target) * 10);
    let filled = 0;
    let out = "";
    for (let i = 0; i < 10; i += 1) {
      if (filled < done) {
        out += "█";
        filled += 1;
      } else if (filled < done + plan && filled < 10) {
        out += "▓";
        filled += 1;
      } else {
        out += "░";
      }
    }
    return out;
  }

  function uid(prefix) {
    return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  }

  function render() {
    const t = totals();
    const app = document.getElementById("app");
    app.innerHTML = `
      ${renderTopbar()}
      <main id="main">
        <div class="wrap">
          ${renderHero(t)}
          ${renderPlan(t)}
          ${renderSchedule(t)}
          ${renderOpportunities()}
          <div class="accuracy">
            <h3>Accuracy notes</h3>
            Saranya, completed hours here are only the four activities you listed (6 hours), plus anything you later add from your file or mark completed. Dates, certificates and extra activities were not invented. Nearby opportunities use current public information; anything unverified is marked <strong>Needs confirmation</strong>. Remaining target starts at 4 hours toward a 10-hour total, and updates if you add more completed hours.
          </div>
        </div>
      </main>
      <footer>
        <div class="wrap"><span class="sig">Saranya</span>Community Service Tracker · saved in this browser only · Glenvista, Johannesburg South</div>
      </footer>
      ${modal ? renderModal() : ""}
    `;
    bind();
  }

  function renderTopbar() {
    return `
      <header class="topbar">
        <div class="wrap topbar-inner">
          <div class="brand">
            <div class="logo" aria-hidden="true"><span>S</span></div>
            <div>
              <h1><em>Saranya’s</em> Community Service Tracker</h1>
              <p>School hours · Glenvista, Johannesburg</p>
            </div>
          </div>
          <div class="actions">
            <button class="btn btn-file" data-action="add-file">${ICONS.file} Add Hours From My File</button>
            <button class="btn btn-primary" data-action="add">${ICONS.plus} Add Community Service</button>
          </div>
        </div>
      </header>
    `;
  }

  function renderHero(t) {
    const fileLabel = t.fromFile > 0 ? formatHours(t.fromFile) : "Not yet added";
    const donePct = Math.min(100, (t.completed / t.target) * 100);
    const planPct = Math.min(100 - donePct, (t.planned / t.target) * 100);
    const bannerOk = t.remaining === 0;
    return `
      <section class="hero">
        <div class="hero-card">
        <span class="kicker">Made for Saranya</span>
        <h2>Hello, <span class="script">Saranya</span> — here’s your service story so far.</h2>
        <p class="hero-lead">You have <strong>${formatHours(t.completed)} completed</strong>. Additional hours from your missing file are waiting to be added. For now the remaining target is <strong>${formatHours(t.remaining)}</strong> toward a ${t.target}-hour total.</p>
        </div>
        <div class="stats">
          <article class="stat completed"><div class="label">Completed</div><div class="value">${formatHours(t.completed)}</div><div class="hint">Known hours only</div></article>
          <article class="stat file"><div class="label">Additional hours from file</div><div class="value" style="font-size:${t.fromFile ? "2.05rem" : "1.25rem"}">${fileLabel}</div><div class="hint">Add when you have the document</div></article>
          <article class="stat remaining"><div class="label">Remaining target</div><div class="value">${formatHours(t.remaining)}</div><div class="hint">Toward ${t.target} hours</div></article>
          <article class="stat planned"><div class="label">Planned</div><div class="value">${formatHours(t.planned)}</div><div class="hint">Not completed yet</div></article>
          <article class="stat total"><div class="label">Overall total</div><div class="value">${t.overall} / ${t.target}</div><div class="hint">Completed + planned</div></article>
        </div>
        <div class="progress-card">
          <div class="progress-head">
            <div>
              <h3>Progress to ${t.target} hours</h3>
              <div class="progress-meta">${formatHours(t.completed)} completed · ${formatHours(t.planned)} planned · ${formatHours(t.remaining)} still needed</div>
            </div>
            <label class="target-edit">Target
              <input type="number" min="1" step="0.5" value="${t.target}" data-field="target" />
              hrs
            </label>
          </div>
          <div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="${t.target}" aria-valuenow="${t.completed}">
            <div class="bar-seg done" style="width:${donePct}%"></div>
            <div class="bar-seg plan" style="width:${planPct}%"></div>
          </div>
          <div class="bar-label">${progressBlocks(t)} ${t.completed} / ${t.target} hours</div>
          <div class="legend">
            <span><i class="dot green"></i>Completed</span>
            <span><i class="dot yellow"></i>Planned</span>
            <span><i class="dot blue"></i>To be added from file</span>
            <span><i class="dot grey"></i>Needs confirmation</span>
          </div>
        </div>
        <div class="banner ${bannerOk ? "ok" : ""}">
          <div>
            <strong>${bannerOk ? "Target met with completed hours." : `Still needed: ${formatHours(t.remaining)}`}</strong>
            <p>${t.fromFile ? `Your file has added ${formatHours(t.fromFile)} so far.` : "Your missing file has not been added yet — those hours will raise your completed total automatically."} Planned hours help you see a path, but they do not count as completed.</p>
          </div>
        </div>
      </section>
    `;
  }

  function renderPlan(t) {
    return `
      <section class="section" id="plan">
        <div class="section-head">
          <div>
            <h2>My Recommended Plan</h2>
            <p class="sub">The simplest legitimate way for you to finish the remaining ${formatHours(t.remaining)} — one nearby organisation first.</p>
          </div>
        </div>
        <div class="plan-layout">
          <div class="panel yellow">
            <div class="panel-title"><h3>Easiest path: stay with EPIC Foundation</h3><span class="hours-pill">Aim: 4 hrs</span></div>
            <p style="margin:0 0 .4rem;color:var(--ink-soft);font-size:.95rem;">They are in Steeledale, advertise school community-service hours, and run Saturday packing/sorting from 09:00–12:00. That session is <strong>3 hours</strong>, not a confirmed 4-hour slot.</p>
            <div class="step">
              <div class="num">1</div>
              <div>
                <h4>Book EPIC Foundation, Steeledale</h4>
                <p>Download the volunteer form, email it to info@epicfoundation.org.za, and call Alta McMaster on 082 940 6230. Ask for a Saturday 09:00–12:00 packing/sorting session <em>and</em> whether they can allocate the extra 1 hour (same day or a weekday morning).</p>
              </div>
              <button class="btn btn-gold btn-small" data-action="add-plan" data-org="epic" data-hours="3">Add 3 hrs to plan</button>
            </div>
            <div class="step">
              <div class="num">2</div>
              <div>
                <h4>Ask them to cover the 4th hour</h4>
                <p>Their form also lists weekday mornings 09:00–12:00. The extra hour is <span class="badge needs-confirmation">Needs confirmation</span> until EPIC agrees. If they can do all 4 hours in one visit, use that — do not overcomplicate it.</p>
              </div>
              <button class="btn btn-ghost btn-small" data-action="add-plan" data-org="epic-extra" data-hours="1">Add 1 hr (unconfirmed)</button>
            </div>
            <div class="step">
              <div class="num">3</div>
              <div>
                <h4>Only if EPIC cannot add the extra hour</h4>
                <p>Backup A: a second Saturday at EPIC (another 3 hours — more than you need, but one organisation). Backup B: FoodForward SA’s published 2-hour packing session in Isando.</p>
              </div>
              <button class="btn btn-ghost btn-small" data-action="add-plan" data-org="foodforward" data-hours="2">Add FoodForward 2 hrs</button>
            </div>
            <div class="combo">
              <div class="combo-card alt">EPIC Saturday 3 hrs</div>
              <span class="plus">+</span>
              <div class="combo-card">Ask EPIC for 1 extra hr</div>
              <span class="plus">=</span>
              <div class="combo-card">4 hrs at one place</div>
            </div>
            <p style="margin:.8rem 0 0;font-size:.85rem;color:var(--muted);">Do not add these to Planned until you are ready. Planned currently starts at ${formatHours(t.planned)}.</p>
          </div>
          <aside class="note">
            <h3>Do this week, Saranya</h3>
            <ol>
              <li>Call EPIC: 082 940 6230</li>
              <li>Send the volunteer form to info@epicfoundation.org.za</li>
              <li>Ask: “I need 4 school community-service hours. Can I do Saturday 09:00–12:00 plus 1 extra hour, and receive written proof?”</li>
              <li>When they confirm, add the session here as Planned, then mark Completed after the day.</li>
            </ol>
            <a href="https://www.epicfoundation.org.za/images/info/EPIC-Foundation-Volunteer-Application-Form-2025.pdf" target="_blank" rel="noopener">Open EPIC volunteer form</a>
          </aside>
        </div>
      </section>
    `;
  }

  function renderSchedule(t) {
    const completed = state.entries.filter((e) => e.status === "completed" && !e.fromFile);
    const fromFile = state.entries.filter((e) => e.fromFile || e.status === "from-file");
    const planned = state.entries.filter((e) => e.status === "planned" || e.status === "needs-confirmation");
    return `
      <section class="section" id="schedule">
        <div class="section-head">
          <div>
            <h2>Schedule</h2>
            <p class="sub">Green = completed · Blue = from your file · Yellow = planned · Grey = needs confirmation. No dates were invented.</p>
          </div>
        </div>
        <div class="grid-3">
          <div class="panel green">
            <div class="panel-title"><h3>Completed</h3><span class="hours-pill">${formatHours(completed.reduce((s, e) => s + hoursOf(e), 0))}</span></div>
            ${completed.map(renderEntryCard).join("") || `<p class="empty">No completed hours yet.</p>`}
          </div>
          <div class="panel blue">
            <div class="panel-title"><h3>Additional Completed Hours — To Be Added From My File</h3><span class="hours-pill">${t.fromFile ? formatHours(t.fromFile) : "Not yet added"}</span></div>
            <p class="empty" style="margin-top:0">Placeholders only. Fill these in from your document — do not guess.</p>
            ${fromFile.map(renderEntryCard).join("")}
            <button class="btn btn-file btn-small" data-action="add-file">${ICONS.plus} Add another from file</button>
          </div>
          <div class="panel yellow">
            <div class="panel-title"><h3>Planned</h3><span class="hours-pill">${formatHours(t.planned)}</span></div>
            ${planned.map(renderEntryCard).join("")}
          </div>
        </div>
        <div class="grid-2" style="margin-top:.9rem">
          ${renderCalendar()}
          <div class="panel">
            <div class="panel-title"><h3>Unscheduled entries</h3></div>
            <p class="empty" style="margin-top:0">These have hours but no date yet, so they are not placed on the calendar.</p>
            <ul class="unscheduled">
              ${state.entries.filter((e) => isFilled(e) && !e.date).map((e) => `<li><strong>${escapeHtml(e.organisation)}</strong> — ${formatHours(hoursOf(e))} · ${statusLabel(e)}</li>`).join("") || "<li>None</li>"}
            </ul>
          </div>
        </div>
      </section>
    `;
  }

  function statusLabel(entry) {
    if (entry.placeholder && !isFilled(entry)) return "To be added from file";
    if (entry.fromFile && isFilled(entry) && entry.status === "completed") return "Completed · from file";
    const map = {
      completed: "Completed",
      planned: "Planned",
      "from-file": "To be added from file",
      "needs-confirmation": "Needs confirmation",
    };
    return map[entry.status] || entry.status;
  }

  function statusClass(entry) {
    if (entry.placeholder && !isFilled(entry)) return "from-file";
    if (entry.status === "needs-confirmation") return "needs-confirmation";
    if (entry.status === "planned") return "planned";
    if (entry.fromFile && (!isFilled(entry) || entry.status === "from-file")) return "from-file";
    if (entry.fromFile) return "from-file";
    return entry.status;
  }

  function renderEntryCard(entry) {
    const filled = isFilled(entry);
    const title = entry.organisation || (entry.status === "planned" ? "Recommended local opportunity" : "Unknown");
    const hours = filled ? formatHours(hoursOf(entry)) : "___ hrs";
    const date = entry.date ? formatDate(entry.date) : "No date recorded";
    const activity = entry.activity || (entry.placeholder ? "Activity from your file" : "Activity not specified");
    return `
      <article class="entry" data-action="edit" data-id="${entry.id}">
        <div class="entry-top">
          <div>
            <h4>${escapeHtml(title)}</h4>
            <div class="meta">${escapeHtml(activity)} · ${escapeHtml(date)}${!filled ? " · Click to fill in" : ""}</div>
            <span class="badge ${statusClass(entry)}">${statusLabel(entry)}</span>
            ${entry.proof ? `<span class="badge completed">Proof noted</span>` : entry.lockedCore ? `<span class="badge needs-confirmation">No certificate on file</span>` : ""}
          </div>
          <div class="hours-chip">${hours}</div>
        </div>
      </article>
    `;
  }

  function formatDate(iso) {
    if (!iso) return "";
    const [y, m, d] = iso.split("-").map(Number);
    return new Date(y, m - 1, d).toLocaleDateString("en-ZA", { day: "numeric", month: "short", year: "numeric" });
  }

  function renderCalendar() {
    const [year, month] = state.calendarMonth.split("-").map(Number);
    const first = new Date(year, month - 1, 1);
    const startDay = first.getDay();
    const daysInMonth = new Date(year, month, 0).getDate();
    const prevDays = new Date(year, month - 1, 0).getDate();
    const title = first.toLocaleDateString("en-ZA", { month: "long", year: "numeric" });
    const byDate = {};
    state.entries.forEach((e) => {
      if (!e.date || !isFilled(e)) return;
      (byDate[e.date] ||= []).push(e);
    });
    let cells = "";
    for (let i = 0; i < 42; i += 1) {
      const dayNum = i - startDay + 1;
      let dateStr;
      let inMonth = true;
      let label;
      if (dayNum < 1) {
        label = prevDays + dayNum;
        inMonth = false;
        dateStr = isoDate(year, month - 1, label);
      } else if (dayNum > daysInMonth) {
        label = dayNum - daysInMonth;
        inMonth = false;
        dateStr = isoDate(year, month + 1, label);
      } else {
        label = dayNum;
        dateStr = isoDate(year, month, label);
      }
      const today = new Date().toISOString().slice(0, 10) === dateStr;
      const items = byDate[dateStr] || [];
      cells += `<div class="cal-day ${inMonth ? "" : "out"} ${today ? "today" : ""}"><div class="n">${label}</div>${items.map((e) => `<span class="chip-mini ${statusClass(e)}">${escapeHtml((e.organisation || "Entry").split("–")[0].split("(")[0].trim().slice(0, 18))}</span>`).join("")}</div>`;
    }
    const dow = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => `<div class="cal-dow">${d}</div>`).join("");
    return `
      <div class="panel">
        <div class="cal-nav">
          <button class="btn btn-ghost btn-small" data-action="cal-prev">‹</button>
          <h3 style="margin:0;font-family:var(--display)">${title}</h3>
          <button class="btn btn-ghost btn-small" data-action="cal-next">›</button>
        </div>
        <div class="cal-grid">${dow}${cells}</div>
      </div>
    `;
  }

  function isoDate(year, month, day) {
    const dt = new Date(year, month - 1, day);
    const y = dt.getFullYear();
    const m = String(dt.getMonth() + 1).padStart(2, "0");
    const d = String(dt.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function renderOpportunities() {
    const filter = state.opportunityFilter;
    const list = OPPORTUNITIES.filter((o) => filter === "all" || o.verification === filter);
    return `
      <section class="section" id="opportunities">
        <div class="section-head">
          <div>
            <h2>Nearby Community Service Opportunities</h2>
            <p class="sub">From Glenvista. Verified facts only — student access, hours and certificates are labelled honestly.</p>
          </div>
          <div class="filters">
            <button class="chip-btn ${filter === "all" ? "active" : ""}" data-action="filter" data-filter="all">All</button>
            <button class="chip-btn ${filter === "verified" ? "active" : ""}" data-action="filter" data-filter="verified">Verified</button>
            <button class="chip-btn ${filter === "needs-confirmation" ? "active" : ""}" data-action="filter" data-filter="needs-confirmation">Needs confirmation</button>
          </div>
        </div>
        <div class="org-grid">
          ${list.map(renderOrg).join("")}
        </div>
      </section>
    `;
  }

  function renderOrg(org) {
    const hoursBtn = org.planHours
      ? `<button class="btn btn-gold btn-small" data-action="add-plan" data-org="${org.id}" data-hours="${org.planHours}">Add ${org.planHours} hrs to plan</button>`
      : `<button class="btn btn-ghost btn-small" data-action="add-from-org" data-org="${org.id}">Add as planned (hours blank)</button>`;
    return `
      <article class="org-card ${org.verification}">
        <div>
          <span class="badge ${org.verification}">${org.verification === "verified" ? "Verified" : "Needs confirmation"}</span>
          ${org.recommended ? `<span class="badge planned">Good first option</span>` : ""}
          <h3>${escapeHtml(org.name)}</h3>
          <div class="loc">${ICONS.pin} ${escapeHtml(org.distance)}</div>
          <p style="margin:.2rem 0 .6rem">${escapeHtml(org.location)}</p>
          <div class="facts">
            <div class="fact"><b>Type of volunteering</b>${escapeHtml(org.type)}</div>
            <div class="fact"><b>Estimated hours available</b>${escapeHtml(org.estimatedHours)}</div>
            <div class="fact"><b>Students can participate?</b>${escapeHtml(org.students)}</div>
            <div class="fact"><b>Advance booking required?</b>${escapeHtml(org.booking)}</div>
            <div class="fact"><b>Proof / sign-off of hours</b>${escapeHtml(org.proof)}</div>
            <div class="fact"><b>What to bring</b>${escapeHtml(org.bring)}</div>
          </div>
          <div class="why"><strong>Why this is a good/easy option:</strong> ${escapeHtml(org.why)}</div>
        </div>
        <div>
          <div class="contact-box">
            <b>Contact</b>
            <p>${escapeHtml(org.contact)}</p>
            <p><a href="${escapeHtml(org.website)}" target="_blank" rel="noopener">${escapeHtml(org.website)}</a></p>
            ${org.formUrl ? `<p><a href="${escapeHtml(org.formUrl)}" target="_blank" rel="noopener">Volunteer application form</a></p>` : ""}
          </div>
          <div class="org-actions">${hoursBtn}</div>
        </div>
      </article>
    `;
  }

  function renderModal() {
    const e = modal.entry;
    const isFile = modal.mode === "file" || e.fromFile;
    const title = modal.mode === "edit" ? "Edit activity" : isFile ? "Add hours from my file" : "Add community service";
    const help = isFile
      ? "Copy the details from your document. Leave anything blank if it is not in the file. Hours will count toward your completed total once entered."
      : "Add a completed, planned, or still-to-confirm activity. Do not invent hours or dates.";
    return `
      <div class="overlay">
        <div class="modal" role="dialog" aria-modal="true">
          <h3>${title}</h3>
          <p class="help">${help}</p>
          <form id="entry-form" class="form-grid">
            <div class="field full"><label>Organisation</label><input name="organisation" required value="${escapeHtml(e.organisation)}" placeholder="e.g. EPIC Foundation" ${e.lockedCore ? "readonly" : ""} /></div>
            <div class="field"><label>Activity</label><input name="activity" value="${escapeHtml(e.activity)}" placeholder="Packing, sorting, community service…" /></div>
            <div class="field"><label>Date</label><input name="date" type="date" value="${escapeHtml(e.date)}" /></div>
            <div class="field"><label>Hours</label><input name="hours" type="number" min="0" step="0.5" value="${escapeHtml(e.hours)}" placeholder="e.g. 2" ${e.lockedCore ? "readonly" : isFile ? "" : "required"} /></div>
            <div class="field"><label>Location</label><input name="location" value="${escapeHtml(e.location)}" placeholder="Suburb or venue" /></div>
            <div class="field"><label>Contact person</label><input name="contactPerson" value="${escapeHtml(e.contactPerson)}" /></div>
            <div class="field full"><label>Proof / certificate</label><input name="proof" value="${escapeHtml(e.proof)}" placeholder="Certificate name, letter, or where the proof is kept" /></div>
            <div class="field full"><label>Notes</label><textarea name="notes" placeholder="Anything else you want to remember">${escapeHtml(e.notes)}</textarea></div>
            <div class="field full">
              <label>Status</label>
              <select name="status">
                <option value="completed" ${e.status === "completed" ? "selected" : ""}>Completed</option>
                <option value="planned" ${e.status === "planned" ? "selected" : ""}>Planned</option>
                <option value="needs-confirmation" ${e.status === "needs-confirmation" ? "selected" : ""}>Needs confirmation</option>
                <option value="from-file" ${e.status === "from-file" ? "selected" : ""}>To be added from file</option>
              </select>
            </div>
            <div class="modal-actions full" style="grid-column:1/-1">
              <div>
                ${modal.mode === "edit" && !e.lockedCore ? `<button type="button" class="btn btn-danger btn-small" data-action="delete" data-id="${e.id}">Delete</button>` : ""}
              </div>
              <div style="display:flex;gap:.45rem">
                <button type="button" class="btn btn-ghost" data-action="close-modal">Cancel</button>
                <button type="submit" class="btn btn-primary">Save</button>
              </div>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  function blankEntry(overrides = {}) {
    return {
      id: uid("entry"),
      organisation: "",
      activity: "",
      date: "",
      hours: "",
      location: "",
      contactPerson: "",
      proof: "",
      notes: "",
      status: "completed",
      fromFile: false,
      placeholder: false,
      ...overrides,
    };
  }

  function openModal(mode, entry) {
    modal = { mode, entry: { ...entry } };
    render();
    const first = document.querySelector("#entry-form input[name='organisation']");
    if (first) first.focus();
  }

  function closeModal() {
    modal = null;
    render();
  }

  function bind() {
    document.querySelectorAll("[data-action]").forEach((el) => {
      el.addEventListener("click", onAction);
    });
    const target = document.querySelector("[data-field='target']");
    if (target) {
      target.addEventListener("change", () => {
        const value = Number(target.value);
        if (value > 0) {
          state.targetHours = value;
          saveState();
          render();
        }
      });
    }
    const form = document.getElementById("entry-form");
    if (form) form.addEventListener("submit", onSave);
    const overlay = document.querySelector(".overlay");
    if (overlay) {
      overlay.addEventListener("click", (event) => {
        if (event.target === overlay) closeModal();
      });
    }
    document.removeEventListener("keydown", onKey);
    if (modal) document.addEventListener("keydown", onKey);
  }

  function onKey(event) {
    if (event.key === "Escape") closeModal();
  }

  function onAction(event) {
    const el = event.currentTarget;
    const action = el.dataset.action;
    if (action === "add") {
      openModal("add", blankEntry({ status: "completed" }));
    } else if (action === "add-file") {
      const empty = state.entries.find((e) => e.fromFile && e.placeholder && !isFilled(e));
      if (empty) openModal("file", { ...empty, status: "completed" });
      else openModal("file", blankEntry({ fromFile: true, status: "completed", placeholder: false }));
    } else if (action === "edit") {
      const entry = state.entries.find((e) => e.id === el.dataset.id);
      if (entry) openModal("edit", entry);
    } else if (action === "close-modal") {
      closeModal();
    } else if (action === "delete") {
      if (confirm("Delete this activity? This cannot be undone.")) {
        state.entries = state.entries.filter((e) => e.id !== el.dataset.id);
        saveState();
        closeModal();
      }
    } else if (action === "filter") {
      state.opportunityFilter = el.dataset.filter;
      saveState();
      render();
    } else if (action === "cal-prev" || action === "cal-next") {
      const [y, m] = state.calendarMonth.split("-").map(Number);
      const dt = new Date(y, m - 1 + (action === "cal-next" ? 1 : -1), 1);
      state.calendarMonth = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}`;
      saveState();
      render();
    } else if (action === "add-plan") {
      addPlan(el.dataset.org, Number(el.dataset.hours));
    } else if (action === "add-from-org") {
      const org = OPPORTUNITIES.find((o) => o.id === el.dataset.org);
      if (!org) return;
      openModal("add", blankEntry({
        organisation: org.name,
        activity: org.type.split(".")[0],
        location: org.location,
        contactPerson: org.contact,
        status: "needs-confirmation",
        notes: `Added from Nearby Opportunities. Hours and student placement still need confirmation. ${org.website}`,
      }));
    }
  }

  function addPlan(orgId, hours) {
    const presets = {
      epic: {
        organisation: "EPIC Foundation",
        activity: "Saturday packing / sorting at Steeledale office (09:00–12:00)",
        hours: 3,
        location: "Supreme Industrial Park, Steeledale",
        contactPerson: "Alta McMaster, 082 940 6230, info@epicfoundation.org.za",
        status: "planned",
        notes: "Published Saturday session is 3 hours. Confirm they will sign off school community-service hours for in-person volunteering. Book before attending; some Saturdays the office is closed.",
      },
      "epic-extra": {
        organisation: "EPIC Foundation",
        activity: "Extra hour to complete remaining target",
        hours: 1,
        location: "Supreme Industrial Park, Steeledale",
        contactPerson: "Alta McMaster, 082 940 6230",
        status: "needs-confirmation",
        notes: "Not a published 4-hour session. Ask EPIC whether a weekday morning or extra hour can be signed off.",
      },
      foodforward: {
        organisation: "FoodForward SA",
        activity: "Warehouse food sorting and packing session",
        hours: 2,
        location: "Warehouse H1, Isando Business Park",
        contactPerson: "info@foodforwardsa.org",
        status: "planned",
        notes: "Published session length is 2 hours. Ask for written confirmation of hours for school records when booking.",
      },
    };
    const preset = presets[orgId];
    if (!preset) return;
    const already = state.entries.some((e) => e.organisation === preset.organisation && e.activity === preset.activity && hoursOf(e) === hours);
    if (already) {
      alert("That planned activity is already on your schedule.");
      return;
    }
    const slot = state.entries.find((e) => e.status === "planned" && e.placeholder && !isFilled(e));
    if (slot) {
      Object.assign(slot, preset, { id: slot.id, placeholder: false, fromFile: false });
    } else {
      state.entries.push(blankEntry(preset));
    }
    saveState();
    render();
    document.getElementById("schedule").scrollIntoView({ behavior: "smooth" });
  }

  function onSave(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const hours = data.hours === "" ? "" : Number(data.hours);
    const updated = {
      ...modal.entry,
      organisation: data.organisation.trim(),
      activity: data.activity.trim(),
      date: data.date,
      hours,
      location: data.location.trim(),
      contactPerson: data.contactPerson.trim(),
      proof: data.proof.trim(),
      notes: data.notes.trim(),
      status: data.status,
      fromFile: modal.mode === "file" || modal.entry.fromFile || data.status === "from-file",
      placeholder: false,
    };
    if (updated.fromFile && hoursOf(updated) > 0 && updated.status === "from-file") {
      updated.status = "completed";
    }
    const idx = state.entries.findIndex((e) => e.id === updated.id);
    if (idx >= 0) state.entries[idx] = updated;
    else state.entries.push(updated);
    saveState();
    closeModal();
  }

  render();
})();
