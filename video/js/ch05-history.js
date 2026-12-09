H.chapter({
  title: "ERP Histories",
  color: "#c27a0e",
  scenes: [
    {
      title: "ERP histories",
      bare: true,
      cls: "title-scene",
      html: `${H.hero("Chapter 5 · Exam question type 2", "Where did each ERP come from?", "", 0)}
      ${H.flow(
        [
          { b: 1, label: "Origin", sub: "Who, when, where, <b>why</b>" },
          { b: 1, label: "Milestones", sub: "Key events & name changes" },
          { b: 1, label: "Today", sub: "What it became" },
          { b: 1, label: "Why it matters", sub: "How history explains its use today" },
        ]
      )}`,
      beats: [
        "Chapter five: histories, which is exam question type two.",
        "A good history answer has four parts: the origin, meaning who, when, where, and why; then the key milestones and name changes; then what it became; and finally, why that history matters for how it's used today. That last part is what separates a great answer from a list of dates.",
      ],
    },
    {
      title: "The history of ERP itself",
      html: H.timeline([
        { b: 0, on: 0, when: "1960s", what: "<b>MRP</b> (Material Requirements Planning): manufacturers compute what materials are needed and when, to match production to demand." },
        { b: 1, on: 1, when: "1970s", what: "MRP spreads; first vendors founded: <b>SAP (1972)</b>, Epicor's predecessor Triad (1972). SAP's idea: standard software integrating processes in <b>real time</b> instead of overnight batches." },
        { b: 2, on: 2, when: "1980s", what: "<b>MRP II</b> (Manufacturing Resource Planning): from materials to <i>all</i> manufacturing resources (people, machines, capacity) and finance, on a shared database." },
        { b: 3, on: 3, when: "1990", what: "<b>Gartner coins “Enterprise Resource Planning.”</b> Non-manufacturers integrate whole enterprises. SAP R/3 (1992) brings client-server ERP global." },
        { b: 4, on: 4, when: "~2000", what: "<b>Extended ERP / ERP II</b> (Gartner): Internet-enabled, linking CRM, eCommerce, SCM, e-procurement. NetSuite (1998) pioneers cloud business apps." },
        { b: 5, on: 5, when: "2005–2010", what: "<b>Open-source wave:</b> TinyERP/OpenERP (Odoo, 2005), Dolibarr (2002–03), ERPNext (2008) bring ERP to small businesses without license fees." },
        { b: 6, on: 6, when: "2015–today", what: "<b>Cloud, in-memory and AI ERP:</b> SAP S/4HANA (2015), Oracle Fusion/NetSuite, Dynamics 365; AI forecasting, RPA/OCR automation, mobile." },
      ], "small"),
      beats: [
        "If the question is about ERP in general, here's the story. In the nineteen sixties came MRP, material requirements planning. Factories used computers to figure out which materials they needed and when, to match production to demand.",
        "In the seventies, MRP spread and the first vendors were founded, including SAP in 1972. SAP's big idea was standard software that integrates processes in real time, instead of in overnight batches.",
        "In the eighties came MRP two, manufacturing resource planning. It expanded from just materials to all manufacturing resources, people, machines, and capacity, plus finance, on a shared database.",
        "In 1990, the research firm Gartner coined the term enterprise resource planning, because companies that weren't even manufacturers were now integrating their whole enterprise. SAP's R/3 in 1992 took client-server ERP global.",
        "Around 2000 came extended ERP, or ERP two. It was Internet-enabled, linking CRM, eCommerce, supply chains, and online purchasing. NetSuite pioneered cloud business apps in 1998.",
        "Between 2005 and 2010 came the open-source wave: Odoo, Dolibarr, and ERPNext brought ERP to small businesses without license fees.",
        "And from 2015 to today: cloud, in-memory, and AI ERP, like SAP S/4HANA, Oracle Fusion, and Dynamics 365, with AI forecasting and automation. That matches the lecture's prediction that SCM, CRM, and ERP keep blurring together.",
      ],
    },
    {
      title: "Odoo: TinyERP → OpenERP → Odoo",
      html: H.row(
        H.timeline([
          { b: 0, on: 0, when: "2005", what: "Belgian developer <b>Fabien Pinckaers</b> starts <b>TinyERP</b>: an open-source alternative for small businesses priced out of expensive ERPs. (He even bought <i>SorrySAP.com</i> in 2006.)" },
          { b: 1, on: 1, when: "2008", what: "Renamed <b>OpenERP</b>: “you can't change the world if you are tiny.” Big clients didn't want to pay for “tiny” software." },
          { b: 2, on: 2, when: "2010–2013", what: "100+ employees; Deloitte's fastest-growing Belgian company (1,549% in 5 years); ~2 million users." },
          { b: 3, on: 3, when: "May 2014", what: "Renamed <b>Odoo</b>, raises <b>US$10M</b>. Moving “beyond ERP”: website builder, eCommerce, POS (3,000+ apps)." },
          { b: 4, on: 4, when: "2015 (v9)", what: "Shift to <b>open core</b>: free Community (LGPLv3) + paid Enterprise subscription." },
          { b: 5, on: 5, when: "Today", what: "Annual releases (v19 LTS 2025; v20 2026); per-user pricing; Online, Odoo.sh, on-premise." },
        ], "small"),
        H.note("<b>Why it matters:</b> open-source roots → a free Community edition still exists. 2015 open-core shift → key features (Studio, mobile, support, hosting) are paid. 2014 rename → it's more than an ERP (website, eCommerce, POS, marketing).", 6, "blue")
      ),
      beats: [
        "Odoo's story. In 2005, a Belgian developer named Fabien Pinckaers started TinyERP. His goal was an open-source alternative for small businesses that couldn't afford expensive ERPs. He even bought the domain sorry SAP dot com in 2006.",
        "In 2008 it was renamed OpenERP. Pinckaers wrote that you can't change the world if you are tiny. Big clients didn't like paying for something called tiny.",
        "It grew fast: over a hundred employees by 2010, and in 2013 Deloitte named it Belgium's fastest-growing company, with fifteen hundred percent growth over five years and about two million users.",
        "In May 2014 it was renamed Odoo and raised ten million dollars. The new name signaled moving beyond ERP, into website building, eCommerce, and point of sale.",
        "In 2015, with version nine, Odoo shifted to an open-core model: a free Community edition, plus a paid Enterprise subscription.",
        "Today it releases a major version every year and is one of the most widely used business suites.",
        "Why does this matter? Its open-source roots explain why a free edition still exists. The 2015 shift explains why key features like Studio and hosting are paid. And the 2014 rename explains why it's more than an ERP.",
      ],
    },
    {
      title: "ERPNext and Frappe",
      html: H.row(
        H.timeline([
          { b: 0, on: 0, when: "2004–2006", what: "<b>Rushabh Mehta</b> (Mumbai) joins his family's hospital-furniture factory, which was struggling with a <b>failed, expensive, buggy ERP</b>. He starts writing his own (early Frappe from 2005)." },
          { b: 1, on: 1, when: "2008", what: "Founds <b>Web Notes Technologies</b> (now Frappe Technologies). Code open on Google Code." },
          { b: 2, on: 2, when: "2010", what: "Project named <b>ERPNext</b>, open source under the GNU GPL." },
          { b: 3, on: 3, when: "2011", what: "Moves to <b>GitHub</b>: a turning point for community growth." },
          { b: 4, on: 4, when: "2016–2020", what: "ERPNext foundation (later FOSS United); <b>Frappe Cloud</b> (2019); Zerodha's Rainmatter invests ₹10 crore (2020)." },
          { b: 5, on: 5, when: "Today", what: "Version 16; Python/JS + MariaDB; <b>100% open source, nothing paywalled</b>; Frappe HR, Healthcare, Education apps." },
        ], "small"),
        H.note("<b>Why it matters:</b> born from a <i>failed ERP implementation in a real manufacturing SME</i>, so it emphasizes manufacturing depth, affordability (no per-user fees) and customizability. Fully open source → “nothing paywalled.”", 6, "blue")
      ),
      beats: [
        "ERPNext has a great origin story. Between 2004 and 2006, Rushabh Mehta, in Mumbai, joined his family's hospital furniture factory. They were struggling with a failed, expensive, buggy ERP. So he started writing his own system, which became the Frappe framework.",
        "In 2008 he founded Web Notes Technologies, now called Frappe Technologies, to keep building it.",
        "In 2010 the project was named ERPNext and released as open source.",
        "In 2011 it moved to GitHub, which was a turning point for community growth.",
        "Then came a foundation, the Frappe Cloud hosting service in 2019, and investment from Zerodha's Rainmatter in 2020.",
        "Today it's on version sixteen, and it's still one hundred percent open source with nothing paywalled.",
        "Why it matters: it was born from a failed ERP at a real manufacturing business. That's why it emphasizes manufacturing depth, affordability with no per-user fees, and customizability.",
      ],
    },
    {
      title: "Dolibarr",
      html: H.row(
        H.timeline([
          { b: 0, on: 0, when: "29 Apr 2002", what: "French developer <b>Rodolphe Quiédeville</b> makes the first commit. Jean-Louis Bergamo writes the <b>foundation/association management</b> module (the origin of its membership feature)." },
          { b: 1, on: 1, when: "Sept 2003", what: "<b>Version 1.0</b>; wins first place at the Trophées du Libre 2003 (enterprise management)." },
          { b: 2, on: 2, when: "2003–2005", what: "Laurent Destailleur (author of AWStats) contributes; v2.0 “community version” (2005)." },
          { b: 3, on: 3, when: "2008", what: "<b>Laurent Destailleur becomes project leader</b> (still leads it); “International” v2.5 adds UTF-8." },
          { b: 4, on: 4, when: "Today", what: "Version 24 (late 2026); PHP, GPLv3; DoliStore marketplace; DoliCloud hosting." },
        ], "small"),
        H.note("<b>Why it matters:</b> it started as a simple tool for small French businesses and <b>associations</b>. That's exactly why it's light, easy, and strong at membership and invoicing rather than heavy manufacturing.", 5, "blue")
      ),
      beats: [
        "Dolibarr. On April twenty-ninth, 2002, French developer Rodolphe Quiédeville made the first commit. Another developer, Jean-Louis Bergamo, wrote the association management module, and that's the origin of Dolibarr's membership feature.",
        "Version one point oh came out in September 2003 and won first place at a French open-source awards event.",
        "Laurent Destailleur, author of a popular web analytics tool, started contributing, and version two, the community version, came in 2005.",
        "In 2008, Destailleur became the project leader, and he still leads it today.",
        "Today it's on version twenty-four, written in PHP, with the DoliStore marketplace and DoliCloud hosting.",
        "Why it matters: it started as a simple tool for small French businesses and associations. That's exactly why it's light, easy, and strong at membership and invoicing, rather than heavy manufacturing.",
      ],
    },
    {
      title: "Supabase · Google stack · Suppliq",
      html: H.cards(
        [
          {
            b: 0,
            icon: "⚡",
            title: "Supabase",
            color: "var(--green)",
            body: "<b>Dec 2019:</b> Paul Copplestone pitches Ant Wilson on an open-source database company (Singapore). He'd hit Firebase's scaling limits.<br><b>Jan 2020:</b> founded, as “real-time Postgres.”<br><b>May 2020:</b> new tagline, <b>“the open-source Firebase alternative”</b>; joins Y Combinator (S20).<br><b>Today:</b> full Postgres platform; millions of developers.",
          },
          {
            b: 1,
            icon: "📊",
            title: "Google Sheets + Apps Script + Sites",
            color: "var(--blue)",
            body: "<b>2006:</b> Google Spreadsheets.<br><b>2006–08:</b> Google buys JotSpot (wiki) → <b>Sites</b> launches Feb 2008.<br><b>2009:</b> <b>Apps Script</b> (a side project by Sheets dev Mike Harm) launches Aug 2009; add-ons 2014; V8 runtime 2020.<br><b>Point:</b> never designed as an ERP. They're collaboration tools people <i>assemble</i> into one, which explains the quota and integrity limits.",
          },
          {
            b: 2,
            icon: "🏪",
            title: "Suppliq",
            color: "var(--amber)",
            body: "A young Philippine startup; <b>little official history is published. Don't invent dates!</b><br><br>Focus on <b>why it exists</b>: generic global POS/ERP tools don't handle PH realities: GCash, senior/PWD discounts, utang, BIR requirements, weak internet and staff cash leakage.",
          },
        ],
        3,
        "small"
      ),
      beats: [
        "Three quicker ones. Supabase: in December 2019, Paul Copplestone pitched Ant Wilson on an open-source database company in Singapore. He'd hit the scaling limits of Firebase, Google's backend service. They founded it in January 2020 as real-time Postgres. In May 2020 they changed the tagline to the open-source Firebase alternative, traction exploded, and they joined the Y Combinator startup accelerator.",
        "The Google stack: Sheets began as Google Spreadsheets in 2006. Sites came from JotSpot, a wiki startup Google bought, and launched in 2008. Apps Script started as a side project by a Sheets developer and launched in 2009. The key point: none of these was designed as an ERP. They're collaboration tools that people assemble into one, which explains the quota and data integrity limits.",
        "And Suppliq: it's a young Philippine startup with little official history published, so don't invent dates in the exam! Instead, focus on why it exists. Generic global tools don't handle Philippine realities like GCash, senior and PWD discounts, utang, BIR requirements, weak internet, and staff cash leakage.",
      ],
    },
    {
      title: "SAP",
      html: H.timeline([
        { b: 0, on: 0, when: "1 Apr 1972", what: "<b>Five ex-IBM engineers</b> (Hopp, Plattner, Wellenreuther, Tschira, Hector) found <i>Systemanalyse Programmentwicklung</i> in Germany. Goal: standard software that integrates business processes in <b>real time</b>. First customer: ICI's German subsidiary; they coded on customers' mainframes at night." },
        { b: 1, on: 1, when: "1972–1975", what: "Financial accounting system <b>RF</b> (“R” = real time), the basis of <b>R/1</b>; then materials management RM." },
        { b: 2, on: 2, when: "1979–1988", what: "<b>R/2</b> (mainframe): a huge success in the 1980s; IPO 1988." },
        { b: 3, on: 3, when: "1992", what: "<b>R/3 client-server ERP</b> turns SAP into a global player and sets the ERP standard." },
        { b: 4, on: 4, when: "1999", what: "<b>mySAP.com</b> Internet strategy (the ERP II era)." },
        { b: 5, on: 5, when: "2015", what: "<b>S/4HANA</b>, entirely on the in-memory HANA database. ECC mainstream maintenance ends <b>2027</b>, pushing migrations (cited by Group 5)." },
      ], "small"),
      beats: [
        "Now the big vendors. SAP was founded on April first, 1972, by five former IBM engineers in Germany. Their goal: standard software that integrates business processes in real time. Their first customer was the German arm of the chemical company ICI, and they wrote code on customers' mainframes at night.",
        "Their first product was a financial accounting system called RF, where R stands for real time. That became R/1, followed by materials management.",
        "R/2, for mainframes, was a huge success in the eighties, and SAP went public in 1988.",
        "In 1992, R/3, a client-server ERP, made SAP a global giant and set the standard for ERP.",
        "In 1999 came the mySAP dot com Internet strategy, during the ERP two era.",
        "And in 2015, S/4HANA, running entirely on an in-memory database. Support for the older ECC version ends in 2027, which is pushing companies to migrate, a point Group 5 raised.",
      ],
    },
    {
      title: "Oracle · Microsoft Dynamics SL · Epicor",
      html: H.cards(
        [
          { b: 0, icon: "🔴", title: "Oracle Applications / EBS", color: "var(--red)", body: "<b>1977:</b> founded by Larry Ellison (with Bob Miner and Ed Oates) as a <b>relational database</b> company; named Oracle 1982; public 1986.<br><b>Late 1980s:</b> starts selling business apps on its database (financials first) → E-Business Suite.<br><b>2005:</b> buys PeopleSoft (+JD Edwards); <b>2006:</b> Siebel CRM; <b>2016:</b> NetSuite.<br><b>Case link:</b> LG Philips picked Oracle EBS over SAP (2003)." },
          { b: 1, icon: "🟦", title: "Microsoft Dynamics SL", color: "var(--blue)", body: "Began as <b>Solomon</b> accounting software (Ohio), known for <b>project accounting</b>.<br><b>2000:</b> Great Plains buys Solomon. <b>2001:</b> Microsoft buys Great Plains (~$1.1B); 2002 Navision.<br>Rebranded: Solomon → <b>Dynamics SL</b>; Great Plains → GP; Navision → NAV (now Business Central). Dynamics 365 (2016) is the cloud successor.<br><b>Case link:</b> MIE chose it because it suits project-driven firms." },
          { b: 2, icon: "🟩", title: "Epicor", color: "var(--green)", body: "Roots in <b>Triad Systems</b> (1972, California, auto parts software) and <b>Platinum Software</b> (1984, LAN accounting).<br><b>1998:</b> Platinum merges with DataWorks (manufacturing ERP); <b>1999:</b> renamed Epicor. <b>2011:</b> merges with Activant (Triad's successor). Private-equity owned since.<br>Focus: manufacturing, distribution, retail mid-market.<br><b>Case link:</b> CES." },
        ],
        3,
        "tiny"
      ),
      beats: [
        "Oracle was founded in 1977 by Larry Ellison, with Bob Miner and Ed Oates, as a relational database company. In the late eighties it started selling business applications that ran on its database, starting with financials, which became the E-Business Suite. Later it bought PeopleSoft, Siebel, and NetSuite. In our cases, LG Philips picked Oracle over SAP in 2003.",
        "Microsoft Dynamics SL began as Solomon, accounting software from Ohio known for project accounting. Great Plains bought Solomon in 2000, then Microsoft bought Great Plains in 2001 for about one point one billion dollars. Solomon was rebranded Dynamics SL. And MIE chose it precisely because it suits project-driven firms.",
        "And Epicor has roots in Triad Systems, founded in 1972, and Platinum Software. Platinum merged with a manufacturing ERP company and was renamed Epicor in 1999. It focuses on mid-market manufacturing, distribution, and retail, and it's the system in the CES case.",
      ],
    },
    {
      title: "Checkpoint",
      quiz: {
        q: "Why did Odoo rename itself from OpenERP in 2014?",
        options: [
          "It was bought by SAP",
          "To signal moving “beyond ERP” into website, eCommerce and POS",
          "To drop its open-source Community edition",
          "Because Gartner coined the term ERP that year",
        ],
        answer: 1,
        explain: "The 2014 rename (with a US$10M raise) reflected expanding beyond ERP into website builder, eCommerce and POS apps. The open-core split came later, in 2015.",
      },
      beats: ["Checkpoint. Why did Odoo rename itself from OpenERP in 2014?"],
    },
    {
      title: "Checkpoint",
      quiz: {
        q: "What explains ERPNext's focus on manufacturing depth and no per-user fees?",
        options: [
          "It began as a Google side project",
          "It was born from a failed, expensive ERP at a family furniture factory",
          "It was built for French associations",
          "It was created by five ex-IBM engineers",
        ],
        answer: 1,
        explain: "Rushabh Mehta built it after his family's hospital-furniture business struggled with a failed, costly ERP, so affordability and manufacturing depth are in its DNA.",
      },
      beats: ["One more. What explains ERPNext's focus on manufacturing depth and no per-user fees?"],
    },
  ],
});
