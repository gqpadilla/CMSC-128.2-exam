(function () {
  const Qs = [
    {
      q: "Using the history of Odoo, explain why it is offered as both a free and a paid product.",
      hint: "Think: where did it start, and what happened in 2015?",
      pts: [
        "<b>Origin:</b> 2005 TinyERP by Belgian developer Fabien Pinckaers, <b>open source</b>, for small businesses priced out of traditional ERPs.",
        "<b>Growth:</b> renamed OpenERP (2008); grew through community + partners; ~2 million users by 2013. Renamed <b>Odoo</b> (2014) to move beyond ERP (website, eCommerce, POS).",
        "<b>2015 (v9): open core.</b> Community stays free (LGPLv3); Enterprise, billed per user, adds advanced apps, Studio, mobile, hosting, upgrades, support.",
        "<b>So:</b> the free edition is a legacy of its open-source roots and feeds adoption; the paid edition funds development.",
        "<b>For a buyer:</b> Community suits technically capable small firms; Enterprise suits firms wanting support and advanced features but who must budget per-user fees.",
      ],
      say: [
        "Model answer. Start with the origin. Odoo began in 2005 as TinyERP, written by Belgian developer Fabien Pinckaers as open-source software for small businesses priced out of traditional ERPs.",
        "It was renamed OpenERP in 2008 and grew through its community and partners, reaching about two million users by 2013. In 2014 it became Odoo, to signal moving beyond ERP.",
        "From version nine in 2015, it adopted an open-core model. Community stays free and open source, while Enterprise, billed per user, adds advanced apps, Studio, mobile apps, hosting, upgrades, and support.",
        "So the free edition is a legacy of its open-source origins and drives adoption, while the paid edition funds development.",
        "And for a buyer: Community suits technically capable small firms, while Enterprise suits companies that want support and advanced features, but they must budget for per-user fees.",
      ],
    },
    {
      q: "A 3-branch coffee chain wants to go live on a new ERP in all branches at once before the December rush to “save time.” Advise them using at least two case studies.",
      hint: "Which two cases punish big bangs and bad timing?",
      pts: [
        "<b>Diagnose:</b> a big-bang cutover during peak season with no fallback.",
        "<b>Evidence 1, Jollibee:</b> big bang (2014), Oracle switched off, stress testing skipped, no delivery receipts → 72 stores closed, ≥ ₱92M lost.",
        "<b>Evidence 2, National Grid:</b> went live during Hurricane Sandy recovery because the date was “fixed” → payroll failed, 15,000 invoices stuck, close 4 → 43 days, ~$585M to stabilize.",
        "<b>Recommend:</b> pilot one branch in a quiet month; test peak-hour volume, discounts and offline mode with real menu data; train staff; run the old POS in parallel; expand only after go/no-go criteria pass.",
        "<b>Trade-off:</b> slower, but a delay costs far less than closed stores in the busiest month.",
      ],
      say: [
        "Model answer. Diagnose: the real risk is a big-bang cutover during peak season, with no fallback.",
        "Evidence one, Jollibee. It went big bang in 2014, switched off Oracle, skipped stress testing, and couldn't issue delivery receipts. Seventy-two stores closed and at least ninety-two million pesos were lost.",
        "Evidence two, National Grid. It went live during Hurricane Sandy recovery because it treated the date as fixed. Payroll failed, fifteen thousand invoices piled up, closing the books went from four to forty-three days, and stabilizing cost about five hundred eighty-five million dollars.",
        "So recommend: pilot one branch in a quiet month, test peak-hour volume, discounts, and offline mode with real menu data, train staff, keep the old system running in parallel, and expand only after go or no-go criteria pass.",
        "The trade-off: it's slower, but a delay costs far less than closed stores during the busiest month of the year.",
      ],
    },
    {
      q: "Compare MIE and Nike. Why did one succeed and the other fail?",
      hint: "Both had messy legacy systems. What differed was the method.",
      pts: [
        "<b>Same start:</b> both had fragmented legacy systems.",
        "<b>MIE (Dynamics SL)</b> treated ERP as <b>organizational change</b>: cross-functional governance, BPR, cleaned legacy data, conference room pilots, training, CAM/RAM risk tools, 7-phase rollout, legacy kept view-only.",
        "<b>Nike ($400M NSC: SAP + i2 + Siebel)</b> rushed: i2 live before SAP was ready, forecasts not validated, whole company at once → too many Air Garnetts, too few Air Jordans, $100M lost sales, ~20% stock drop.",
        "<b>The difference</b> isn't the software but the <b>method</b>: phasing, testing, integration, people.",
        "<b>Proof:</b> Nike recovered only by adopting MIE-style practice: phased geographic rollout + 140–180 hrs of training per employee.",
      ],
      say: [
        "Model answer. Both companies started in the same place: fragmented legacy systems.",
        "MIE, with Microsoft Dynamics SL, treated ERP as organizational change: cross-functional governance, BPR, cleaned legacy data, conference room pilots, end-user training, formal risk tools, a seven-phase rollout, and legacy systems kept view-only.",
        "Nike's four hundred million dollar project combined SAP, i2, and Siebel, but rushed. i2 went live before SAP was ready, forecasts weren't validated, and the whole company switched at once. The result: too many Air Garnetts, too few Air Jordans, a hundred million in lost sales, and a twenty percent stock drop.",
        "The difference is not the software. It's the method: phasing, testing, integration, and people.",
        "And the proof: Nike only recovered after adopting MIE-style practices, a phased geographic rollout and a hundred forty to a hundred eighty hours of training per employee.",
      ],
    },
    {
      q: "A 40-user distributor dislikes per-user fees and needs accounting, purchasing, 3 warehouses and CRM. Which ERP, and how would you use it?",
      hint: "Need → deciding feature → pick → why not the runner-up → trade-off.",
      pts: [
        "<b>Pick ERPNext:</b> a full ERP, no per-user pricing, nothing paywalled.",
        "<b>Use:</b> one company with a warehouse per site · Buying with PO approval workflows · Stock with item templates/variants and reorder levels · Selling + CRM for leads, quotes, orders · Accounts for GL/AP/AR.",
        "<b>Rollout:</b> clean the item master first (avoid CES's duplicate variants) · Data Import in batches · test buy → stock → invoice on a test site with real data · train users · go live module by module.",
        "<b>Why not Odoo?</b> Fits, but 40 seats are costly. <b>Why not Dolibarr?</b> Too light for multi-warehouse at this size.",
        "<b>Trade-off:</b> needs a capable implementer; budget the full TCO.",
      ],
      say: [
        "Model answer. Pick ERPNext: a full ERP with no per-user pricing and nothing paywalled.",
        "How to use it: one company with a warehouse per site, buying with purchase order approval workflows, stock with item templates, variants, and reorder levels, selling and CRM for leads, quotes, and orders, and accounts for the general ledger, payables, and receivables.",
        "Roll it out by cleaning the item master first to avoid CES's duplicate variants, importing data in batches, testing the buy-to-stock-to-invoice cycle on a test site with real data, training users, and going live module by module.",
        "Why not Odoo? It fits, but forty seats are costly. Why not Dolibarr? Too light for multiple warehouses at this size.",
        "The trade-off: it needs a capable implementer, so budget the full TCO.",
      ],
    },
    {
      q: "What lessons from Cisco's ERP implementation would you apply when building your own coffee-shop ERP on Supabase?",
      hint: "What crashed Cisco's system, and how did they fix it?",
      pts: [
        "<b>Cisco's lesson:</b> it crashed almost daily because it was tested sequentially on a <b>partially loaded database</b>.",
        "<b>So:</b> load realistic volume (months of orders) and simulate the morning rush before launch; run CRP-style sessions with baristas on the real menu.",
        "Secure <b>top-management (owner) commitment</b> and a clear contract/ownership for hosting and support (like Cisco's capability-based hardware contract).",
        "Assess customizations early; keep the old process available until stable.",
        "<b>Supabase specifics:</b> indexes and RLS policies tested under load · separate dev and production projects · an audit table via triggers.",
      ],
      say: [
        "Model answer. Cisco's system crashed nearly daily because it was tested one process at a time on a partially loaded database, so it failed under real volume.",
        "So for a Supabase build: load realistic data, like months of orders, and simulate the morning rush before launch. Run conference-room-pilot-style sessions with baristas on the real menu.",
        "Secure strong commitment from the owner, and a clear contract and ownership for hosting and support, like Cisco's capability-based hardware contract.",
        "Assess customizations early, and keep the old process available until the system is stable.",
        "And the Supabase specifics: test indexes and row level security policies under load, keep separate development and production projects, and add an audit table using triggers.",
      ],
    },
    {
      q: "Why is “a deadline is not a readiness criterion” the key lesson of the National Grid case?",
      hint: "What did they trade away to hit the date, and what did it cost?",
      pts: [
        "Program slipped Dec 2011 → Nov 2012; cost $290M → $383M.",
        "Facing another 5-month delay (+$50M), executives went live <b>during Hurricane Sandy recovery</b> despite known readiness problems.",
        "The date overrode quality evidence: weak testing, dirty data, 636 customizations, poor training → payroll, vendor payments and reporting broke; <b>~$585M</b> to stabilize, far more than the delay.",
        "<b>Lesson:</b> release decisions need objective go/no-go criteria (payroll accuracy, invoice processing, data reconciliation, trained users, rollback plan).",
        "<b>The client, not the vendor,</b> owns that decision.",
      ],
      say: [
        "Model answer. National Grid's SAP program slipped from December 2011 to November 2012, and grew from two hundred ninety to three hundred eighty-three million dollars.",
        "Facing another five-month delay and fifty million more, executives went live during Hurricane Sandy recovery, even though readiness problems were known.",
        "The go-live date overrode the quality evidence: weak testing, dirty data, six hundred thirty-six customizations, and poor training. So payroll, vendor payments, and financial reporting broke, and stabilization cost about five hundred eighty-five million, far more than the delay would have.",
        "The lesson: release decisions need objective go or no-go criteria, like payroll accuracy, invoice processing, data reconciliation, trained users, and a rollback plan.",
        "And the client, not the vendor, owns that decision.",
      ],
    },
    {
      q: "Samsung's success: what did it do before choosing software, and what should it still improve?",
      hint: "Selection, re-engineering, centralization… then Group 5's three recommendations.",
      pts: [
        "<b>Before software:</b> LG Philips' 10-member team compared Oracle EBS vs SAP on cost, time and function; <b>Hewitt Associates re-engineered HR processes first</b> (IT as a tool).",
        "Samsung <b>centralized</b> supply control under HQ and integrated planning into one concurrent plan: monthly → daily cycles.",
        "A 10-month feedback loop of process improvement, system building and pilot testing refined the system.",
        "<b>Still improve:</b> AI/ML forecasting instead of judgment + KPIs to validate ROI · change management as a funded workstream · ERP as a continuously upgraded, data-governed platform (G-ERP → N-ERP).",
      ],
      say: [
        "Model answer. Before choosing software, LG Philips used a ten-member team to compare Oracle and SAP on cost, time, and functionality, and hired Hewitt Associates to re-engineer HR processes first, treating IT as a tool, not the goal.",
        "Samsung centralized supply control under headquarters and integrated all planning into one concurrent plan, moving from monthly to daily cycles.",
        "A ten-month feedback loop of process improvement, system building, and pilot testing refined the system.",
        "What should it still improve? Group 5 argues: replace judgment-based forecasting with AI and validate the return on investment with KPIs, fund change management as its own workstream, and treat ERP as a continuously upgraded, data-governed platform, as Samsung's later G-ERP and N-ERP show.",
      ],
    },
  ];

  const scenes = [
    {
      title: "Practice essays",
      bare: true,
      cls: "title-scene",
      html: H.hero("Chapter 9 · Practice", "✍️ Seven essay questions", "For each: read the question, <b>pause and outline your answer</b>, then reveal the model answer.", 0),
      beats: [
        "Chapter nine: practice essays. You'll see seven exam-style questions. For each one, read the question, pause, and outline your own answer using the five-step frame. Then reveal the model answer and compare.",
      ],
    },
  ];
  Qs.forEach((x, i) => {
    scenes.push({
      title: `Q${i + 1}: your turn`,
      pause: "Show the model answer ▶",
      html: `<div class="big-q"${H.B(0)}>“${x.q}”</div>
        ${H.note("🤔 <b>Pause and outline your answer.</b> " + x.hint, 1, "blue")}
        ${H.frame({}, {})}`,
      beats: [`Question ${i + 1}. ${x.q.replace(/[“”]/g, "")}`, `Pause here and outline your answer. Hint: ${x.hint} When you're ready, click show the model answer.`],
    });
    scenes.push({
      title: `Q${i + 1}: model answer`,
      html: `<div class="note blue" style="font-size:17px"><b>Q${i + 1}.</b> ${x.q}</div>` + H.list(x.pts.map((p, k) => [k, p]), "compact"),
      beats: x.say,
    });
  });

  H.chapter({ title: "Practice Essays", color: "#3d5afe", scenes });
})();
