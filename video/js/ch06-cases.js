H.chapter({
  title: "The Case Studies",
  color: "#e0473c",
  scenes: [
    {
      title: "Case studies",
      bare: true,
      cls: "title-scene",
      html: `${H.hero("Chapter 6 · Exam question type 3", "Who won, who crashed, and why", "", 0)}
      ${H.note("Your professor's five guide questions, the same for every group. <b>Use them as headings in any case essay:</b><br>1. Background · 2. Problems before ERP · 3. Experience after ERP · 4. Success/failure factors · 5. What could have been done better", 1, "blue")}`,
      beats: [
        "Chapter six: the case studies. This is where ERP gets dramatic.",
        "Your professor gave every group the same five guide questions: background, problems before ERP, experience after ERP, success or failure factors, and what could have been done better. Use those five as headings in any case essay. We'll walk through each case in exactly that order.",
      ],
    },
    {
      title: "All seven cases at a glance",
      html: H.table(
        ["Case", "ERP / tools", "Outcome", "One-line lesson"],
        [
          { b: 0, on: 0, cells: ["Jollibee #ChickenSad (2014)", "Oracle → SAP (Capgemini)", "<span class='red'><b>Failure</b></span>", "Big bang + no fallback + no testing = 72 stores closed"] },
          { b: 1, on: 1, cells: ["Mesfine Industrial Eng. (MIE)", "Microsoft Dynamics SL", "<span class='green'><b>Success</b></span>", "ERP = organizational change, not software installation"] },
          { b: 2, on: 2, cells: ["Cisco Systems", "ERP after the 1994 crash (Oracle)", "<span class='green'><b>Success</b></span> after a shaky start", "Top management support + test at full data volume"] },
          { b: 3, on: 3, cells: ["Nike (2000)", "SAP + i2 + Siebel ($400M)", "<span class='red'><b>Failure</b></span>, then recovery", "Rushed big bang + bad forecasting integration = $100M lost"] },
          { b: 4, on: 4, cells: ["Samsung & LG Philips LCD", "SCM/APS, G-ERP, N-ERP; Oracle EBS + HRMS", "<span class='green'><b>Success</b></span>", "Centralize, integrate, re-engineer first; keep improving"] },
          { b: 5, on: 5, cells: ["National Grid USA (2012)", "SAP (Wipro, EY)", "<span class='red'><b>Failure</b></span>", "“A deadline is not a readiness criterion”"] },
          { b: 6, on: 6, cells: ["CES (Custom Engineering Solutions)", "Epicor", "<span class='amber'><b>Troubled</b></span>", "The software wasn't the problem; setup and rollout were"] },
        ],
        "small"
      ),
      beats: [
        "Here are all seven at a glance. Jollibee's ChickenSad in 2014: a failure. Big bang, no fallback, no testing, and seventy-two stores closed.",
        "Mesfine Industrial Engineering, or MIE, in Ethiopia: a success. The lesson is that ERP is organizational change, not just installing software.",
        "Cisco: a success after a shaky start. Top management support, and testing at full data volume.",
        "Nike in 2000: a failure, then a recovery. A rushed big bang plus bad forecasting integration cost a hundred million dollars in sales.",
        "Samsung and LG Philips: a success. Centralize, integrate, and re-engineer your processes first, then keep improving.",
        "National Grid USA in 2012: a failure, with the famous lesson, a deadline is not a readiness criterion.",
        "And CES, the case exercise: troubled. The software wasn't the problem. The setup and rollout were.",
      ],
    },
    // ---------------- JOLLIBEE ----------------
    {
      title: "Jollibee #ChickenSad (2014): what happened",
      html: `${H.flow(
        [
          { b: 0, label: "Oracle", sub: "Supply chain + store deliveries; years of custom code", color: "var(--muted)" },
          { b: 1, label: "Dispute → SAP", sub: "Whole supply chain moved to SAP in 2014", color: "var(--blue)" },
          { b: 2, label: "“Go big bang”", sub: "CIO Larry Matias. Capgemini's 16-month plan discarded; live immediately", color: "var(--red)" },
          { b: 4, label: "No delivery receipts", sub: "ChickenJoy & spaghetti couldn't be delivered, despite 6 days of stock", color: "#7a2018" },
        ],
        "small"
      )}
      ${H.note("<b>Integrator red flags:</b> Capgemini had no significant local SAP experience and no prior PH projects; it recruited heavily and brought in staff unfamiliar with local practice. <b>An insider's warning was ignored.</b>", 3, "red")}
      ${H.stats([
        { b: 5, num: "72", label: "stores closed", color: "var(--red)" },
        { b: 5, num: "≥ ₱92M", label: "lost (6% of sales, first 7 days of Aug)", color: "var(--red)" },
        { b: 5, num: "₱500M → ₱600M", label: "ERP switch cost", color: "var(--red)" },
      ])}`,
      beats: [
        "Let's start with the lecture case you need to know cold: Jollibee's ChickenSad. Jollibee ran its supply chain, including deliveries to stores, on Oracle, with years of custom programming.",
        "After a dispute with Oracle, it decided to move the entire supply chain to SAP in 2014.",
        "The CIO, Larry Matias, ordered the contractor to go big bang. The integrator, Capgemini, had planned a sixteen-month timetable, but Jollibee switched off Oracle and went live with SAP immediately.",
        "There were red flags. Capgemini had no significant local SAP experience and no previous Philippine projects. It recruited heavily and brought in people unfamiliar with local practices. An insider raised the alarm, but was ignored.",
        "The result? The central kitchen, the commissary, couldn't issue delivery receipts. So ChickenJoy and spaghetti couldn't be delivered to stores, even though there were six days of stock sitting there.",
        "Seventy-two stores closed. Jollibee lost six percent of sales in at least the first week of August, at least ninety-two million pesos. And the ERP switch cost five hundred million, then six hundred million pesos.",
      ],
    },
    {
      title: "Jollibee: what went wrong, and the lessons",
      html: H.row(
        `<h3 class="red" style="margin:0">What went wrong</h3>` +
          H.list(
            [
              [0, "Old system <b>turned off</b>, no fallback"],
              [1, "<b>Not properly tested</b> (stress testing probably skipped)"],
              [2, "Users <b>probably not trained</b>"],
              [3, "<b>No realistic plan or budget</b> (needs 2–3 years)"],
            ],
            "compact"
          ) +
          H.note("<b>Blame is shared:</b> an inexperienced integrator + Jollibee rushing and skipping standard precautions.", 4, "red"),
        `<h3 class="green" style="margin:0">Lessons to quote</h3>` +
          H.list(
            [
              [5, "Don't rush: realistic plan, timeline, budget"],
              [5, "Keep the old system running as a backup"],
              [5, "Test: functional, integration, stress"],
              [5, "Train users before go-live"],
              [6, "Vet the implementer; heed insiders' warnings"],
              [6, "Leaders must listen to dissent: <b>ego is a project risk</b>"],
            ],
            "compact"
          )
      ),
      beats: [
        "So what went wrong? One: the old system was turned off with no fallback.",
        "Two: the new system wasn't properly tested. Stress testing, checking whether it can handle a high volume of transactions, was probably skipped.",
        "Three: users were probably not properly trained.",
        "Four: there was no realistic implementation plan or budget. A project like this needs two to three years.",
        "Who's to blame? It's shared. The integrator was new and lacked local knowledge, and Jollibee rushed and skipped standard precautions.",
        "The lessons: don't rush, keep the old system as a backup, test thoroughly, and train users before go-live.",
        "And vet your implementer, listen to insiders' warnings, and leaders should listen to dissent. Not wanting to look wrong is itself a project risk.",
      ],
    },
    // ---------------- MIE ----------------
    {
      title: "Group 1 — MIE (Ethiopia): background & problems",
      html: `${H.caseStrip(1)}
      ${H.note("<b>Background:</b> Mesfine Industrial Engineering, founded <b>1992</b>. Metal construction and electromechanical engineering: complex, <b>project-driven</b> fabrication across multiple sites.", 0, "blue")}
      ${H.flow(
        [
          { b: 1, label: "5+ legacy systems", sub: "MERLIN (scheduling), CCA (cost accounting), commercial, financial, procurement; different databases and file formats", color: "var(--red)" },
          { b: 2, label: "Fragmented data", sub: "", color: "var(--red)" },
          { b: 2, label: "Poor visibility", sub: "", color: "var(--amber)" },
          { b: 2, label: "Coordination problems", sub: "", color: "var(--amber)" },
          { b: 2, label: "Weak decisions", sub: "+ inventory & stock-taking issues", color: "#7a2018" },
        ],
        "small"
      )}
      ${H.note("<b>ERP chosen:</b> Microsoft Dynamics SL (it suits project-driven organizations), implemented by internal <b>cross-functional teams</b> + an external consultant.", 3, "green")}`,
      beats: [
        "Now the success stories, starting with Group 1: Mesfine Industrial Engineering, or MIE, in Ethiopia. Founded in 1992, it does metal construction and electromechanical engineering. That's complex, project-driven fabrication across multiple sites.",
        "Before ERP, it was fragmented: five or more separate legacy systems. MERLIN for scheduling, which was prone to manual manipulation. CCA for cost accounting. Plus separate commercial, financial, and procurement systems, all with different databases and file formats.",
        "Here's the chain to remember: fragmented systems led to fragmented data, which led to poor visibility, which led to coordination problems, which led to weak decisions.",
        "MIE chose Microsoft Dynamics SL, because it suits project-driven organizations, and implemented it with internal cross-functional teams, meaning people from many departments, plus an external consultant.",
      ],
    },
    {
      title: "MIE: three challenges and a 7-phase rollout",
      html: `${H.cards(
        [
          { b: 0, icon: "🧑‍🤝‍🧑", title: "Cultural", body: "Staff attached to legacy systems → company-wide improvement message, more training, breaking down silos.", color: "var(--purple)" },
          { b: 1, icon: "🔁", title: "Business", body: "Dynamics SL needed a rigid structure → <b>BPR</b>: map current processes → find issues → test against Dynamics SL → remap.", color: "var(--blue)" },
          { b: 2, icon: "🧹", title: "Technical", body: "Data accuracy → retrieve, normalize and screen legacy data; temporarily interface some legacy systems; keep CAD where conversion was too costly.", color: "var(--teal)" },
        ],
        3,
        "tiny"
      )}
      ${H.flow(
        [
          { b: 3, label: "1 Kick-off", sub: "2 days" },
          { b: 3, label: "2 Blueprint", sub: "System definition, data prep (31)" },
          { b: 3, label: "3 Build in waves", sub: "(27)" },
          { b: 4, label: "4 Conference Room Pilot", sub: "Production & purchasing (17)" },
          { b: 4, label: "5 Training", sub: "End users (11)" },
          { b: 5, label: "6 Go-live prep", sub: "Data reconciliation (10)" },
          { b: 5, label: "7 Go-live", sub: "Legacy kept <b>view-only</b> (16)" },
        ],
        "small"
      )}`,
      beats: [
        "MIE faced three challenges. Cultural: staff were attached to their old systems. The response was a company-wide message about improvement, more training, and breaking down departmental silos.",
        "Business: Dynamics SL needed a rigid structure that some practices didn't fit. The response was BPR, business process re-engineering. They mapped current processes, found the issues, tested them against Dynamics SL, and remapped them to fit.",
        "Technical: data accuracy. They retrieved, normalized, and screened the old data, temporarily connected some legacy systems, and kept the CAD design system where converting it cost too much.",
        "Then a seven-phase rollout. One, project kick-off. Two, system definition and a business blueprint. Three, building the environment in waves.",
        "Four, a conference room pilot in production and purchasing. Five, end-user training.",
        "Six, go-live preparation with data reconciliation. And seven, go-live, while keeping the old systems in view-only mode for comparison. That's phased, pilot, and parallel all in one.",
      ],
    },
    {
      title: "MIE: results and the 6 success factors",
      html: H.row(
        `${H.stats([
          { b: 0, num: "50+", label: "Dynamics SL licenses" },
          { b: 0, num: "15", label: "weekly MRP runs by plant" },
          { b: 0, num: "2 TB+", label: "storage" },
        ])}
        ${H.note("Integrated finance, production, inventory and projects; better on-time delivery promises. <b>Still hard:</b> resistance, process redesign, data migration, delays.", 0, "green")}
        ${H.quote("Go-live is the beginning of optimization, not the end.", "MIE, what could be better", 3)}`,
        `${H.list(
          [
            [1, "<b>Governance</b> (cross-functional structure)"],
            [1, "<b>Redesign</b> (BPR)"],
            [1, "<b>Phased rollout</b>"],
            [1, "<b>Pilot testing</b>"],
            [1, "<b>Training</b>"],
            [2, "<b>Risk management:</b> CAM (30-question Characteristics Analysis Method) and RAM (21-item risk register: resistance, data loading, insufficient stress testing, post-go-live support)"],
          ],
          "compact num"
        )}`
      ),
      beats: [
        "After ERP, MIE had over fifty Dynamics SL licenses, fifteen weekly MRP runs by plant, and over two terabytes of storage. Finance, production, inventory, and projects were integrated, with better on-time delivery promises. Some things were still hard, like resistance and data migration.",
        "Its six success factors: governance through a cross-functional structure, redesign through BPR, a phased rollout, pilot testing, training,",
        "and risk management, using two formal tools. CAM, a thirty-question characteristics analysis, and RAM, a twenty-one item risk register covering resistance, data loading, insufficient stress testing, and post-go-live support.",
        "What could be better? Permanent ERP governance after go-live, continuous user development, and ongoing KPI and risk reviews. As they put it, go-live is the beginning of optimization, not the end.",
      ],
    },
    // ---------------- CISCO ----------------
    {
      title: "Group 2 — Cisco Systems: the crash that forced ERP",
      html: `${H.caseStrip(1)}
      ${H.row(
        H.note("<b>Background:</b> founded <b>1984</b> by Leonard Bosack and Sandy Lerner; pioneered multiprotocol routers; first hit the AGS router (1986); once the world's most valuable company (>$500B) before the dot-com crash (March 2000); bought Splunk for $28B (2024).", 0, "blue"),
        H.note("<b>Before ERP:</b> one UNIX legacy package for finance, manufacturing and order entry: no redundancy, unreliable, crashed under volume. Each unit made its own IT decisions; everyone kept “band-aiding”; nobody wanted to bring a costly proposal to the board.", 1, "red")
      )}
      ${H.big("Jan 1994: total legacy failure → company shut down for ~2 days", 2, "")}`,
      cls: "",
      beats: [
        "Group 2: Cisco Systems. Founded in 1984 by Leonard Bosack and Sandy Lerner, Cisco pioneered network routers, and at one point, just before the dot-com crash in 2000, it was the world's most valuable company. Note: the group's slide says 1990, but it actually happened in March 2000.",
        "Before ERP, one old UNIX-based package handled finance, manufacturing, and order entry. It had no redundancy, was unreliable, and crashed under heavy volume. Each business unit made its own IT decisions, everyone kept band-aiding the problems, and nobody wanted to bring an expensive replacement proposal to the board.",
        "Then, in January 1994, the legacy system failed completely, and the whole company shut down for almost two days. That forced the ERP decision.",
      ],
    },
    {
      title: "Cisco: the shaky start, the fix, the lessons",
      html: H.row(
        `${H.note("<b>After go-live:</b> the system went down <b>nearly once a day</b>. Why? Developers had tested processes <b>one at a time on a partially loaded database</b>, so the hardware's weakness under full load was missed.", 0, "red")}
         ${H.note("<b>The fix:</b> a long-term deal making the hardware vendor responsible for hardware problems (a <b>capability-based contract</b>); stable in ~<b>3 months</b>. Conference Room Pilots iterated the design; it worked well and <b>stayed on budget</b>.", 1, "green")}
         ${H.note("<i>Original Harvard case (not on the slides):</i> Oracle apps, KPMG as integrator, ~9 months, ~$15M, live early 1995.", 4, "blue")}`,
        `<h3 style="margin:0" class="green">Success factors</h3>${H.list(
          [
            [2, "Strong <b>top-management support</b>"],
            [2, "Best team members selected"],
            [2, "Strategic partnering & contract negotiation"],
            [2, "Hybrid implementation methodology"],
            [2, "Capability-based hardware contract"],
          ],
          "compact"
        )}<h3 style="margin:0" class="amber">Could be better</h3>${H.list(
          [
            [3, "Assess customization needs earlier"],
            [3, "Modify legacy systems early"],
            [3, "<b>Test at full volume</b> so problems appear before go-live"],
          ],
          "compact"
        )}`
      ),
      beats: [
        "Cisco's ERP had a shaky start. After go-live, the system went down nearly once a day. The cause: developers had tested processes one at a time, on a partially loaded database. So they never saw how the hardware behaved under Cisco's real transaction volume.",
        "The fix: Cisco negotiated a long-term deal that made the hardware vendor responsible for hardware problems, called a capability-based contract. Stability was fixed in about three months. Conference room pilots refined the design, and in the end the system worked well and stayed on budget.",
        "Success factors: strong top-management support, picking the best team members, strategic partnering and contract negotiation, a hybrid implementation method, and that hardware contract.",
        "What could be better: assess customization needs earlier, modify legacy systems early, and above all, test at full volume, so problems show up before go-live, not after.",
        "Extra context, if you want it: in the original Harvard case, Cisco used Oracle with KPMG as the integrator, about nine months, and about fifteen million dollars, going live in early 1995. Cite that as the original case.",
      ],
    },
    // ---------------- NIKE ----------------
    {
      title: "Nike (2000): the $400M supply chain project",
      html: `${H.caseStrip(0)}
      ${H.row(
        H.note("<b>Background:</b> founded <b>1957</b> by Phil Knight as Blue Ribbon Sports; renamed Nike in 1971 (Greek goddess of victory). Marketing beat Adidas/Reebok, but global scale made the supply chain too complex: <b>100+ countries on one aging order system</b>.", 0, "blue"),
        H.note("<b>Problems before:</b> needed to forecast demand and manage purchase orders; planning cycles with Manugistics stretched to <b>9 months</b>; the legacy setup made new software hard to add.", 1, "red")
      )}
      ${H.flow(
        [
          { b: 2, label: "SAP", sub: "ERP core", color: "var(--blue)" },
          { b: 2, label: "i2 Technologies", sub: "SCM demand planning (~$10M), replacing Manugistics", color: "var(--purple)" },
          { b: 2, label: "Siebel", sub: "CRM", color: "var(--teal)" },
        ],
        "small"
      )}
      ${H.note("<b>1998 Nike Supply Chain (NSC) project: $400M.</b> Goals: cut lead times, produce new products in weeks, avoid overproduction, leaner inventory, scale hits fast.", 3, "green")}`,
      beats: [
        "The Nike case, presented by Burwell, Satinitigan, and Talagon. Nike was founded in 1957 by Phil Knight as Blue Ribbon Sports, and renamed Nike in 1971, after the Greek goddess of victory. Its marketing beat Adidas and Reebok, but at global scale the supply chain got too complex. Over a hundred countries relied on one aging order system.",
        "Nike needed to forecast demand and manage purchase orders, but planning cycles with its old tool, Manugistics, stretched to nine months.",
        "So in 1998 it launched the Nike Supply Chain project, combining three systems: SAP as the ERP core, i2 Technologies for demand planning, at about ten million dollars, and Siebel for CRM.",
        "The whole project cost four hundred million dollars. The goals: cut lead times, produce new products in weeks, avoid overproduction, keep inventory lean, and scale up hits fast.",
      ],
    },
    {
      title: "Nike: what went wrong, and the recovery",
      html: H.row(
        `${H.list(
          [
            [0, "i2 forecasts <b>not validated</b> against legacy systems"],
            [0, "i2 launched <b>before the SAP core was ready</b> (a broken handoff)"],
            [0, "<b>Big bang</b> company-wide instead of region by region"],
            [0, "<b>9-month blind spot</b> (stores pre-ordered 6 months out)"],
          ],
          "compact"
        )}
        <div class="cards" style="--cols:2"${H.B(1)}>
          <div class="card" style="--c:var(--red)"><div class="icon">👟📦📦📦</div><h3>Air Garnett</h3><div class="body">Unpopular, but <b>overproduced</b></div></div>
          <div class="card" style="--c:var(--blue)"><div class="icon">👟❌</div><h3>Air Jordan</h3><div class="body">In demand, but <b>underproduced</b></div></div>
        </div>
        ${H.stats([
          { b: 2, num: "$100M", label: "lost sales", color: "var(--red)" },
          { b: 2, num: "~20%", label: "overnight stock drop", color: "var(--red)" },
          { b: 2, num: "28%", label: "Q3 earnings miss", color: "var(--red)" },
        ])}`,
        `<h3 style="margin:0" class="green">Recovery</h3>${H.list(
          [
            [3, "Consultants hired"],
            [3, "Short/medium planning moved to SAP's forecasting"],
            [3, "<b>140–180 hours of training per employee</b>"],
            [3, "<b>Phased geographic rollout</b>, ~6 years instead of 2–3"],
          ],
          "compact"
        )}<h3 style="margin:0" class="blue">Lessons</h3>${H.list(
          [
            [4, "Understand business requirements first"],
            [4, "Phased, not big bang"],
            [4, "Evaluate integration with existing systems"],
            [4, "Manage changes in processes and responsibilities"],
          ],
          "compact"
        )}`
      ),
      beats: [
        "In June 2000 it went wrong. The i2 forecasts weren't validated against the legacy systems. i2 went live before the SAP core was ready, so the handoff between them broke. It was a big bang across the company instead of region by region. And because stores pre-ordered six months out, there was a nine-month blind spot.",
        "The result: one engine, two opposite mistakes. Nike overproduced the unpopular Air Garnett, and underproduced the in-demand Air Jordans.",
        "In early 2001: a hundred million dollars in lost sales, about a twenty percent overnight stock drop, a twenty-eight percent earnings miss, and shareholder lawsuits over executive stock sales.",
        "The recovery: Nike hired consultants, moved planning to SAP's forecasting, gave employees a hundred forty to a hundred eighty hours of training each, and rolled out in phases by geography, which took about six years instead of two or three.",
        "The lessons: understand business requirements first, phase it instead of big bang, evaluate integration with existing systems, and manage changes in people's processes and responsibilities.",
      ],
    },
    // ---------------- SAMSUNG / LG ----------------
    {
      title: "Group 5 — Samsung Electronics & LG Philips LCD: the problems",
      html: H.vs(
        {
          title: "Samsung Electronics",
          color: "var(--blue)",
          body: `<p style="margin:0 0 8px;font-size:16px">Founded 1969; ~160,000 employees in 60 countries; semiconductors, telecom, appliances, LCD.</p>${H.list([
            [1, "Decentralized supply control by region"],
            [1, "Unreliable demand forecasts (distorted sales input)"],
            [1, "No unified data standards; no strategic inventory planning"],
            [1, "Unreliable delivery dates; an industry slump squeezed margins"],
          ])}`,
        },
        {
          title: "LG Philips LCD",
          color: "var(--purple)",
          body: `<p style="margin:0 0 8px;font-size:16px">1999 joint venture of Philips and LG Electronics; top LCD panel supplier (renamed LG Display, 2008).</p>${H.list([
            [2, "Independent departments with different systems → duplicated, inconsistent data"],
            [2, "Scattered HR/payroll data re-keyed between systems"],
            [2, "No online access, so HR was flooded with report requests"],
          ])}`,
        },
        0,
        2
      ),
      beats: [
        "Group 5, presented by Eco, Lara, and Padilla: Samsung Electronics and LG Philips LCD. Samsung was founded in 1969, with about a hundred sixty thousand employees in sixty countries.",
        "Samsung's problems: supply was controlled separately by each region, demand forecasts were unreliable because sales input was distorted, there were no unified data standards and no strategic inventory planning, and delivery dates were unreliable. An industry slump exposed the inefficiency.",
        "LG Philips LCD, a 1999 joint venture between Philips and LG, had independent departments with different systems, causing duplicated and inconsistent data. HR and payroll data was re-typed between systems, and with no online access, HR was flooded with report requests.",
      ],
    },
    {
      title: "Samsung & LG: what success looked like", cls: "dense",
      html: H.row(
        `${H.stats([
          { b: 0, num: "Monthly → Daily", label: "Samsung planning cycle, with real-time info", color: "var(--green)" },
          { b: 0, num: "3 wks → <1 wk", label: "lead time", color: "var(--green)" },
        ])}
        ${H.note("<b>LG Philips:</b> less manual HR work; <b>employee self-service</b> (pay, benefits, training sign-up); managers generate their own reports; staff moved to strategic work.", 1, "green")}
        ${H.quote("A successful ERP is 20% technology, 80% people and data.", "Group 5", 4)}`,
        `${H.list(
          [
            [2, "<b>Centralize & integrate:</b> HQ strategic marketing controls local groups; one concurrent plan on a single system"],
            [2, "<b>Rigorous selection:</b> a 10-member team compared Oracle EBS vs SAP; <b>Oracle won</b> on multi-language, multi-time-zone, parallel servers, centralized design"],
            [2, "<b>Re-engineer first:</b> Hewitt Associates redesigned HR processes <i>before</i> building (IT as a tool, not the goal)"],
            [2, "<b>Feedback loop</b> of process improvement, building and pilot tests over 10 months (Jan–Nov 2003); job model: 4 / 17 / 57 / 258"],
            [3, "<b>Kept improving:</b> Samsung SCM/APS → G-ERP → <b>N-ERP</b> (2021–22, SAP, 120 offices, RPA/OCR/ML). LG: 440 processes across 83 subsidiaries (2009); now S/4HANA & AI factories"],
          ],
          "compact"
        )}
        ${H.note("<b>Could be better:</b> AI/ML forecasting + KPIs to prove ROI · change management as a funded workstream (43% of firms cite adoption as the #1 risk) · continuous upgrades + data governance (SAP ECC support ends 2027).", 3, "")}`
      ),
      beats: [
        "After ERP and supply chain systems, Samsung's planning cycle went from monthly to daily, with real-time information. Global manufacturing and sales were planned together in one system, and lead time dropped from three weeks to under one.",
        "At LG Philips: less manual HR work, and employee self-service, so staff could check their own pay and benefits and sign up for training. Managers generated their own reports, freeing HR for strategic work.",
        "The success factors: centralization and integration, with one concurrent plan on a single system. Rigorous selection: a ten-member team compared Oracle and SAP, and Oracle won on multi-language and multi-time-zone support. They re-engineered HR processes first, with the consultants Hewitt Associates, treating IT as a tool, not the goal. And a ten-month feedback loop of improvement, building, and pilot testing.",
        "They also kept improving: Samsung went from supply chain planning, to a global ERP, to N-ERP in 2021, with SAP across a hundred twenty offices and automation. What could be better: AI forecasting with KPIs to prove the return on investment, funded change management, and continuous upgrades with data governance.",
        "Group 5's quote to remember: a successful ERP is twenty percent technology and eighty percent people and data.",
      ],
    },
    // ---------------- NATIONAL GRID ----------------
    {
      title: "National Grid USA (2012): background & timeline",
      html: `${H.caseStrip(0)}
      ${H.note("<b>Background:</b> regulated electricity and gas utility in Massachusetts, New York and Rhode Island (part of UK-based National Grid). The 2007 KeySpan acquisition left <b>two sets of systems</b>; duplicated processes; significant <b>audit deficiencies</b>. SAP promised one platform, consistent data, standard workflows and stronger controls.", 0, "blue")}
      ${H.timeline([
        { b: 1, on: 1, when: "2008", what: "Initiation; Deloitte hired; budget <b>$290M</b>" },
        { b: 2, on: 2, when: "Partner switch", what: "EY program management, <b>Wipro</b> systems integrator" },
        { b: 3, on: 3, when: "Dec 2011 →", what: "Original go-live slips: July → Oct → <b>Nov 2012</b>; cost <b>$383M</b>" },
        { b: 4, on: 4, when: "Nov 2012", what: "<b>Goes live during Hurricane Sandy recovery</b> instead of waiting ≥5 months (+$50M). Readiness problems were known, but the date was treated as fixed." },
      ], "small")}`,
      beats: [
        "Now the case from your group, presented by Caro, Cimanes, and Medina: National Grid USA. It's a regulated electricity and gas utility in Massachusetts, New York, and Rhode Island. A 2007 acquisition left it with two sets of financial and operating systems, duplicated processes, and significant audit problems. SAP promised one platform, consistent data, and stronger controls.",
        "The project began in 2008 with Deloitte and a budget of two hundred ninety million dollars.",
        "Then the partners switched: EY for program management, and Wipro as the systems integrator.",
        "The original go-live of December 2011 slipped, to July, to October, then November 2012. The cost grew to three hundred eighty-three million dollars.",
        "And then the fateful decision. Hurricane Sandy hit, and instead of waiting at least five more months for the next window, which would have cost about fifty million dollars more, executives went live during the hurricane recovery. Readiness problems were known, but optimism and pressure treated the date as fixed.",
      ],
    },
    {
      title: "National Grid: the aftermath",
      html: `${H.stats([
        { b: 0, num: ">$6M", label: "unrecovered payroll overpayments; $12M settlements; late W-2s", color: "var(--red)" },
        { b: 1, num: "15,000", label: "vendor invoices unprocessable two months later", color: "var(--red)" },
        { b: 2, num: "4 → 43 days", label: "to close the books (hurt short-term borrowing)", color: "var(--red)" },
      ])}
      ${H.bars(
        [
          { b: 3, label: "Original budget", value: 290, display: "$290M", color: "var(--blue)" },
          { b: 3, label: "Final project cost", value: 383, display: "$383M", color: "var(--amber)" },
          { b: 4, label: "Delay they avoided", value: 50, display: "+$50M", color: "var(--green)" },
          { b: 4, label: "Cleanup afterward", value: 585, display: "~$585M", color: "var(--red)" },
        ],
        585
      )}
      ${H.note("Stabilization: ~450 payroll, 200 supply-chain and 200 finance contractors at ~<b>$30M/month</b>, for 2+ years: <b>a second project</b>.", 4, "red")}`,
      beats: [
        "The aftermath was brutal. Payroll broke: people were underpaid, overpaid, or not paid at all. Over six million dollars of overpayments were never recovered, there were twelve million dollars in settlements, and tax forms went out late.",
        "Vendors suffered too: two months later, fifteen thousand supplier invoices still couldn't be processed, and inventory data was unreliable.",
        "And closing the books each month went from four days to forty-three days, which hurt the company's ability to borrow money short-term.",
        "Look at the money. The budget was two hundred ninety million, and the project ended at three hundred eighty-three million.",
        "They went live to avoid a fifty million dollar delay. But cleaning up cost about five hundred eighty-five million, with hundreds of contractors at around thirty million dollars a month for over two years. The cleanup was basically a second project.",
      ],
    },
    {
      title: "National Grid: why it failed, and who's to blame",
      html: H.row(
        `<h3 style="margin:0" class="red">Why it failed</h3>${H.list(
          [
            [0, "<b>636 RICEFW customizations</b> (far more complex than National Grid UK)"],
            [0, "<b>Weak testing:</b> tested where it worked; fixes not retested"],
            [0, "Poor legacy data · ineffective training · little validation by operations staff"],
            [0, "Unclear ownership in a multi-partner model; partners lacked US-utility SAP experience"],
            [0, "<b>Timeline over quality.</b> Sandy made it harder but didn't create the defects."],
          ],
          "compact"
        )}${H.note("<b>Shared blame:</b> NGUSA (final decision, readiness, ownership) · EY (oversight, escalating risks) · Wipro (integration quality, testing) · SAP/auditors (oversight). <i>“A vendor can build the system, but the client owns business readiness and the release decision.”</i>", 1, "red")}`,
        `<h3 style="margin:0" class="green">Could be better</h3>${H.list(
          [
            [2, "Simplify the design; use standard SAP"],
            [2, "Utility-experienced partners"],
            [2, "Clean data; validate requirements with operations staff"],
            [2, "<b>Test for failure:</b> edge, negative and volume tests, cutover rehearsals, regression"],
            [2, "<b>Hard go/no-go gates</b>; phased release, parallel runs, rollback; no cutover during emergencies"],
          ],
          "compact"
        )}${H.quote("A deadline is not a readiness criterion.", "National Grid lesson", 3)}`
      ),
      beats: [
        "Why did it fail? Six hundred thirty-six customizations, which is called RICEFW, short for reports, interfaces, conversions, enhancements, forms, and workflows. That made it far more complex than National Grid's UK system. Testing was weak: they tested where it worked, and didn't retest fixes. Legacy data was poor, training was ineffective, and operations staff barely validated it. Ownership was unclear across multiple partners who lacked US utility experience. And the timeline won over quality. The hurricane made it harder, but it didn't create the defects.",
        "Blame is shared. National Grid made the final decision and owned readiness. EY owned oversight, Wipro owned integration quality and testing, and SAP and auditors had oversight roles. The key line: a vendor can build the system, but the client owns business readiness and the release decision.",
        "What could have been better: simplify the design and use standard SAP, hire utility-experienced partners, clean the data, test for failure with edge cases, negative tests, volume tests, cutover rehearsals, and regression tests, and use hard go or no-go gates, phased releases, parallel runs, and a rollback plan. And never cut over during an emergency.",
        "Which brings us to the most quotable line in the whole course: a deadline is not a readiness criterion.",
      ],
    },
    // ---------------- CES ----------------
    {
      title: "CES case exercise (Epicor)",
      html: H.row(
        `${H.note("CES implemented Epicor in its smaller <b>ECS division</b> first. Go-live forced on a <b>fixed date</b>; much of the first <b>9 months ran on paper and Excel</b>.", 0, "blue")}
        ${H.stats([
          { b: 1, num: "40%", label: "of sales: product returns at one point", color: "var(--red)" },
          { b: 1, num: "1–2 / 5", label: "users' rating (vs the CFO's 4–5 / 5!)", color: "var(--red)" },
        ])}
        ${H.quote("The software was not the main problem; setup and rollout were.", "CES lesson", 4)}`,
        `<h3 style="margin:0" class="red">Root causes</h3>${H.list(
          [
            [2, "Messy legacy data: a new BOM copied for every order → thousands of variants; <b>170,000 part numbers purged without an audit</b>"],
            [2, "Two divisions set up as <b>separate companies</b> (internal transfers showed as external sales)"],
            [2, "Training/testing on <b>vendor sample data</b>"],
            [2, "<b>$500K budget</b> based on $250K software; declined implementation services"],
            [3, "Fixed date, no go/no-go gates · IT manager: responsibility without authority · no fallback"],
          ],
          "compact"
        )}${H.note("<b>Fixes:</b> product variants, not copies · archive, don't delete · correct company/branch structure · test on a copy of real data · full TCO · modular rollout with gates · approval workflows & audit trails · parallel run.", 4, "green")}`
      ),
      beats: [
        "Finally, the CES case exercise. Custom Engineering Solutions implemented Epicor in its smaller ECS division first. Go-live was forced on a fixed date, and for much of the first nine months people worked on paper and Excel.",
        "At one point, product returns hit forty percent of sales. Users rated the system one or two out of five, while the CFO rated it four or five. That gap tells you a lot.",
        "The root causes: messy legacy data. They'd copied a new bill of materials for every order, creating thousands of obsolete variants, and then purged a hundred seventy thousand part numbers without an audit. The two divisions were set up as separate companies, so internal transfers looked like external sales. Training and testing used the vendor's sample data instead of real data. And the budget was five hundred thousand dollars, based on two hundred fifty thousand dollars of software, while declining implementation help.",
        "On top of that: a fixed date with no go or no-go gates, an IT manager with responsibility but no authority, and no fallback.",
        "The lesson: the software wasn't the main problem. Setup and rollout were. The fixes: use product variants instead of copies, archive instead of deleting, set up the company structure correctly, test on a copy of real data, budget the full TCO, roll out module by module with gates, use approval workflows and audit trails, and run in parallel.",
      ],
    },
    // ---------------- CROSS-CASE ----------------
    {
      title: "Cross-case comparison: patterns examiners love",
      html: H.table(
        ["Theme", "✅ Success evidence", "❌ Failure evidence"],
        [
          { b: 0, on: 0, cells: ["Rollout strategy", "MIE phased waves + CRP; Samsung/LG pilot loop", "Jollibee & Nike big bang; National Grid single cutover"] },
          { b: 0, on: 0, cells: ["Testing", "MIE pilots; Cisco CRPs (eventually)", "Cisco partial-database tests; Nike untested at volume; National Grid tested only success paths"] },
          { b: 1, on: 1, cells: ["Data", "MIE normalized & screened legacy data", "National Grid dirty data; CES purge of 170,000 parts"] },
          { b: 1, on: 1, cells: ["People / change", "MIE training + culture work; LG self-service", "National Grid ineffective training; Jollibee untrained users"] },
          { b: 2, on: 2, cells: ["Leadership", "Cisco top-management support; Samsung clear strategy", "Jollibee CIO ignored warnings; National Grid executive pressure"] },
          { b: 2, on: 2, cells: ["Partners", "LG Philips used Hewitt; Cisco strong vendor contract", "Capgemini lacked local SAP experience; National Grid partner switches"] },
          { b: 3, on: 3, cells: ["Process vs customization", "MIE and LG did BPR before building", "National Grid 636 RICEFW; Cisco heavy customization"] },
          { b: 3, on: 3, cells: ["Fallback", "MIE kept legacy view-only", "Jollibee switched Oracle off"] },
          { b: 3, on: 3, cells: ["After go-live", "Samsung G-ERP → N-ERP continuous improvement", "National Grid $585M stabilization"] },
        ],
        "tiny"
      ),
      beats: [
        "Now let's zoom out and compare the cases by theme. This is gold for compare-and-contrast questions. On rollout: MIE's phased waves and Samsung's pilot loop succeeded, while the big bangs of Jollibee and Nike, and National Grid's single cutover, failed. On testing: pilots worked, while partial or happy-path testing failed at Cisco, Nike, and National Grid.",
        "On data: MIE cleaned its data, while National Grid and CES didn't. On people: MIE trained and LG offered self-service, while National Grid and Jollibee had untrained users.",
        "On leadership: Cisco had top-management support and Samsung had a clear strategy, while Jollibee's CIO ignored warnings and National Grid's executives applied pressure. On partners: LG used Hewitt and Cisco had a strong contract, while Capgemini lacked local experience.",
        "On process versus customization: MIE and LG re-engineered before building, while National Grid piled on six hundred thirty-six customizations. On fallback: MIE kept its old systems view-only, while Jollibee switched Oracle off. And after go-live: Samsung kept improving, while National Grid spent five hundred eighty-five million just to stabilize.",
      ],
    },
    {
      title: "Checkpoint",
      quiz: {
        q: "Cisco's new ERP crashed almost daily after go-live. What was the root cause?",
        options: [
          "Users weren't trained",
          "It was tested step by step on a partially loaded database, so full-volume hardware limits were missed",
          "The vendor went bankrupt",
          "It was rolled out region by region",
        ],
        answer: 1,
        explain: "Developers tested processes sequentially on a partial database. The fix was a capability-based hardware contract and full-volume testing, stable in about 3 months.",
      },
      beats: ["Checkpoint. Cisco's new ERP crashed almost daily after go-live. What was the root cause?"],
    },
    {
      title: "Checkpoint",
      quiz: {
        q: "Nike's i2 system “made two opposite mistakes at once.” What were they?",
        options: [
          "Overpaid staff and underpaid vendors",
          "Overproduced unpopular Air Garnetts and underproduced in-demand Air Jordans",
          "Closed 72 stores and opened 72 new ones",
          "Overestimated TCO and underestimated savings",
        ],
        answer: 1,
        explain: "Unvalidated i2 forecasts, launched before the SAP core was ready in a big bang, produced too many Air Garnetts and too few Air Jordans: $100M lost sales and a ~20% stock drop.",
      },
      beats: ["Next. Nike's i2 system made two opposite mistakes at once. What were they?"],
    },
    {
      title: "Checkpoint",
      quiz: {
        q: "Which case is the source of the lesson “a deadline is not a readiness criterion”?",
        options: ["Jollibee", "MIE", "National Grid USA", "Samsung"],
        answer: 2,
        explain: "National Grid went live during Hurricane Sandy recovery to avoid a 5-month, $50M delay, despite known readiness problems. Stabilization then cost about $585M.",
      },
      beats: ["And another. Which case gave us the lesson, a deadline is not a readiness criterion?"],
    },
    {
      title: "Checkpoint",
      quiz: {
        q: "What did MIE do with its legacy systems at go-live?",
        options: ["Deleted them to save licence fees", "Kept them view-only for comparison", "Ran them as the main system for another year", "Sold them to another company"],
        answer: 1,
        explain: "MIE kept legacy systems view-only, a parallel-style safety net, the exact opposite of Jollibee switching Oracle off.",
      },
      beats: ["Last one. What did MIE do with its legacy systems at go-live?"],
    },
  ],
});
