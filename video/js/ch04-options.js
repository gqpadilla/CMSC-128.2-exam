(function () {
  // Profile layout: identity on top, facts in a 2-col grid revealed per beat
  function profile(p) {
    const cell = (b, label, html, color) =>
      `<div class="card" ${H.B(b).trim()} style="--c:${color || "var(--accent)"}"><h3 style="font-size:16px;text-transform:uppercase;letter-spacing:.06em">${label}</h3><div class="body" style="font-size:15.5px">${html}</div></div>`;
    return `<div class="note blue"${H.B(0)} style="font-size:21px"><b>${p.name}</b> = ${p.identity}</div>
      <div class="cards" style="--cols:3;gap:12px">
        ${cell(1, "What it is", p.what)}
        ${cell(2, "General usage", p.usage)}
        ${cell(3, "Signature features", p.features)}
        ${cell(4, "✅ Choose it when", p.choose, "var(--green)")}
        ${cell(5, "⛔ Avoid it when", p.avoid, "var(--red)")}
        ${cell(6, "💰 Pricing model", p.pricing, "var(--amber)")}
      </div>`;
  }

  // ----- Decision tree widget -----
  const TREE = {
    q1: { t: "Is it mainly a Philippine shop or restaurant that needs POS + stock?", y: "Suppliq", n: "q2", yWhy: "Offline POS, GCash, recipes, cash-variance close-outs. Add an ERP later if accounting grows." },
    q2: { t: "Are the processes standard (sales, buying, stock, accounting)?", y: "q3", n: "q6" },
    q3: { t: "Does it need many departments, manufacturing or eCommerce?", y: "q4", n: "Dolibarr", nWhy: "A simple, cheap ERP + CRM is enough." },
    q4: { t: "Many users and/or must it be fully open source?", y: "ERPNext", n: "q5", yWhy: "No per-user fees, nothing paywalled." },
    q5: { t: "Want the most polished suite and ecosystem, and OK with per-user fees?", y: "Odoo", n: "ERPNext", yWhy: "Widest apps, Studio, a big partner ecosystem.", nWhy: "A full ERP without seat fees." },
    q6: { t: "Developers available and a long-term product planned?", y: "Supabase", n: "Google stack", yWhy: "A real Postgres backend to build on.", nWhy: "Free and fast. Plan to migrate when you outgrow it." },
  };
  function mountTree(root, api) {
    const box = root.querySelector(".dtree");
    const qEl = box.querySelector(".dq");
    const pathEl = box.querySelector(".dpath");
    let path = [];
    function show(node) {
      if (!TREE[node]) {
        qEl.innerHTML = `<div class="qn">Recommendation</div><div class="dres"><div class="pick">${node}</div>${path.length ? path[path.length - 1].why || "" : ""}</div><button class="dreset">↺ Try another business</button>`;
        qEl.querySelector(".dreset").onclick = () => {
          path = [];
          pathEl.innerHTML = "";
          show("q1");
        };
        api.say(`The recommendation is ${node}.`);
        return;
      }
      const n = TREE[node];
      const num = Object.keys(TREE).indexOf(node) + 1;
      qEl.innerHTML = `<div class="qn">Question ${num}</div><div class="qt">${n.t}</div><div class="btns"><button data-a="y">Yes</button><button data-a="n">No</button></div>`;
      qEl.querySelectorAll("button").forEach((b) =>
        b.addEventListener("click", () => {
          const yes = b.dataset.a === "y";
          path.push({ q: n.t, a: yes ? "Yes" : "No", why: yes ? n.yWhy : n.nWhy });
          pathEl.innerHTML = path.map((p, i) => `<div><b>Q${i + 1}:</b> ${p.q} → <b>${p.a}</b></div>`).join("");
          show(yes ? n.y : n.n);
        })
      );
    }
    show("q1");
  }

  H.chapter({
    title: "The Six ERP Options",
    color: "#7a4fd6",
    scenes: [
      {
        title: "The six ERP options",
        bare: true,
        cls: "title-scene",
        html: H.hero("Chapter 4 · Exam question type 1", "Six ways to get an ERP", "Odoo · ERPNext · Dolibarr · Suppliq · Supabase · Google Sheets + Apps Script + Sites", 0),
        beats: ["Chapter four, which covers exam question type one: the general usage of each ERP. Your course compares six options, and we'll go through each one."],
      },
      {
        title: "First, classify: three kinds of option",
        html: H.cards(
          [
            { b: 0, icon: "📦", title: "1. Packaged ERP suite", body: "<b>Odoo, ERPNext, Dolibarr.</b> Ready-made integrated modules (accounting, inventory, sales, purchasing, CRM, HR…).<br><br><b>Trade-off:</b> proven and complete, but <i>you adapt to its way of working</i>.", color: "var(--purple)" },
            { b: 1, icon: "🏪", title: "2. Niche SME app", body: "<b>Suppliq.</b> A focused POS + inventory system for Philippine shops. It covers <i>part</i> of an ERP.<br><br><b>Trade-off:</b> fastest and cheapest to start, but limited scope and customization.", color: "var(--amber)" },
            { b: 2, icon: "🧱", title: "3. Build-your-own platform", body: "<b>Supabase; Google Sheets + Apps Script + Sites.</b> Building blocks for a custom ERP. Neither one is an ERP by itself.<br><br><b>Trade-off:</b> an exact fit, but you carry the development, testing and maintenance.", color: "var(--teal)" },
          ],
          3
        ) + H.note("Start any “general usage” answer by classifying. It instantly shows the examiner you understand the landscape.", 3, "green"),
        beats: [
          "Before you describe any of them, classify them. The six options reach the ERP goal, one integrated system, in three different ways. Kind one: packaged ERP suites. Odoo, ERPNext, and Dolibarr. These come with ready-made, integrated modules for accounting, inventory, sales, and so on. They're proven and complete, but the trade-off is that you adapt to their way of working.",
          "Kind two: a niche app for small and medium businesses. That's Suppliq, a point-of-sale and inventory system built for Philippine shops. POS, by the way, means point of sale, basically the cash register. Suppliq covers only part of an ERP. It's the fastest and cheapest to start, but limited in scope.",
          "Kind three: build-your-own platforms. Supabase, and the combo of Google Sheets, Apps Script, and Sites. These are building blocks for a custom ERP, and neither is an ERP by itself. You get an exact fit, but you carry all the development, testing, and maintenance.",
          "Pro tip: start any general usage answer by classifying like this. It instantly shows you understand the big picture.",
        ],
      },
      {
        title: "One-line identities (memorize these first)",
        html: H.table(
          ["Option", "Identity"],
          [
            { b: 0, on: 0, cells: ["Odoo", "The <b>polished all-in-one suite</b>, paid per user (open core: free Community + paid Enterprise)"] },
            { b: 1, on: 1, cells: ["ERPNext", "The <b>fully open-source full ERP</b>; pay only for hosting, no per-user fees"] },
            { b: 2, on: 2, cells: ["Dolibarr", "The <b>lightweight, simple open-source ERP + CRM</b> for small businesses, freelancers and associations"] },
            { b: 3, on: 3, cells: ["Suppliq", "The <b>Philippine POS + inventory app</b> (offline, GCash, utang, senior/PWD)"] },
            { b: 4, on: 4, cells: ["Supabase", "A <b>real Postgres database platform</b> to build your own ERP"] },
            { b: 5, on: 5, cells: ["Google stack", "The <b>free DIY ERP</b> for tiny teams and prototypes"] },
          ]
        ),
        beats: [
          "Here are the six one-line identities. If you remember nothing else, remember these. Odoo is the polished all-in-one suite, paid per user.",
          "ERPNext is the fully open-source full ERP. You pay only for hosting, with no per-user fees.",
          "Dolibarr is the lightweight, simple open-source ERP plus CRM, for small businesses, freelancers, and associations.",
          "Suppliq is the Philippine point-of-sale and inventory app. It works offline and handles GCash, utang, which is customer credit, and senior and PWD discounts.",
          "Supabase is a real Postgres database platform for building your own ERP.",
          "And the Google stack is the free do-it-yourself ERP for tiny teams and prototypes.",
        ],
      },
      {
        title: "Odoo: the all-in-one modular suite",
        html: profile({
          name: "Odoo",
          identity: "the polished all-in-one suite with the widest app range (open core)",
          what: "Integrated business apps on <b>one database</b>. Install only what you need, add more as you grow.<br><b>Community</b> = free, open source. <b>Enterprise</b> = paid per user.",
          usage: "Run a growing SME's whole business: sell (CRM, Sales, POS, eCommerce), buy, stock, make (MRP), pay & report (Accounting), people (HR, Payroll), market (Email).",
          features: "Widest app range · <b>Odoo Studio</b> (no-code customization) · multi-company · API · 3 hosting choices (Online, Odoo.sh, on-premise) · portal/eCommerce customers are free users.",
          choose: "A growing SME wants one system for many departments, an easy modern UI, and a website/eCommerce tied to stock and accounting.",
          avoid: "Many users on a tight budget (seat fees add up); key needs force the pricier Custom plan; you insist on fully open source.",
          pricing: "<b>Per user per month.</b> One App Free; Standard ≈ US$31/user/mo; Custom higher. Learn the <i>model</i>, not the exact price.",
        }),
        beats: [
          "Let's profile each option, starting with Odoo: the polished, all-in-one suite with the widest range of apps.",
          "Odoo is a set of integrated business apps on one database. You install only the apps you need and add more as you grow. It's open core, which means there's a free, open-source Community edition, and a paid Enterprise edition that's charged per user.",
          "Its general usage is running a growing small or medium business's whole operation: selling with CRM, sales, point of sale, and eCommerce; buying; stock; manufacturing; accounting; HR and payroll; and marketing.",
          "Signature features: the widest app range, Odoo Studio for no-code customization, multi-company support, an API for connecting other systems, and three hosting choices. Fun fact: portal and eCommerce customers count as free users.",
          "Choose Odoo when a growing business wants one system for many departments, values a modern interface, or needs an online store tightly linked to inventory and accounting.",
          "Avoid it when there are many users on a tight budget, because per-user fees add up, or when you insist on a fully open-source product.",
          "Pricing is per user, per month. There's a one-app free tier, Standard at about thirty-one US dollars per user per month, and a pricier Custom plan. Learn the pricing model, not the exact numbers.",
        ],
      },
      {
        title: "ERPNext: the fully open-source full ERP",
        html: profile({
          name: "ERPNext",
          identity: "the fully open-source full ERP with no per-user fees",
          what: "A free, open-source ERP (GPL) by <b>Frappe Technologies</b>, built on the <b>Frappe Framework</b>. <b>No paywalled features</b>: the same features whether self-hosted or on Frappe Cloud.",
          usage: "A complete ERP for organizations with <b>many users</b> who want full control: accounting, buying, selling, stock, manufacturing, projects, CRM, assets, quality, POS + Frappe HR payroll.",
          features: "Deep low-code customization (custom fields, DocTypes, workflows, scripts, custom apps) · country compliance apps · REST API · approval workflows.",
          choose: "A complete ERP for many users on a budget; open source required; technical help is available for setup.",
          avoid: "The team wants the most polished plug-and-play experience; no technical support for setup or self-hosting; few local partners.",
          pricing: "<b>Software free.</b> Pay for hosting (Frappe Cloud priced by server size, <i>not per user</i>) + optional implementation and support.",
        }),
        beats: [
          "Next, ERPNext: the fully open-source full ERP, with no per-user fees.",
          "It's made by Frappe Technologies and built on the Frappe Framework. The key point: nothing is paywalled. You get the same features whether you host it yourself or use their cloud.",
          "Its usage is a complete ERP for organizations with many users who want full control: accounting, buying, selling, stock, manufacturing, projects, CRM, assets, quality, point of sale, and payroll through Frappe HR. It's popular with distributors, manufacturers, and service firms.",
          "Signature features: deep low-code customization. You can add custom fields, custom document types, workflows, and scripts. It also has country compliance apps, a REST API, and approval workflows.",
          "Choose it for a complete ERP with many users on a budget, when open source is required and technical help is available.",
          "Avoid it when the team wants the most polished plug-and-play experience, or there's nobody technical to set it up.",
          "Pricing: the software is free. You pay for hosting, which is priced by server size, not by number of users, plus optional implementation help.",
        ],
      },
      {
        title: "Dolibarr: lightweight, easy open-source ERP + CRM",
        html: profile({
          name: "Dolibarr",
          identity: "the lightweight, easy open-source ERP + CRM for small organizations",
          what: "Web-based, free, open-source ERP and CRM (GPLv3, created in <b>France</b>) for SMEs, freelancers, foundations and associations. Enable only the modules you need.",
          usage: "Day-to-day admin: contacts → proposals → orders → invoices → payments → bank reconciliation; simple stock and purchasing; POS; HR basics; <b>membership management</b> for associations/NGOs.",
          features: "Very light and easy to install (Windows, Mac, Linux, Docker) · double-entry accounting · <b>Module Builder</b> (low-code) · <b>DoliStore</b> add-on marketplace · API.",
          choose: "A small business, freelancer, NGO or association needs invoicing, CRM, simple stock and membership in one cheap tool.",
          avoid: "Advanced manufacturing, deep analytics or a modern UI is needed; some key modules are paid add-ons; layout customization is limited.",
          pricing: "<b>Software free</b> (self-host). Optional cloud hosting (e.g. DoliCloud, roughly €9–15/user/mo) and paid DoliStore modules.",
        }),
        beats: [
          "Third, Dolibarr: the lightweight, easy, open-source ERP plus CRM.",
          "It's web-based, free, open source, and was created in France, for small and medium businesses, freelancers, foundations, and associations. You enable only the modules you need, so it can be a CRM, an ERP, or both.",
          "Its usage is day-to-day admin for small organizations: contacts, proposals, orders, invoices, payments, and bank reconciliation. Plus simple stock, purchasing, point of sale, basic HR, and notably, membership management for associations and NGOs.",
          "Signature features: it's very light and easy to install, it has double-entry accounting, a low-code Module Builder, and an add-on marketplace called the DoliStore.",
          "Choose Dolibarr when a small business, freelancer, NGO, or association needs invoicing, contacts, simple stock, and membership in one cheap tool.",
          "Avoid it when you need advanced manufacturing, deep analytics, or a modern interface. Also, some important modules are paid add-ons.",
          "Pricing: the software is free to self-host, with optional paid cloud hosting, roughly nine to fifteen euros per user per month, and paid DoliStore modules.",
        ],
      },
      {
        title: "Suppliq: Philippine POS + inventory for SMEs",
        html: profile({
          name: "Suppliq",
          identity: "the Philippine POS + inventory app, ready in a day",
          what: "Cloud POS and inventory for Philippine businesses: sales, stock, branches, suppliers, attendance, payroll, customer credit and reports. Pick your business type and the matching tools switch on.",
          usage: "Running a shop, restaurant, milk-tea stall or multi-branch retailer's <b>front of house and stock</b>, with a non-technical owner and unreliable internet.",
          features: "<b>Offline POS</b> · GCash & split payments · senior/PWD discounts · <b>utang</b> with AR aging · <b>recipes</b> that auto-deduct ingredients · multi-branch · audit logs + <b>cash-variance</b> close-outs (stops “kupit”) · BIR features · selfie attendance · payroll.",
          choose: "A food or retail business needs selling + stock + branches + cash control <b>now</b>.",
          avoid: "You need full accounting (a general ledger), manufacturing, CRM or deep customization; strict compliance today (<b>BIR accreditation pending</b>).",
          pricing: "<b>Flat peso plans per business:</b> Free ₱0 · Starter ₱749 · Growth ₱1,099 · Scale ₱2,499/mo · +₱500/mo per extra branch · 15-day trial.",
        }),
        beats: [
          "Fourth, Suppliq: the Philippine point-of-sale and inventory app that's ready in a day.",
          "It's a cloud point-of-sale and inventory system built for Philippine businesses. It covers sales, stock, branches, suppliers, attendance, payroll, customer credit, and reports. You pick your business type, say food or retail, and the matching tools switch on.",
          "Its usage: running a shop, restaurant, milk tea stall, or multi-branch retailer's front of house and stock, fast, with a non-technical owner and unreliable internet.",
          "The signature features are very local. An offline point of sale that syncs later. GCash and split payments. Senior and PWD discounts. Utang, or customer credit, with aging reports. Recipes that automatically deduct ingredients. And audit logs with cash-variance shift close-outs, which compare expected cash with declared cash to stop kupit, or staff pocketing money. It also has BIR tax features, selfie attendance, and payroll.",
          "Choose it when a food or retail business needs selling, stock, branches, and cash control right now.",
          "Avoid it when you need full accounting with a general ledger, manufacturing, CRM, or deep customization. Also note that its BIR accreditation is stated as pending.",
          "Pricing is flat peso plans per business: free, starter at seven hundred forty-nine pesos, growth at one thousand ninety-nine, and scale at two thousand four hundred ninety-nine pesos a month, plus five hundred pesos per extra branch.",
        ],
      },
      {
        title: "Supabase: a database platform to build your own",
        html: profile({
          name: "Supabase",
          identity: "a real Postgres database platform for building your own ERP",
          what: "An open-source <b>Backend-as-a-Service</b> on <b>PostgreSQL</b>. <b>Not an ERP:</b> it supplies the backend for a custom one.",
          usage: "Developers build a custom ERP-like app when no packaged ERP fits: they design the tables (products, orders, stock moves, employees) and Supabase provides the database, logins, security and APIs.",
          features: "Postgres database · <b>Auth</b> (logins) · <b>Row Level Security</b> (per-role data access) · auto-generated APIs · Storage · Edge Functions · <b>Realtime</b> (live stock levels) · Vector (AI).",
          choose: "Processes are unique; developers are available (a capstone, a tech company); real data integrity and room to scale are needed.",
          avoid: "No developers; standard accounting/tax logic needed fast (you'd build it all); nobody to maintain it.",
          pricing: "<b>Usage / infrastructure:</b> Free tier (pauses after a week inactive) · Pro from $25/mo · Team from $599/mo. <b>The real cost is development time.</b>",
        }),
        beats: [
          "Fifth, Supabase: a real Postgres database platform for building your own ERP.",
          "It's an open-source backend-as-a-service built on PostgreSQL, a serious database. To be clear, it is not an ERP. It supplies the back end for a custom one.",
          "Usage: developers build a custom ERP-like app when no packaged ERP fits the process. They design the tables, like products, orders, stock movements, and employees, and Supabase provides the database, logins, security, and APIs.",
          "Features: the Postgres database, Auth for logins, Row Level Security, which controls which rows of data each role can see, auto-generated APIs, file storage, edge functions for server logic, Realtime for live updates like stock levels, and Vector for AI.",
          "Choose it when processes are unique and developers are available, like a capstone project, and you need real data integrity and room to grow.",
          "Avoid it with no developers, or when you need standard accounting quickly, because you'd have to build all of it yourself.",
          "Pricing is based on usage: a free tier, Pro from twenty-five dollars a month, and Team from five hundred ninety-nine. But the real cost is development time.",
        ],
      },
      {
        title: "Google Sheets + Apps Script + Sites: the free DIY ERP",
        html: profile({
          name: "Google stack",
          identity: "the free DIY ERP for tiny teams and prototypes",
          what: "An ERP-like system assembled from Workspace tools: <b>Sheets</b> = records/database · <b>Apps Script</b> = automation & logic · <b>Sites</b> = staff portal (often + Forms). <b>Not an ERP product.</b>",
          usage: "Very small teams or school offices tracking requests, stock and approvals; or <b>prototyping</b> a process before buying a real ERP.",
          features: "Familiar spreadsheets with formulas, validation and real-time collaboration · Apps Script triggers (on edit, on form submit, timed), custom menus, emails, PDF invoices · Sites embeds dashboards and forms.",
          choose: "Almost no budget, tiny team, needed <b>this week</b>.",
          avoid: "Many simultaneous users, large data, sensitive/financial records needing audit trails, expected growth. Quotas apply (e.g. ~30 simultaneous executions).",
          pricing: "<b>Free</b> with a Google account or included in Workspace. Hidden cost = <b>migrating when you outgrow it</b>.",
        }),
        beats: [
          "And sixth, the Google stack: the free, do-it-yourself ERP.",
          "It's an ERP-like system assembled from Google Workspace tools. Sheets acts as the database, Apps Script adds automation and logic, and Sites becomes a staff portal, often with Google Forms for data entry. Again, it's not an actual ERP product.",
          "Usage: very small teams or school offices tracking requests, stock, and approvals. Or prototyping a process before buying a real ERP.",
          "Features: familiar spreadsheets with formulas and real-time collaboration. Apps Script triggers that run when a cell is edited, when a form is submitted, or on a timer. Plus custom menus, automatic emails, and PDF invoices. Sites embeds dashboards and forms.",
          "Choose it when there's almost no budget, the team is tiny, and it's needed this week.",
          "Avoid it with many simultaneous users, large data, or sensitive financial records that need audit trails. Google also has quotas, like about thirty simultaneous script executions.",
          "It's free, but the hidden cost is migrating to something real when you outgrow it.",
        ],
      },
      {
        title: "The “big vendor” ERPs from the case studies",
        html: H.table(
          ["ERP", "General usage", "Where it appears"],
          [
            { b: 0, on: 0, cells: ["SAP (ECC → S/4HANA)", "The global standard for large enterprises: finance, materials, sales, production, HR, deeply integrated. S/4HANA runs on the in-memory HANA database. Heavy, powerful, expensive; works best when you adopt SAP's standard processes.", "Jollibee 2014, Nike, National Grid 2012, Samsung N-ERP"] },
            { b: 1, on: 1, cells: ["Oracle E-Business Suite (+ Fusion / NetSuite)", "Large-enterprise suite for financials, procurement, orders, manufacturing, SCM, HRMS; strong multi-language, multi-currency, multi-time-zone support. NetSuite = Oracle's cloud ERP for mid-market.", "LG Philips LCD (2003), Jollibee's old system, Cisco (original case)"] },
            { b: 2, on: 2, cells: ["Microsoft Dynamics SL (Solomon)", "Mid-market ERP for <b>project-driven</b> organizations: project accounting, financials, distribution, manufacturing. Succeeded by Dynamics 365 Business Central.", "MIE (Ethiopia), 50+ licenses"] },
            { b: 3, on: 3, cells: ["Epicor", "Mid-market ERP for manufacturing, distribution and retail (job costing, BOMs, production).", "CES case exercise"] },
            { b: 4, on: 4, cells: ["i2 / Siebel", "Not full ERPs: i2 = supply-chain planning and demand forecasting; Siebel = CRM. They show the <b>middleware</b> problem.", "Nike's $400M NSC project"] },
          ],
          "small"
        ),
        beats: [
          "A general usage question might also mean the ERPs from your classmates' cases, so know one paragraph on each. SAP is the global standard for large enterprises. It covers finance, materials, sales, production, and HR, all deeply integrated, and its newest version, S/4HANA, runs on an in-memory database. It's heavy, powerful, and expensive, and works best when the company adopts SAP's standard processes. It shows up at Jollibee, Nike, National Grid, and Samsung.",
          "Oracle E-Business Suite is a large-enterprise suite with strong multi-language, multi-currency, and multi-time-zone support. NetSuite is Oracle's cloud ERP for mid-size companies. It appears at LG Philips, Jollibee's old system, and Cisco.",
          "Microsoft Dynamics SL, originally called Solomon, is a mid-market ERP built for project-driven organizations, with strong project accounting. That's why MIE, an engineering firm, chose it.",
          "Epicor is a mid-market ERP for manufacturing, distribution, and retail. It's the system in the CES case.",
          "And i2 and Siebel aren't full ERPs. i2 does supply chain planning and forecasting, and Siebel does CRM. Nike combined them with SAP, which shows the middleware problem.",
        ],
      },
      {
        title: "Master comparison matrix",
        html: H.table(
          ["", "Odoo", "ERPNext", "Dolibarr", "Suppliq", "Supabase", "Google"],
          [
            { b: 0, on: 0, cells: ["Kind", "Suite (open core)", "Suite (fully open)", "ERP + CRM (open)", "Niche SME app", "Build platform", "DIY build"] },
            { b: 0, on: 0, cells: ["Scope", "Full, widest apps", "Full ERP", "Core + CRM (lighter)", "POS, stock, branches, staff", "Whatever you build", "Small builds"] },
            { b: 1, on: 1, cells: ["Ease (non-tech)", "High", "Medium", "High", "Highest", "Low (devs)", "Medium"] },
            { b: 1, on: 1, cells: ["Customization", "High (Studio)", "Very high (Frappe)", "Medium", "Low", "Unlimited", "High but fragile"] },
            { b: 2, on: 2, cells: ["Accounting", "Yes", "Yes", "Yes (double-entry)", "Partial", "Build it", "Formulas only"] },
            { b: 2, on: 2, cells: ["Manufacturing", "Strong (MRP)", "Strong", "Basic", "Recipes only", "Build it", "No"] },
            { b: 2, on: 2, cells: ["POS / retail", "Yes", "Yes", "Yes", "Best for PH", "Build it", "No"] },
            { b: 3, on: 3, cells: ["Scales to", "Mid-size+", "Mid-size+", "Small–medium", "SME multi-branch", "Large", "Very small"] },
            { b: 3, on: 3, cells: ["Open source", "Community only", "100%", "100%", "No", "Yes", "No"] },
            { b: 4, on: 4, cells: ["Pricing", "Per user", "Hosting only", "Free + hosting/add-ons", "Flat plan + per branch", "Usage", "Free"] },
            { b: 4, on: 4, cells: ["Biggest risk", "Seat costs; lock-in", "Needs tech help", "Paid add-ons; dated UI", "Limited scope; BIR pending", "Build & maintain", "Outgrows fast"] },
          ],
          "tiny"
        ),
        beats: [
          "Here's everything side by side. You don't need to memorize the whole grid, just notice the patterns. By kind and scope: Odoo and ERPNext are full suites, Dolibarr is lighter, Suppliq covers the shop floor, and the last two are whatever you build.",
          "Ease of use for non-technical people: Suppliq is easiest, Supabase needs developers. For customization it's the reverse: Supabase is unlimited, Suppliq is low.",
          "Features: Odoo and ERPNext have strong accounting and manufacturing. Dolibarr is basic at manufacturing. Suppliq has recipes, not real manufacturing, but it's the best point of sale for Philippine shops.",
          "Scale: Odoo and ERPNext go mid-size and up. The Google stack stays very small. And for open source, ERPNext and Dolibarr are one hundred percent, while Odoo is open only in its Community edition.",
          "Finally, pricing and the biggest risk for each: Odoo's seat costs, ERPNext needing technical help, Dolibarr's paid add-ons, Suppliq's limited scope, Supabase's build-and-maintain burden, and Google's tendency to be outgrown fast.",
        ],
      },
      {
        title: "Which one wins for each need",
        html: H.table(
          ["Need", "Best pick", "Runner-up", "Deciding feature"],
          [
            { b: 0, cells: ["Many departments, one polished system", "Odoo", "ERPNext", "Widest integrated apps; Studio; ecosystem"] },
            { b: 0, cells: ["Full ERP, many users, tight budget", "ERPNext", "Dolibarr", "No per-user fees; nothing paywalled"] },
            { b: 1, cells: ["Invoicing + CRM for freelancer / NGO / association", "Dolibarr", "Odoo One App Free", "Membership mgmt; free and light"] },
            { b: 1, cells: ["PH shop/restaurant: offline, GCash, utang, senior/PWD", "Suppliq", "Odoo POS", "Local payments, offline POS, recipes, cash audit"] },
            { b: 1, cells: ["Stop staff theft / cash shortages", "Suppliq", "Odoo POS", "Audit logs + expected vs declared cash"] },
            { b: 2, cells: ["Manufacturing with BOMs & work orders", "Odoo / ERPNext", "Dolibarr (basic)", "Mature MRP modules"] },
            { b: 2, cells: ["eCommerce linked to stock & accounting", "Odoo", "ERPNext", "Website/eCommerce on the same database"] },
            { b: 3, cells: ["Unique workflow, developers available", "Supabase", "ERPNext custom apps", "Postgres + Auth + RLS + functions"] },
            { b: 3, cells: ["Zero budget, tiny team, this week", "Google stack", "Dolibarr / Suppliq Free", "Free, familiar"] },
            { b: 3, cells: ["Full data control on own server", "ERPNext / Dolibarr", "Odoo Community", "Fully open source, self-hostable"] },
            { b: 3, cells: ["Prototype before buying an ERP", "Google stack", "Supabase", "Fast to change, no cost"] },
          ],
          "tiny"
        ),
        beats: [
          "Now flip it around: given a need, who wins? For many departments in one polished system, Odoo wins, with ERPNext as runner-up. For a full ERP with many users on a tight budget, it's ERPNext, because there are no per-user fees.",
          "For invoicing and CRM for a freelancer, NGO, or association, Dolibarr. For a Philippine shop or restaurant that needs offline selling, GCash, utang, and senior discounts, Suppliq. Suppliq also wins for stopping staff theft and cash shortages, thanks to its audit logs.",
          "For manufacturing with bills of materials, Odoo or ERPNext. A bill of materials, or BOM, is the recipe of parts a product needs. For an online store linked to stock and accounting, Odoo.",
          "For a unique workflow with developers available, Supabase. For zero budget, a tiny team, and a deadline this week, the Google stack. For full data control on your own server, ERPNext or Dolibarr. And to prototype before buying a real ERP, the Google stack.",
        ],
      },
      {
        title: "Head-to-head: the deciding factor in one line",
        html: H.table(
          ["Match-up", "Deciding factor"],
          [
            { b: 0, on: 0, cells: ["Odoo vs ERPNext", "<b>Number of users & openness.</b> Odoo's cost grows per seat; ERPNext's grows with hosting size."] },
            { b: 1, on: 1, cells: ["Odoo vs Dolibarr", "<b>Complexity.</b> Dolibarr for simple operations; Odoo for an expanding multi-department business."] },
            { b: 2, on: 2, cells: ["ERPNext vs Dolibarr", "<b>Depth vs simplicity.</b>"] },
            { b: 3, on: 3, cells: ["Suppliq vs a full ERP", "<b>Scope.</b> Suppliq is an operations app, not enterprise-wide. You can <i>combine</i> them: Suppliq at the counter, an ERP for accounting (via APIs/imports)."] },
            { b: 4, on: 4, cells: ["Supabase vs Google", "<b>Scale & skills.</b> Google is fastest to start but hits quotas; Supabase is a real database built for growth."] },
            { b: 5, on: 5, cells: ["Buy vs build", "<b>How standard the processes are.</b> Prefer adapting to a proven ERP (BPR, as MIE did) over building from scratch."] },
          ]
        ),
        beats: [
          "Examiners love head-to-head comparisons, so here's the deciding factor for each match-up in one line. Odoo versus ERPNext comes down to the number of users and openness. Odoo's cost grows per seat, while ERPNext's grows with hosting size.",
          "Odoo versus Dolibarr comes down to complexity. Dolibarr for simple operations, Odoo for an expanding multi-department business.",
          "ERPNext versus Dolibarr: depth versus simplicity.",
          "Suppliq versus a full ERP: scope. Suppliq is an operations app, not enterprise-wide. But you can combine them, with Suppliq at the counter and an ERP handling accounting.",
          "Supabase versus Google: scale and skills. Google is fastest to start but hits quotas. Supabase is a real database built for growth.",
          "And buy versus build comes down to how standard your processes are. If they're standard, prefer adapting to a proven ERP. That's called BPR, business process re-engineering, which means redesigning how you work to fit the system, like MIE did.",
        ],
      },
      {
        title: "How costs grow (pricing models compared)",
        html: H.table(
          ["Option", "Cost driver", "Small (5 users, 1 branch)", "Growing (50 users, 3 branches)", "Watch out for"],
          [
            { b: 0, on: 0, cells: ["Odoo", "Per user", "Low–moderate", "<span class='red'><b>High</b></span>: every backend user is a seat", "Custom plan for Studio/API; partner fees"] },
            { b: 0, on: 0, cells: ["ERPNext", "Hosting size", "Low", "<span class='green'><b>Stays moderate</b></span>: no seat fees", "Implementation/support; self-host skills"] },
            { b: 1, cells: ["Dolibarr", "Hosting + add-ons", "Very low", "Moderate", "Paid DoliStore modules"] },
            { b: 1, cells: ["Suppliq", "Plan + branches", "Very low (₱0–₱1,099/mo)", "Moderate (+₱500/branch)", "Features locked to higher plans"] },
            { b: 2, cells: ["Supabase", "Usage + dev time", "Free–$25/mo + build effort", "Dev & maintenance dominate", "Hidden cost is <b>people</b>"] },
            { b: 2, cells: ["Google stack", "Free / Workspace", "Free", "Breaks down → migration cost", "Cost of outgrowing it"] },
          ],
          "small"
        ) + H.note("<b>Lecture link (TCO):</b> license price is only one line. A “free” option can still cost more overall if it needs heavy setup or custom building.", 3, "red"),
        beats: [
          "Here's how costs grow as a business grows. Odoo is cheap when small, but with fifty users every backend user is a paid seat, so it gets expensive. ERPNext stays moderate, because there are no seat fees.",
          "Dolibarr and Suppliq stay cheap. Suppliq adds five hundred pesos per extra branch.",
          "With Supabase, the infrastructure is cheap, but developer time and maintenance dominate. The hidden cost is people. With the Google stack, the hidden cost is breaking down and having to migrate.",
          "Connect this back to TCO: the license price is just one line. A free option can still cost more overall if it needs heavy setup or custom building.",
        ],
      },
      {
        title: "Interactive: the decision guide",
        pause: "I'm done exploring ▶",
        html: `<div class="dtree">
          <div class="dq"></div>
          <div style="display:flex;flex-direction:column;gap:12px;min-height:0">
            <div class="note blue" style="font-size:16px">👆 <b>Your turn:</b> think of a business (a milk-tea shop, an NGO, your capstone client…) and answer the questions. Try several paths!</div>
            <div class="dpath"></div>
          </div>
        </div>`,
        mount: mountTree,
        extra: ["Suppliq", "Dolibarr", "ERPNext", "Odoo", "Supabase", "Google stack"].map((n) => `The recommendation is ${n}.`),
        beats: [
          "Now it's your turn. This is the decision guide from your study guide, turned into a flowchart you can click through. Think of a business, like a milk tea shop, an NGO, or your capstone client, and answer yes or no. Try a few different paths, and click the button at the bottom right when you're done.",
        ],
      },
      {
        title: "The decision guide in words",
        html: H.table(
          ["Ask…", "If yes →", "If no →"],
          [
            { b: 0, on: 0, cells: ["1. Mainly a PH shop/restaurant needing POS + stock?", "<b>Suppliq</b> (add an ERP later if accounting grows)", "Go to 2"] },
            { b: 1, on: 1, cells: ["2. Processes standard (sales, buying, stock, accounting)?", "Go to 3 (packaged ERP)", "Go to 6 (build)"] },
            { b: 2, on: 2, cells: ["3. Needs many departments, manufacturing or eCommerce?", "Go to 4", "<b>Dolibarr</b>"] },
            { b: 2, on: 2, cells: ["4. Many users and/or must be fully open source?", "<b>ERPNext</b>", "Go to 5"] },
            { b: 2, on: 2, cells: ["5. Want the most polished suite, OK with per-user fees?", "<b>Odoo</b>", "<b>ERPNext</b>"] },
            { b: 3, on: 3, cells: ["6. Developers available and a long-term product?", "<b>Supabase</b>", "<b>Google stack</b> (plan to migrate)"] },
          ]
        ),
        beats: [
          "Here's the same guide in words, for your notes. Question one: is it mainly a Philippine shop or restaurant needing point of sale and stock? If yes, Suppliq.",
          "If not, question two: are the processes standard? If yes, you want a packaged ERP. If no, you'll build.",
          "For packaged: does it need many departments, manufacturing, or eCommerce? If not, Dolibarr. If yes, are there many users, or must it be fully open source? Then ERPNext. Otherwise, if they want the most polished suite and accept per-user fees, Odoo.",
          "And for building: are developers available for a long-term product? Then Supabase. If not, the Google stack, with a plan to migrate later.",
        ],
      },
      {
        title: "Model answer: “Discuss the general usage of each ERP”",
        html: H.list(
          [
            [0, "<b>Open:</b> ERPs integrate functions on a central database (a single source of truth). Six options reach that goal 3 ways: packaged suites, a niche SME app, build-your-own."],
            [1, "<b>Odoo:</b> modular open-core suite for growing SMEs; most polished, widest apps; per-user pricing gets expensive with many users."],
            [1, "<b>ERPNext:</b> fully open source, same depth, deep low-code customization; pay for hosting, not seats; needs technical help."],
            [1, "<b>Dolibarr:</b> lightweight ERP + CRM for small businesses, freelancers, associations; quote → order → invoice, membership; cheap and easy, limited manufacturing/UI."],
            [2, "<b>Suppliq:</b> PH POS + inventory: offline selling, GCash, senior/PWD, utang, recipes, cash variance; ready in a day, no full general ledger."],
            [2, "<b>Supabase:</b> Postgres backend for developers building a custom ERP. <b>Google stack:</b> free Sheets + Apps Script + Sites for tiny teams and prototypes; hits quotas as it grows."],
            [3, "<b>Close:</b> the choice depends on scope, number of users, budget model, technical skills and how standard the processes are, and (Jollibee, National Grid) on implementing it carefully."],
          ],
          "compact"
        ),
        beats: [
          "Let's put it all together into a model answer for, discuss the general usage of each ERP. Open by defining ERP as integrating functions on a central database, a single source of truth, and say the six options reach that goal in three ways.",
          "Then one tight paragraph per option. Odoo: the modular open-core suite, most polished, widest apps, but per-user pricing gets expensive. ERPNext: fully open source with the same depth and deep customization, paying for hosting instead of seats, but it needs technical help. Dolibarr: lightweight ERP plus CRM for small organizations, strong at quote to invoice and membership, but limited in manufacturing.",
          "Suppliq: the Philippine point-of-sale and inventory app with offline selling, GCash, senior discounts, utang, recipes, and cash variance. Ready in a day, but no full general ledger. Then Supabase as a developer's backend for a custom ERP, and the Google stack as a free tool for tiny teams and prototypes that hits quotas as it grows.",
          "Close by saying the choice depends on scope, number of users, budget model, technical skills, and how standard the processes are. And, as Jollibee and National Grid show, on implementing it carefully.",
        ],
      },
      {
        title: "Checkpoint",
        quiz: {
          q: "A distributor with 40 office users needs accounting, purchasing, 3 warehouses and CRM, and hates per-user fees. Best pick?",
          options: ["Odoo", "Suppliq", "ERPNext", "Google Sheets + Apps Script"],
          answer: 2,
          explain: "ERPNext is a full ERP with no per-user pricing and nothing paywalled. Odoo fits well, but 40 seats make it costly; Dolibarr is too light for multi-warehouse at this size.",
        },
        beats: ["Checkpoint. A distributor with forty office users needs accounting, purchasing, three warehouses, and CRM, and hates per-user fees. What's the best pick?"],
      },
      {
        title: "Checkpoint",
        quiz: {
          q: "A youth NGO needs member records and dues, donor contacts, invoices and receipts, with near-zero budget and non-technical volunteers. Best pick?",
          options: ["Dolibarr", "Supabase", "Odoo Enterprise", "Suppliq"],
          answer: 0,
          explain: "Dolibarr has membership management, CRM and invoicing; it's free, open source and light. Odoo/ERPNext are heavier than needed, and Sheets lacks proper invoicing and integrity.",
        },
        beats: ["Another one. A youth NGO needs member records and dues, donor contacts, and invoices, with near-zero budget and non-technical volunteers. Best pick?"],
      },
      {
        title: "Checkpoint",
        quiz: {
          q: "A two-branch milk tea shop has weak internet, suspected cash shortages, and a non-technical owner. Best pick?",
          options: ["ERPNext", "Supabase", "Suppliq", "Dolibarr"],
          answer: 2,
          explain: "Suppliq has an offline POS, recipes that auto-deduct ingredients, low-stock alerts, branch transfers, audit logs and cash-variance close-outs, plus GCash. Trade-off: no full accounting, and confirm BIR accreditation.",
        },
        beats: ["Last one for this chapter. A two-branch milk tea shop has weak internet, suspected cash shortages, and a non-technical owner. Best pick?"],
      },
    ],
  });
})();
