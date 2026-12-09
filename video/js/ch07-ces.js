H.chapter({
  title: "Avoiding a CES-Style Failure",
  color: "#0f9aa8",
  scenes: [
    {
      title: "Using each ERP's features to prevent CES mistakes",
      html: H.table(
        ["CES root cause", "General fix", "Odoo / ERPNext / Dolibarr", "Suppliq", "Supabase / Google"],
        [
          { b: 0, on: 0, cells: ["Messy BOMs & variants", "Model products properly first; one owner per data type", "Product templates + <b>variants</b>, not a copy per order; archive old items", "Define items once; recipes, not duplicates", "Constraints & foreign keys; data validation; “obsolete” status column"] },
          { b: 1, on: 1, cells: ["Unaudited purge (170,000 parts)", "Never mass-delete without a reconciled list + sign-off", "<b>Archive first</b>, review, then clean; audit trail", "Audit logs of stock adjustments", "Audit table via trigger; version history; backups"] },
          { b: 2, on: 2, cells: ["Divisions as separate companies", "Decide the org model first; test inter-division transactions", "One company + warehouses/cost centres per division, or proper multi-company", "One account, many branches, inter-branch transfers", "“Division” as a field; separate transfers table"] },
          { b: 3, on: 3, cells: ["Testing on vendor sample data", "Rehearse on converted <b>real</b> data", "Test on a copy of the live DB (Odoo.sh staging, ERPNext test site…)", "Use the 15-day trial with your real menu & staff", "Separate dev & prod projects; a test copy of the sheet"] },
          { b: 4, on: 4, cells: ["Budget = license price", "Budget the <b>full TCO</b>", "Seat + partner fees, or hosting + implementer; don't refuse expert help", "Price the features you need (Growth+)", "Developer time is the real cost"] },
          { b: 5, on: 5, cells: ["Fixed date, big bang, no gates", "Phase it; go live only when criteria pass", "One app/module at a time", "One branch first", "Release an MVP module first"] },
          { b: 6, on: 6, cells: ["Weak controls / reporting / no fallback", "Approvals & roles; define reports before go-live; parallel run", "Role rights, approval workflows, report builders; old system view-only", "User roles, cash-variance close-outs; <b>offline mode</b> as fallback", "Row Level Security; protected ranges; old sheet read-only"] },
        ],
        "tiny"
      ),
      beats: [
        "Your ERP options guide has a section on avoiding a CES-style failure with each option, so let's run through it. Remember, CES's problems weren't the software. So, how do you use each tool's features to enforce good practice? First, messy bills of materials. The fix: model products properly before migrating. In Odoo, ERPNext, or Dolibarr, use product templates with variants instead of copying a new product for every order.",
        "Second, the unaudited purge of a hundred seventy thousand parts. Never mass-delete without a reconciled list and sign-off. Archive first, review, then clean, and use audit trails to see who changed what.",
        "Third, divisions set up as separate companies. Decide the organizational model before configuring, then use one company with separate warehouses or cost centers per division, or proper multi-company rules. In Suppliq, use one account with multiple branches and inter-branch transfers.",
        "Fourth, testing on vendor sample data. Instead, rehearse on a copy of your real data: an Odoo staging copy, an ERPNext test site, or Suppliq's fifteen-day trial with your real menu and staff.",
        "Fifth, budgeting only the license. Budget the full TCO, and don't refuse expert help to save money. For Supabase, developer time is the real cost.",
        "Sixth, a fixed date and big bang. Phase it: one module, one branch, or one minimum viable product at a time, going live only when criteria pass.",
        "And seventh, weak controls and no fallback. Use role-based access and approval workflows, define your reports before go-live, and keep the old system view-only. Suppliq's offline mode is even a built-in fallback.",
      ],
    },
    {
      title: "Scenario optimizations (CES-style risks)",
      html: H.cards(
        [
          { b: 0, icon: "🏭", title: "A. Two-division firm on Odoo", color: "var(--purple)", body: "<b>Risk:</b> copied BOMs; divisions as separate companies.<br><b>Fix:</b> one company with a warehouse + analytic account per division; variants for semi-custom items; archive after review. Inventory + Purchase first on a staging copy, then Manufacturing & Accounting; division-by-division go-live with gates." },
          { b: 1, icon: "🚚", title: "B. Distributor → ERPNext", color: "var(--blue)", body: "<b>Risk:</b> importing garbage or deleting blindly.<br><b>Fix:</b> clean the list; item templates + variants; <b>disable</b> obsolete items; Data Import in batches; reconcile counts. PO approval workflows; test buy → stock → invoice on a test site." },
          { b: 2, icon: "🤝", title: "C. Small NGO → Dolibarr", color: "var(--green)", body: "<b>Risk:</b> every module at once confuses volunteers.<br><b>Fix:</b> enable only Members, Third parties, Invoices and Bank first; import contacts once and de-duplicate; keep old spreadsheets read-only for a cycle and compare totals." },
          { b: 3, icon: "🔩", title: "D. 5-branch shop → Suppliq", color: "var(--amber)", body: "<b>Risk:</b> big bang with unchecked opening stock.<br><b>Fix:</b> one branch first; real barcoded items during the trial; <b>physical count</b> for opening stock; roles & audit logs on; transfers, not sales. Check BIR setup and accreditation." },
          { b: 4, icon: "🧑‍💻", title: "E. Custom ERP on Supabase / Sheets", color: "var(--teal)", body: "<b>Risk:</b> no built-in accounting or audit trail; fake test data; one developer holds all the knowledge.<br><b>Fix:</b> constraints, foreign keys, RLS, audit tables; dev/prod split; real data copy; document everything; client sign-off per module." },
        ],
        3,
        "tiny"
      ),
      beats: [
        "Here are five scenario playbooks. A: a two-division engineering firm, like CES, on Odoo. Use one company with a warehouse and analytic account per division, use variants for semi-custom items, and roll out Inventory and Purchase first on a staging copy before Manufacturing and Accounting, division by division, with go or no-go criteria.",
        "B: a distributor migrating a messy item list to ERPNext. Clean the list first, use item templates and variants, disable obsolete items instead of deleting them, import in batches and reconcile the counts, and test the full buy-to-stock-to-invoice cycle on a test site.",
        "C: a small NGO moving to Dolibarr. Enable only members, contacts, invoices, and bank at first, so volunteers aren't overwhelmed. Import contacts once, remove duplicates, and keep the old spreadsheets read-only for a cycle to compare totals.",
        "D: a five-branch hardware store that wants Suppliq live everywhere next week. That's a big bang! Start with one branch, use real barcoded items during the trial, do a physical stock count for opening stock, turn on roles and audit logs, and check the BIR setup.",
        "E: a team building a custom ERP on Supabase or Sheets. The risks are no built-in accounting or audit trail, fake test data, and one developer holding all the knowledge. So use constraints, foreign keys, row level security, and audit tables, separate development and production, test with real data, document everything, and get client sign-off on each module.",
      ],
    },
    {
      title: "If CES were choosing today",
      html: `${H.table(
        ["Option", "Fit for CES (remanufacturing + semi-custom electronics)?", "What would make it succeed"],
        [
          { b: 0, cells: ["Odoo", "<span class='green'><b>Good:</b></span> Manufacturing, Repair, Inventory, Purchase, Accounting on one DB; variants", "Correct division setup, variants, staging tests, phased modules, partner support"] },
          { b: 0, cells: ["ERPNext", "<span class='green'><b>Good:</b></span> BOMs, work orders, job cards, variants, no per-user fees", "Same safeguards; an experienced implementer for job costing"] },
          { b: 1, cells: ["Dolibarr", "<span class='amber'><b>Partial:</b></span> basic manufacturing", "Only if processes stay simple"] },
          { b: 1, cells: ["Suppliq", "<span class='red'><b>Poor:</b></span> retail POS, no engineering job costing", "Not the right tool"] },
          { b: 1, cells: ["Supabase", "<span class='amber'><b>Possible but risky:</b></span> must build job costing, BOMs, accounting", "Only with strong developers and time"] },
          { b: 1, cells: ["Google stack", "<span class='red'><b>Poor:</b></span> can't handle BOM complexity, volume, audit", "Not suitable"] },
        ],
        "small"
      )}
      ${H.note("<b>Key message for essays:</b> a better tool does not prevent failure by itself. Any ERP can fail the CES way. Use each option's features to <b>enforce good practice</b>, plus the PMO steps: charter, feasible plan, verified data, real-scenario tests, readiness gates, monitored stabilization.", 2, "blue")}`,
      beats: [
        "If CES were choosing today: Odoo and ERPNext would both be good fits, with manufacturing, bills of materials, and variants, as long as the setup and rollout are done right.",
        "Dolibarr is only a partial fit, with basic manufacturing. Suppliq is a poor fit, since it's a retail tool. Supabase is possible but risky, because you'd build everything yourself. And the Google stack is not suitable.",
        "Here's the key message for essays: choosing a better tool does not prevent failure by itself. Any ERP can fail the way CES did. The fix is to use each option's features to enforce good practice, plus the project management steps: a charter, a feasible plan, verified data, real-scenario tests, readiness gates, and monitored stabilization.",
      ],
    },
    {
      title: "Checkpoint",
      quiz: {
        q: "A CFO on a new ERPNext project wants to delete all old part numbers to “start clean.” Best advice?",
        options: [
          "Great idea: fewer records means faster migration",
          "Disable obsolete items after a reconciled review, and use item templates + variants",
          "Switch to Google Sheets instead",
          "Delete them, but only after go-live",
        ],
        answer: 1,
        explain: "That's CES's 170,000-part purge waiting to happen. Archive/disable after a reconciled, signed-off review; model products with templates and variants; keep an audit trail.",
      },
      beats: ["Checkpoint. A CFO on a new ERPNext project wants to delete all old part numbers to start clean. What's your advice?"],
    },
  ],
});
