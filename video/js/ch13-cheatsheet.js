H.chapter({
  title: "Last-Night Cheat Sheet",
  color: "#2f6fed",
  scenes: [
    {
      title: "Numbers worth quoting",
      html: H.table(
        ["Case / fact", "Numbers"],
        [
          { b: 0, on: 0, cells: ["Jollibee", "72 stores closed · ≥ ₱92M lost (6% of sales, first 7 days of Aug) · ₱500M → ₱600M · 16-month plan ignored"] },
          { b: 1, on: 1, cells: ["MIE", "Founded 1992 · 5+ legacy systems · 50+ Dynamics SL licenses · 7 phases · 15 weekly MRP runs · CAM 30 Qs · RAM 21 items"] },
          { b: 2, on: 2, cells: ["Cisco", "Founded 1984 · Jan 1994 shutdown ~2 days · ERP down nearly daily · fixed in ~3 months"] },
          { b: 3, on: 3, cells: ["Nike", "$400M NSC · i2 ~$10M · 9-month planning cycle · $100M lost sales · ~20% stock drop · 28% earnings miss · 140–180 training hrs · ~6-yr recovery"] },
          { b: 4, on: 4, cells: ["Samsung / LG", "160,000 employees, 60 countries · monthly → daily · 3 wks → <1 wk · 10-member team · 10 months (Jan–Nov 2003) · 4/17/57/258 · N-ERP 120 offices"] },
          { b: 5, on: 5, cells: ["National Grid", "$290M → $383M · Nov 2012 (Sandy) · 636 RICEFW · close 4 → 43 days · 15,000 invoices · $6M overpaid · $12M settlements · ~$30M/month · $585M cleanup"] },
          { b: 6, on: 6, cells: ["CES", "Returns 40% of sales · 170,000 parts purged · $500K budget vs $250K software · users 1–2/5 vs CFO 4–5/5"] },
          { b: 7, on: 7, cells: ["Lecture", "Avg savings $1.6M/yr · avg TCO $15M ($400K–$300M) · SAP 20,000 installs, 10M users, ~30% share"] },
        ],
        "small"
      ),
      beats: [
        "Final chapter: the last-night cheat sheet. First, numbers worth quoting. Jollibee: seventy-two stores closed, at least ninety-two million pesos lost, a five-hundred to six-hundred-million-peso switch, and a sixteen-month plan ignored.",
        "MIE: founded 1992, five or more legacy systems, over fifty licenses, seven phases, fifteen weekly MRP runs.",
        "Cisco: founded 1984, a two-day shutdown in January 1994, crashing nearly daily, fixed in about three months.",
        "Nike: a four hundred million dollar project, a hundred million in lost sales, a twenty percent stock drop, a hundred forty to a hundred eighty training hours, and a six-year recovery.",
        "Samsung and LG: monthly to daily planning, lead time from three weeks to under one, and a ten-month pilot loop in 2003.",
        "National Grid: two ninety to three eighty-three million, a go-live during Sandy, six hundred thirty-six customizations, closing from four to forty-three days, and a five hundred eighty-five million dollar cleanup.",
        "CES: returns at forty percent of sales, a hundred seventy thousand parts purged, and a budget based on software alone.",
        "And the lecture: one point six million in average savings, a fifteen million average TCO, and SAP's twenty thousand installations at only thirty percent of the market.",
      ],
    },
    {
      title: "History anchors",
      html: H.timeline([
        { b: 0, on: 0, when: "ERP itself", what: "MRP 1960s → MRP II 1980s → “ERP” (Gartner) 1990 → ERP II 2000 → cloud/AI" },
        { b: 1, on: 1, when: "SAP", what: "1972, five ex-IBM engineers → R/1, R/2 (1979), R/3 (1992) → S/4HANA (2015)" },
        { b: 1, on: 1, when: "Oracle", what: "1977 database company → applications/EBS → PeopleSoft + JD Edwards (2005) → NetSuite (2016)" },
        { b: 1, on: 1, when: "Dynamics SL", what: "Solomon → Great Plains (2000) → Microsoft (2001)" },
        { b: 2, on: 2, when: "Odoo", what: "2005 TinyERP (Fabien Pinckaers, Belgium) → 2008 OpenERP → 2014 Odoo (+$10M) → 2015 open core" },
        { b: 2, on: 2, when: "ERPNext", what: "2006 family furniture firm's failed ERP → 2008 Web Notes/Frappe (Rushabh Mehta, Mumbai) → 2010 ERPNext, GPL → 2019 Frappe Cloud" },
        { b: 2, on: 2, when: "Dolibarr", what: "29 Apr 2002 Rodolphe Quiédeville (France) → 2003 v1.0 → 2008 Laurent Destailleur leads" },
        { b: 3, on: 3, when: "Supabase", what: "Jan 2020 Paul Copplestone + Ant Wilson → “open-source Firebase alternative” → YC S20" },
        { b: 3, on: 3, when: "Google stack", what: "Sheets 2006 · Sites 2008 (from JotSpot) · Apps Script 2009" },
      ], "small"),
      beats: [
        "History anchors, one line each. ERP itself: MRP in the sixties, MRP two in the eighties, the term ERP from Gartner in 1990, ERP two in 2000, and now cloud and AI.",
        "SAP: 1972, five ex-IBM engineers, R/3 in 1992, S/4HANA in 2015. Oracle: a 1977 database company that grew into applications. Dynamics SL: Solomon, then Great Plains, then Microsoft in 2001.",
        "Odoo: TinyERP 2005, OpenERP 2008, Odoo 2014, open core 2015. ERPNext: born from a failed ERP, Frappe in 2008, ERPNext in 2010. Dolibarr: first commit April 2002 in France.",
        "Supabase: founded January 2020, the open-source Firebase alternative. And the Google stack: Sheets 2006, Sites 2008, Apps Script 2009.",
      ],
    },
    {
      title: "If you blank out in the exam, write this",
      html: `${H.flow(
        [
          { b: 0, label: "Diagnose", sub: "the real problem" },
          { b: 1, label: "Name", sub: "the ERP + modules" },
          { b: 2, label: "Walk one transaction", sub: "the latte story" },
          { b: 3, label: "Justify", sub: "vs the closest alternative" },
        ],
        "small"
      )}
      ${H.flow(
        [
          { b: 4, label: "Rollout", sub: "clean data · BPR · pilot · test at volume · train · parallel run · go/no-go gate", color: "var(--amber)" },
          { b: 5, label: "Cite a success", sub: "MIE / Samsung", color: "var(--green)" },
          { b: 5, label: "Cite a failure", sub: "Jollibee / Nike / National Grid", color: "var(--red)" },
        ],
        "small"
      )}
      ${H.quote("A deadline is not a readiness criterion.", "Your one-line closer", 6)}`,
      beats: [
        "And finally: if you blank out during the exam, write this structure. Diagnose the problem.",
        "Name the ERP and its modules.",
        "Walk one transaction through the system, like the latte story.",
        "Justify your choice against the closest alternative.",
        "Plan the rollout: clean data, re-engineer the processes, pilot, test at volume, train, run in parallel, and use a go or no-go gate.",
        "Then cite one success, like MIE or Samsung, and one failure, like Jollibee, Nike, or National Grid.",
        "And if you need a closing line: a deadline is not a readiness criterion.",
      ],
    },
    {
      title: "You've got this",
      bare: true,
      cls: "title-scene",
      html: `${H.hero("That's everything", "Good luck on the exam! 🍀", "Re-watch any chapter from the menu on the left. Try the checkpoints again until they feel easy.", 0)}`,
      beats: [
        "And that's everything in your study guides. You now know what an ERP is, the six options and the big vendors, their histories, seven case studies, how to apply it all to a coffee shop, plus digital marketing, chatbots, and CASE tools. Re-watch any chapter from the menu, and try the checkpoints again until they feel easy. Good luck on the exam. You've got this!",
      ],
    },
  ],
});
