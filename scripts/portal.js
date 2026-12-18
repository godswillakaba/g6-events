/* G6 Events - portal.js (client portal)
   1. Sign-in check   2. Sidebar and top bar   3. Demo data   4. One function per page
   Needs scripts/main.js loaded first (it provides SERVICES and PACKAGES). */
(function () {
  "use strict";
  const user = JSON.parse(localStorage.getItem("g6_user") || "null");
  if (!user) { window.location.replace("login.html"); return; }

  const page = document.body.dataset.page;
  const $ = (s, r = document) => r.querySelector(s);
  const fmt = n => "GH₵ " + Number(n).toLocaleString("en-US");
  const day = (iso, o) => new Date(iso + "T00:00:00Z").toLocaleDateString("en-US", Object.assign({ timeZone: "UTC" }, o));
  const dShort = iso => day(iso, { month: "short", day: "2-digit", year: "numeric" });
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pill = s => `<span class="pill ${s.replace(/\s+/g, "-")}">${s}</span>`;
  const first = user.name.split(" ")[0];
  const read = (k, d) => JSON.parse(localStorage.getItem(k) || d);

  function toast(msg) {
    const t = document.createElement("div");
    t.className = "toast"; t.textContent = msg; document.body.appendChild(t);
    setTimeout(() => t.remove(), 2600);
  }

  /* ---------- 2. Sidebar and top bar ---------- */
  const NAV = [ 
  ["dashboard", "client-dashboard.html", "Dashboard", "bx bx-grid-alt"],
  ["book", "book-event.html", "Book an Event", "bx bx-calendar-plus"],
  ["events", "my-events.html", "My Events", "bx bx-calendar-event"],
  ["quotations", "quotations.html", "Quotations", "bx bx-file"],
  ["payments", "payments.html", "Payments", "bx bx-wallet"],
  ["notifications", "#", "Notifications", "bx bx-bell"],
  ["home", "index.html", "Home", "bx bx-home-alt"]
  ];



  // ["book", "book-event.html", "Book an Event", "✚"],
  // ["events", "my-events.html", "My Events", "▣"],
  // ["quotations", "quotations.html", "Quotations", "❐"],
  // ["payments", "payments.html", "Payments", "▭"],
  // ["notifications", "#", "Notifications", "◈"],
  // ["profile", "#", "My Profile", "☺"]];
  $("#sidebar").innerHTML = `<a class="logo" href="index.html">G<span>6</span> EVENTS</a>
    <nav class="side-nav">${NAV.map(n => `<a href="${n[1]}" class="${n[0] === page ? "active" : ""}" ${n[1] === "#" ? 'data-soon="1"' : ""}><span class="ico"><i class="${n[3]}"></i></span>${n[2]}</a>`).join("")}</nav>
    <a class="side-link logout" href="#" id="logout"><span class="ico">⇦</span>Log out</a>`;
  $("#topbar").innerHTML = `<button class="menu-btn" id="menu" aria-label="Menu">☰</button><h1 class="top-title">${document.body.dataset.title}</h1>
    <input class="top-search" type="search" placeholder="Search events, quotations..." aria-label="Search"><span class="grow"></span>
    <div class="user"><span class="avatar">${esc(user.name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase())}</span><div><strong>${esc(user.name)}</strong><small>Client</small></div></div>`;
  $("#menu").onclick = () => $("#sidebar").classList.toggle("open");
  $("#logout").onclick = e => { e.preventDefault(); localStorage.removeItem("g6_user"); window.location.href = "login.html"; };
  document.querySelectorAll("[data-soon]").forEach(a => a.addEventListener("click", e => { e.preventDefault(); toast("This page is coming soon."); }));

  /* ---------- 3. Demo data (the real system reads this from the database) ---------- */
  // const EVENTS = [
  //   { id: "G6-2045", name: "Mensah–Owusu Wedding Reception", type: "Wedding", date: "2025-10-24", status: "confirmed", level: "Platinum Package · Wedding Planning", venue: "Kempinski Hotel Gold Coast City, Accra" },
  //   { id: "G6-2102", name: "Accra Tech Summit Afterparty", type: "Corporate Event", date: "2025-11-12", status: "in progress", level: "Corporate Mixology Service", venue: "Polo Club, Airport Residential Area" },
  //   { id: "G6-1988", name: "Daniel's 40th Birthday Gala", type: "Birthday", date: "2025-12-05", status: "quoted", level: "Gold Package · Full Hosting", venue: "Private Residence, East Legon" },
  //   { id: "G6-2150", name: "Kwame & Akosua Engagement Party", type: "Private Party", date: "2026-01-20", status: "under review", level: "Custom Event Planning", venue: "Labadi Beach Hotel, Accra" },
  //   { id: "G6-2188", name: "Class of 2025 Graduation Dinner", type: "Graduation", date: "2025-06-15", status: "pending", level: "Catering & Decor Package", venue: "University of Ghana, Legon" },
  //   { id: "G6-2241", name: "Afrobeats Night Concert Series", type: "Concert & Entertainment", date: "2025-01-04", status: "completed", level: "Platinum Concert Production", venue: "Black Star Square, Accra" },
  //   { id: "G6-2260", name: "Osei Family Reunion", type: "Private Party", date: "2026-03-14", status: "pending", level: "Silver Package", venue: "Aburi Gardens" },
  //   { id: "G6-1875", name: "Annual Staff Awards Night", type: "Corporate Event", date: "2024-12-14", status: "completed", level: "Gold Package · Corporate", venue: "Movenpick Hotel, Accra" }
  // ];
  // 


    /* ---------- 3. Client booking data ---------- */
  const ALL = read("g6_bookings", "[]").filter(
    booking => booking.clientEmail === user.email
  );
    





  // const QUOTES = [
  //   { ref: "G6-Q-205", event: "Daniel's 40th Birthday Gala", issued: "2024-06-05", amount: 8500, valid: "2024-06-20", status: "pending",
  //     items: [["Venue Decoration", "Premium floral arrangements, stage lighting, and themed backdrop.", 1, 2500], ["Premium Catering", "3-course buffet meal, local and international options.", 80, 45],
  //       ["Sound & Professional Lighting", "High-fidelity sound system and dance floor party lights.", 1, 1200], ["Event Coordination & Photography", "On-site lead coordinator + 6 hours professional coverage.", 1, 1200]] },
  //   { ref: "G6-Q-118", event: "Accra Tech Summit Afterparty", issued: "2024-05-28", amount: 4200, valid: "2024-06-12", status: "under review" },
  //   { ref: "G6-Q-092", event: "Mensah–Owusu Wedding Reception", issued: "2024-05-15", amount: 15000, valid: "2024-05-30", status: "accepted" },
  //   { ref: "G6-Q-075", event: "Kente Gala Dinner", issued: "2024-05-02", amount: 6800, valid: "2024-05-17", status: "expired" },
  //   { ref: "G6-Q-041", event: "Graduation Ceremony Reception", issued: "2024-04-20", amount: 3200, valid: "2024-05-05", status: "accepted" }
  // ];


  const QUOTES = read("g6_quotations", "[]").filter(
    q => q.clientEmail === user.email
  );

  const qStatus = q => q.status;

  const awaiting = () =>
    QUOTES.filter(q =>
      ["pending", "under review"].includes(qStatus(q))
    ).length;
  // const qDone = read("g6_quote_status", "{}");
  // const qStatus = q => qDone[q.ref] || q.status;
  // const awaiting = () => QUOTES.filter(q => ["pending", "under review"].includes(qStatus(q))).length;

  // const stat = (icon, tag, tagClass, label, value) =>
  //   `<div class="stat"><div class="top">
  //   <span class="sq">${icon}</span>
  //   <span class="tag ${tagClass}">${tag}</span>
  //   </div><small>${label}</small><strong>${value}</strong></div>`;

      const stat = (icon, tag, tagClass, label, value, cardClass = "") =>
        `<div class="stat ${cardClass}">
          <div class="top">
            <span class="sq">${icon}</span>
            <span class="tag ${tagClass}">${tag}</span>
          </div>
          <small>${label}</small>
          <strong>${value}</strong>
        </div>`;



  /* ---------- 4. Pages ---------- */
  // function dashboard() {
  //   const open = ALL.filter(e => e.status !== "completed").sort((a, b) => a.date.localeCompare(b.date));
  //   $("#welcome-title").textContent = `Welcome back, ${first}`;
  //   $("#welcome-text").textContent = `You have ${open.length} upcoming events and ${awaiting()} quotations awaiting your review. Let's make your next celebration unforgettable.`;
  //   $("#stats").innerHTML = stat("▣", "+2 this month", "", "Total bookings", ALL.length) + stat("⌛", "Upcoming", "", "Upcoming events", open.length)
  //     + stat("❐", "Action needed", "warn", "Pending requests", ALL.filter(e => ["pending", "under review"].includes(e.status)).length)
  //     + stat("₵", "Overdue", "bad", "Outstanding payments", fmt(4500));
  //   $("#upcoming").innerHTML = open.slice(0, 3).map(e => `<div class="row-item"><div class="datebox"><div><b>${day(e.date, { day: "2-digit" })}</b><small>${day(e.date, { month: "short" }).toUpperCase()}</small></div></div>
  //     <div class="info"><strong>${esc(e.name)}</strong><span class="sub">${esc(e.venue || "Venue to be confirmed")}</span><br><span class="lvl">${esc(e.level)}</span></div>${pill(e.status)}</div>`).join("");
  //   $("#quote-list").innerHTML = QUOTES.slice(0, 3).map(q => `<div class="q-item"><div class="l1"><span>${q.ref}</span><span>${fmt(q.amount)}</span></div><div class="l2">${q.event}</div>${pill(qStatus(q))}</div>`).join("");
  //   $("#activity").innerHTML = [["Booking G6-2045 submitted", "Daniel's 40th Birthday Gala", "2 hours ago"], ["Quotation G6-Q-118 issued", "Accra Tech Summit Afterparty", "Yesterday"],
  //     ["Payment of GH₵ 3,000 received", "Wedding Reception Deposit", "3 days ago"], ["Event coordinator assigned", "Kofi A. for Wedding Reception", "May 28"]]
  //     .map(a => `<div class="tl"><div><strong>${a[0]}</strong><em>${a[1]}</em></div><small>${a[2]}</small></div>`).join("");
  //   $("#payments").innerHTML = [["May 25, 2024", "TXN-90214", "completed", 3000], ["May 12, 2024", "TXN-88452", "pending", 1500]]
  //     .map(p => `<div class="pay"><div><b>${p[0]}</b><em>${p[1]}</em>${pill(p[2])}</div><b>${fmt(p[3])}</b></div>`).join("");
  // }




  /* ---------- 4. Pages ---------- */

function dashboard() {
  const today = new Date().toISOString().slice(0, 10);

  // Only confirmed events with future dates
  const upcoming = ALL.filter(
    e => e.status === "confirmed" && e.date >= today
  ).sort((a, b) => a.date.localeCompare(b.date));

  const pending = ALL.filter(
    e => ["pending", "under review"].includes(e.status)
  );

  $("#welcome-title").textContent = `Welcome back, ${first}`;

  $("#welcome-text").textContent = upcoming.length
    ? `You have ${upcoming.length} upcoming event(s). Let's make your next celebration unforgettable.`
    : "You have no upcoming events yet.";

  const clientPayments = read("g6_payments", "[]").filter(
      p => p.clientEmail === user.email
    );

    const acceptedQuotes = QUOTES.filter(
      q => q.status === "accepted"
    );

    const totalOutstanding = acceptedQuotes.reduce((sum, q) => {
      const paid = clientPayments
        .filter(p => p.quotationRef === q.ref)
        .reduce((total, p) => total + Number(p.amount || 0), 0);

      return sum + Math.max(0, Number(q.amount || 0) - paid);
    }, 0);  

  // $("#stats").innerHTML =
  //   stat("▣", "", "", "Total bookings", ALL.length) +
  //   stat("⌛", "Upcoming", "", "Upcoming events", upcoming.length) +
  //   stat("❐", "Action needed", "warn", "Pending requests", pending.length) +
  //   stat("GHS", "", "", "Outstanding payments", fmt(totalOutstanding), "outstanding-stat");

  $("#stats").innerHTML =
    stat('<i class="bx bx-calendar-check"></i>', "", "", "Total bookings", ALL.length) +
    stat('<i class="bx bx-calendar"></i>', "Upcoming", "", "Upcoming events", upcoming.length) +
    stat('<i class="bx bx-file"></i>', "Action needed", "warn", "Pending requests", pending.length) +
    stat('<i class="bx bx-wallet"></i>', "GHS", "", "Outstanding payments", fmt(totalOutstanding), "outstanding-stat");

  if (upcoming.length === 0) {
    $("#upcoming").innerHTML =
      '<p class="empty-message">You have no upcoming events yet.</p>';
  } else {
    $("#upcoming").innerHTML = upcoming.map(e => `
      <div class="row-item">
        <div class="datebox">
          <div>
            <b>${day(e.date, { day: "2-digit" })}</b>
            <small>${day(e.date, { month: "short" }).toUpperCase()}</small>
          </div>
        </div>

        <div class="info">
          <strong>${esc(e.name)}</strong>
          <span class="sub">${esc(e.venue || "Venue to be confirmed")}</span>
          <br>


          <span class="lvl">${esc(e.level || "Event planning")}</span>


          ${(() => {
            const quote = QUOTES.find(q => q.bookingId === e.id);
            if (!quote) return "";

            const paid = clientPayments
              .filter(p => p.quotationRef === quote.ref)
              .reduce((sum, p) => sum + Number(p.amount || 0), 0);

            const balance = Math.max(0, Number(quote.amount || 0) - paid);

            return balance > 0
              ? `<div class="event-balance">Balance: ${fmt(balance)}</div>`
              : `<div class="event-balance paid">Fully paid</div>`;
          })()}




        </div>

        ${pill(e.status)}
      </div>
    `).join("");
  }

  $("#quote-list").innerHTML = QUOTES.slice(0, 3).map(q => `
    <div class="q-item">
      <div class="l1">
        <span>${q.ref}</span>
        <span>${fmt(q.amount)}</span>
      </div>
      <div class="l2">${q.event}</div>
      ${pill(qStatus(q))}
    </div>
  `).join("");

  $("#activity").innerHTML =
    '<p class="empty-message">No recent booking activity yet.</p>';

  // $("#payments").innerHTML =
  //   '<p class="empty-message">No payment records yet.</p>';

  const recentPayments = clientPayments
    .slice()
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5);

  $("#payments").innerHTML = recentPayments.length
    ? recentPayments.map(p => {
        const quote = QUOTES.find(q => q.ref === p.quotationRef);

        return `
          <div class="payment-activity">
            <div>
              <strong>${esc(quote?.event || "Event Payment")}</strong>
              <small>${esc(p.date)} · ${esc(p.method)}</small>
            </div>
            <strong class="amount-paid">${fmt(p.amount)}</strong>
          </div>
        `;
      }).join("")
    : '<p class="empty-message">No payment records yet.</p>';
  }










  function myEvents() {
    const PER = 6;
    const st = { tab: "all", q: "", status: "all", p: 1 };
    const isPast = e => e.status === "completed";
    $("#c-all").textContent = ALL.length;
    $("#c-upcoming").textContent = ALL.filter(e => !isPast(e)).length;
    $("#c-past").textContent = ALL.filter(isPast).length;
    $("#status").innerHTML = '<option value="all">Status: All</option>' + [...new Set(ALL.map(e => e.status))].map(s => `<option value="${s}">${s[0].toUpperCase() + s.slice(1)}</option>`).join("");

    function draw() {
      const list = ALL.filter(e => (st.tab === "all" || (st.tab === "past") === isPast(e)) && (st.status === "all" || e.status === st.status)
        && (e.id + e.name + e.type).toLowerCase().includes(st.q));
      const pages = Math.max(1, Math.ceil(list.length / PER));
      st.p = Math.min(st.p, pages);
      const slice = list.slice((st.p - 1) * PER, st.p * PER);
      $("#grid").innerHTML = slice.map(e => `<article class="ev-card"><div class="ev-top"><span class="ref">${esc(e.id)}</span>${pill(e.status)}</div>
        <h3>${esc(e.name)}</h3><p class="meta">${esc(e.type)} · ${dShort(e.date)}</p>
        <div class="level"><small>Service level</small>${esc(e.level)}</div><button class="btn btn-outline btn-block" data-view="${esc(e.id)}">View details</button></article>`).join("");
      $("#empty").hidden = list.length > 0;
      $("#pager-box").hidden = list.length === 0;
      $("#showing").textContent = list.length ? `Showing ${(st.p - 1) * PER + 1}–${(st.p - 1) * PER + slice.length} of ${list.length} bookings` : "";
      $("#pager").innerHTML = Array.from({ length: pages }, (_, i) => `<button class="${i + 1 === st.p ? "on" : ""}" data-p="${i + 1}">${i + 1}</button>`).join("");
    }
    document.querySelectorAll(".tab").forEach(t => t.onclick = () => {
      document.querySelectorAll(".tab").forEach(x => x.classList.toggle("on", x === t)); st.tab = t.dataset.tab; st.p = 1; draw();
    });
    $("#search").oninput = e => { st.q = e.target.value.trim().toLowerCase(); st.p = 1; draw(); };
    $("#status").onchange = e => { st.status = e.target.value; st.p = 1; draw(); };
    $("#pager").onclick = e => { if (e.target.dataset.p) { st.p = +e.target.dataset.p; draw(); } };
    $("#grid").onclick = e => { if (e.target.dataset.view) toast("The event details page is the next one to build."); };
    draw();
  }

  function quotations() {
    // let q = "", status = "all", selected = QUOTES[0].ref;
    let q = "", status = "all", selected = QUOTES[0]?.ref || null;
    const sum = QUOTES.reduce((t, x) => t + x.amount, 0);


    // $("#stats").innerHTML = stat("▣", "", "", "Total quoted", fmt(sum)) + stat("✓", "", "", "Accepted", QUOTES.filter(x => qStatus(x) === "accepted").length)
    //   + stat("⌛", "Action needed", "warn", "Awaiting response", awaiting()) + stat("₵", "", "", "Expired / changes", QUOTES.filter(x => qStatus(x) === "expired").length);

    $("#stats").innerHTML =
      stat('<i class="bx bx-file"></i>', "", "", "Total quoted", fmt(sum)) +
      stat('<i class="bx bx-check-circle"></i>', "", "", "Accepted", QUOTES.filter(x => qStatus(x) === "accepted").length) +
      stat('<i class="bx bx-time-five"></i>', "Action needed", "warn", "Awaiting response", awaiting()) +
      stat('<i class="bx bx-refresh"></i>', "", "", "Expired / changes", QUOTES.filter(x => qStatus(x) === "expired").length);



    $("#status").innerHTML = '<option value="all">Status: All</option>' + ["pending", "under review", "accepted", "expired"].map(s => `<option value="${s}">${s[0].toUpperCase() + s.slice(1)}</option>`).join("");

    function actions(x) {
      const s = qStatus(x), v = `<button class="link" data-act="view" data-ref="${x.ref}">View</button>`;
      if (s === "pending") return v + `<button class="btn btn-gold mini" data-act="accept" data-ref="${x.ref}">Accept</button>`;
      if (s === "under review") return v + `<button class="btn btn-outline mini" data-act="changes" data-ref="${x.ref}">Edit</button>`;
      if (s === "accepted") return `<button class="link" data-act="invoice" data-ref="${x.ref}">View invoice</button>`;
      return `<button class="link" data-act="rerequest" data-ref="${x.ref}">Re-request</button>`;
    }
    function drawTable() {
      $("#rows").innerHTML = QUOTES.filter(x => (status === "all" || qStatus(x) === status) && (x.ref + x.event).toLowerCase().includes(q))
        .map(x => `<tr class="${x.ref === selected ? "sel" : ""}"><td><b>${x.ref}</b></td><td>${x.event}</td><td>${dShort(x.issued)}</td><td class="num">${fmt(x.amount)}</td><td>${dShort(x.valid)}</td><td>${pill(qStatus(x))}</td><td class="acts">${actions(x)}</td></tr>`).join("")
        || '<tr><td colspan="7">No quotations match your search.</td></tr>';
    }
    function drawDetail() {
      // const x = QUOTES.find(r => r.ref === selected), s = qStatus(x);



      const x = QUOTES.find(r => r.ref === selected);

        if (!x) {
          $("#detail").innerHTML = `
            <section class="panel">
              <p class="empty-message">
                You don't have any quotations yet.
                Book an event to receive your first quotation.
              </p>
            </section>
          `;
          return;
        }

        const s = qStatus(x);











      const items = x.items || [["Event package", "Planning, décor and coordination for this event.", 1, x.amount]];
      const open = ["pending", "under review"].includes(s);
      $("#detail").innerHTML = `<section class="panel"><div class="q-head"><h2>${x.ref} ${pill(s)}</h2><h3>${x.event}</h3>
        <p>Issued: <b>${day(x.issued, { month: "long", day: "2-digit", year: "numeric" })}</b> Valid until: <b>${day(x.valid, { month: "long", day: "2-digit", year: "numeric" })}</b></p></div>
        <div class="items"><table><thead><tr><th>Service / item</th><th class="r">Qty</th><th class="r">Unit price</th><th class="r">Total</th></tr></thead><tbody>
        ${items.map(i => `<tr><td><b>${i[0]}</b><small>${i[1]}</small></td><td class="r">${i[2]}</td><td class="r">${fmt(i[3])}</td><td class="r"><b>${fmt(i[2] * i[3])}</b></td></tr>`).join("")}</tbody></table></div>
        <div class="totals"><div><span>Subtotal</span><span>${fmt(x.amount)}</span></div><div><span>VAT / NHIL (inc.)</span><span>GH₵ 0.00</span></div><div class="grand"><span>Total amount</span><b>${fmt(x.amount)}</b></div></div>
        ${open ? `<div class="q-foot"><button class="btn btn-outline" data-act="changes" data-ref="${x.ref}">Request changes</button><button class="btn btn-gold" data-act="accept" data-ref="${x.ref}">Accept quotation</button></div>` : ""}</section>
        <div><section class="panel side-card"><h2>Payment info</h2><small>Deposit required (50%)</small><div class="deposit">${fmt(x.amount / 2)}</div>
        <div class="bank"><small>Bank transfer</small>G6 Events • EcoBank • 144100XXXX<small>Mobile money</small>MTN MoMo: 055 123 4567 (G6 Events)</div>
        <p class="terms-note"><b>Term:</b> Accepting this quotation moves your booking status to <b style="color:var(--gold)">Confirmed</b> after the 50% deposit is verified. Balance is due 7 days before the event date.</p></section>
        <section class="adjust"><h3>Need adjustments?</h3><p>If this quote doesn't fit your vision or budget perfectly, our team is ready to help you customise it further.</p><a class="btn btn-light btn-block" href="contact.html">Contact event coordinator</a></section></div>`;
    }
    function redraw() { drawTable(); drawDetail(); }
    document.querySelector(".content").addEventListener("click", e => {
      const b = e.target.closest("[data-act]"); if (!b) return;
      const ref = b.dataset.ref, act = b.dataset.act;
      if (act === "view") selected = ref;
      // if (act === "accept") { qDone[ref] = "accepted"; localStorage.setItem("g6_quote_status", JSON.stringify(qDone)); selected = ref; toast("Quotation accepted. Pay the 50% deposit to confirm your booking."); }


      if (act === "accept") {
        const quote = QUOTES.find(q => q.ref === ref);

        if (quote) {
          quote.status = "accepted";

          localStorage.setItem(
            "g6_quotations",
            JSON.stringify(
              read("g6_quotations", "[]").map(q =>
                q.ref === ref ? quote : q
              )
            )
          );

          selected = ref;
          toast("Quotation accepted. You can now proceed to the deposit.");
        }
      }




      if (act === "changes") toast("Change request sent to your event coordinator.");
      if (act === "invoice") toast("Invoices will be available once payments are connected.");
      if (act === "rerequest") toast("Re-request sent. We will issue a fresh quotation.");
      redraw();
    });
    $("#search").oninput = e => { q = e.target.value.trim().toLowerCase(); drawTable(); };
    $("#status").onchange = e => { status = e.target.value; drawTable(); };
    $("#export").onclick = () => {
      const csv = ["Reference,Event,Issued,Amount,Valid until,Status"].concat(QUOTES.map(x => [x.ref, `"${x.event}"`, x.issued, x.amount, x.valid, qStatus(x)].join(","))).join("\n");
      const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" })); a.download = "g6-quotations.csv"; a.click();
    };
    redraw();
  }

  function bookEvent() {
    const f = $("#booking-form"), el = f.elements;
    const TYPE = { wedding: "Wedding", corporate: "Corporate Event", birthday: "Birthday", concert: "Concert & Entertainment", private: "Private Party", graduation: "Graduation" };
    const sel = read("g6_selection", "null");
    const st = { svc: new Set(), pkg: null };
    if (sel) { if (sel.type === "service") st.svc.add(sel.id); else st.pkg = sel.id; }

    el.evtype.innerHTML = '<option value="">Select event type</option>' + Object.values(TYPE).map(t => `<option>${t}</option>`).join("");
    el.date.min = new Date().toISOString().slice(0, 10);
    el.cname.value = user.name; el.cemail.value = user.email; el.cphone.value = user.phone || "";
    if (st.svc.size) el.evtype.value = TYPE[[...st.svc][0]];

    const val = n => el[n].value.trim();
    const svcName = id => SERVICES.find(s => s.id === id).name;
    const pkgObj = () => PACKAGES.find(p => p.id === st.pkg);
    const total = () => (pkgObj() ? pkgObj().price : [...st.svc].reduce((t, id) => t + SERVICES.find(s => s.id === id).price, 0));

    function update() {
      $("#svc-grid").innerHTML = SERVICES.map(s => `<button type="button" class="choice ${st.svc.has(s.id) ? "on" : ""}" data-svc="${s.id}">${s.name}</button>`).join("");
      $("#pkg-grid").innerHTML = PACKAGES.map(p => `<button type="button" class="choice pk ${st.pkg === p.id ? "on" : ""}" data-pkg="${p.id}"><small>${p.name}</small><b>GH₵ ${p.price / 1000}k</b></button>`).join("")
        + `<button type="button" class="choice pk ${st.pkg === null ? "on" : ""}" data-pkg=""><small>None</small><b>Custom</b></button>`;
      const chips = [...st.svc].map(id => `<span class="chip">${svcName(id)}<button type="button" data-rm="${id}" aria-label="Remove">×</button></span>`).join("")
        + (st.pkg ? `<span class="chip gold">${pkgObj().name} Package<button type="button" data-rm="pkg" aria-label="Remove">×</button></span>` : "");
      $("#selection").hidden = !chips; $("#selection").innerHTML = `<strong>Your selection:</strong>${chips}`;
      $("#s-event").textContent = val("evname") || "Not yet specified";
      $("#s-svc").innerHTML = [...st.svc].map(id => `<span class="chip">${svcName(id)}</span> `).join("") || "None selected";
      $("#s-pkg").textContent = pkgObj() ? `${pkgObj().name} Package — ${fmt(pkgObj().price)}` : "Custom";
      $("#s-total").textContent = fmt(total());
      $("#count").textContent = `${el.evdesc.value.length} / 1000`;
      const done = [val("evname") && val("evtype") && val("date") && val("guests"), val("venue") && val("city"), st.svc.size || st.pkg, val("evdesc"), val("cname") && val("cemail") && val("cphone")];
      done.forEach((d, i) => $("#steps").children[i].classList.toggle("done", !!d));
      const n = done.filter(Boolean).length;
      $("#bar").style.width = n * 20 + "%"; $("#progress-text").textContent = `${n} of 5 sections complete`;
    }
    $("#svc-grid").onclick = e => { const id = e.target.dataset.svc; if (!id) return;
      st.svc.has(id) ? st.svc.delete(id) : st.svc.add(id);
      if (!val("evtype") && st.svc.size) el.evtype.value = TYPE[[...st.svc][0]]; update(); };
    $("#pkg-grid").onclick = e => { const b = e.target.closest("[data-pkg]"); if (b) { st.pkg = b.dataset.pkg || null; update(); } };
    $("#selection").onclick = e => { const id = e.target.dataset.rm; if (!id) return; id === "pkg" ? (st.pkg = null) : st.svc.delete(id); update(); };
    f.addEventListener("input", update);




    function err(name, msg) { const i = el[name]; i.classList.toggle("invalid", !!msg); i.closest(".field").querySelector(".error").textContent = msg; return !msg; }
    // function save(status) {

    function save(status) {
      const bookings = read("g6_bookings", "[]");

      const names = [...st.svc].map(svcName).join(", ");

      const bookingId = "G6-" + Date.now();
      const bookingDate = new Date().toISOString().slice(0, 10);

      const booking = {
        id: bookingId,
        clientEmail: user.email,
        name: val("evname"),
        type: val("evtype") || "Other",
        date: val("date"),
        status: status === "draft" ? "draft" : "quotation sent",
        level: (
          pkgObj()
            ? pkgObj().name + " Package" + (names ? " · " + names : "")
            : names || "Custom Event Planning"
        ),
        venue: [val("venue"), val("city")].filter(Boolean).join(", ")
      };

      bookings.unshift(booking);

      localStorage.setItem("g6_bookings", JSON.stringify(bookings));

      // Generate a quotation automatically for submitted bookings
      if (status !== "draft") {
        const quotations = read("g6_quotations", "[]");

        const items = [];

        if (pkgObj()) {
          items.push([
            pkgObj().name + " Package",
            "Event planning package selected by the client.",
            1,
            pkgObj().price
          ]);
        } else {
          [...st.svc].forEach(id => {
            const service = SERVICES.find(s => s.id === id);

            items.push([
              service.name,
              service.description || "Event service",
              1,
              service.price
            ]);
          });
        }

        const validDate = new Date();
        validDate.setDate(validDate.getDate() + 14);

        const quotation = {
          ref: "G6-Q-" + Date.now(),
          bookingId: bookingId,
          clientEmail: user.email,
          event: val("evname"),
          issued: bookingDate,
          amount: total(),
          valid: validDate.toISOString().slice(0, 10),
          status: "pending",
          items: items
        };

        quotations.unshift(quotation);

        localStorage.setItem(
          "g6_quotations",
          JSON.stringify(quotations)
        );
      }

      localStorage.removeItem("g6_selection");

      if (status === "draft") {
        window.location.href = "my-events.html";
      } else {
        window.location.href = "quotations.html";
      }
    // }








      // const bookings = read("g6_bookings", "[]");
      // const names = [...st.svc].map(svcName).join(", ");
      // bookings.unshift({id: "G6-" + (2300 + bookings.length + 1),
      // clientEmail: user.email,
      // name: val("evname"), type: val("evtype") || "Other", date: val("date") || new Date().toISOString().slice(0, 10), status,
      //   level: (pkgObj() ? pkgObj().name + " Package" + (names ? " · " + names : "") : names || "Custom Event Planning"), venue: [val("venue"), val("city")].filter(Boolean).join(", ") });
      // localStorage.setItem("g6_bookings", JSON.stringify(bookings));
      // localStorage.removeItem("g6_selection");
      // window.location.href = "my-events.html";
    }












    $("#draft").onclick = () => { if (err("evname", val("evname") ? "" : "Give your event a name to save a draft.")) save("draft"); };
    f.addEventListener("submit", e => {
      e.preventDefault();
      const ok = [err("evname", val("evname") ? "" : "Enter an event name."), err("evtype", val("evtype") ? "" : "Choose an event type."), err("date", val("date") ? "" : "Pick the event date."),
        err("guests", +val("guests") > 0 ? "" : "Please enter the expected number of guests."), err("venue", val("venue") ? "" : "Enter the venue or location."),
        err("city", val("city") ? "" : "Choose a city."), err("cname", val("cname") ? "" : "Enter your name."),
        err("cemail", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val("cemail")) ? "" : "Enter a valid email address."), err("cphone", val("cphone") ? "" : "Enter a phone number.")].every(Boolean);
      const svcOk = st.svc.size > 0 || !!st.pkg;
      $("#svc-error").textContent = svcOk ? "" : "Choose at least one service or a package.";
      if (!ok || !svcOk) { const bad = f.querySelector(".invalid") || $("#svc-grid"); bad.scrollIntoView({ behavior: "smooth", block: "center" }); return; }
      save("pending");
    });
    update();
  }

  ({ dashboard, events: myEvents, quotations, book: bookEvent }[page] || function () {})();
})();