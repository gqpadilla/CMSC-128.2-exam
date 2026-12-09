(function () {
  const step = (b, n, em, title, text) =>
    `<div class="lstep"${H.B(b)}><div class="n">${n}</div><div class="em">${em}</div><h4>${title}</h4><p>${text}</p></div>`;
  H.chapter({
    title: "The Coffee Shop Scenario",
    color: "#8a5a3b",
    scenes: [
      {
        title: "Coffee shop scenario",
        bare: true,
        cls: "title-scene",
        html: H.hero("Chapter 8 · Putting it all together", "☕ The coffee shop ERP", "Learn the method once; it works for any shop. Map the processes → follow one latte → pick and justify → roll it out safely.", 0),
        beats: [
          "Chapter eight. Let's put everything together with one make-believe business: a coffee shop. Scenario questions like, how would you use ERP X, will probably look like this. Learn the method once and it works for any shop: map the processes, follow one transaction, pick and justify a system, and roll it out safely.",
        ],
      },
      {
        title: "Step 1: map the coffee shop's business processes",
        html: H.table(
          ["Process", "What happens", "ERP area"],
          [
            { b: 0, on: 0, cells: ["🛒 Sell (order-to-cash)", "Customer orders a latte at the counter or online; pays cash, card or GCash; gets a receipt", "POS, Sales, eCommerce, Accounting (AR)"] },
            { b: 1, on: 1, cells: ["🧪 Make (recipes)", "Each drink uses beans, milk, syrup, a cup, a lid", "Bill of Materials / recipes, Inventory"] },
            { b: 2, on: 2, cells: ["📦 Stock", "Beans, milk (perishable), pastries; waste and expiry; counts per branch", "Inventory, lots/expiry, transfers"] },
            { b: 3, on: 3, cells: ["🧾 Buy (procure-to-pay)", "Reorder from suppliers when low; receive goods; pay supplier bills", "Purchase, reorder rules, Accounting (AP)"] },
            { b: 4, on: 4, cells: ["👩‍🍳 People", "Barista shifts, attendance, payroll with SSS / PhilHealth / Pag-IBIG", "HR, Planning, Attendance, Payroll"] },
            { b: 5, on: 5, cells: ["💛 Customers", "Loyalty points, promos, feedback", "CRM, Loyalty, Marketing"] },
            { b: 6, on: 6, cells: ["💰 Money & compliance", "Daily close, cash variance, BIR receipts/reports, profit per drink", "Accounting, Reports, POS session close"] },
          ],
          "small"
        ),
        beats: [
          "Step one: map the business processes. First, selling, also called order-to-cash. A customer orders a latte at the counter or online, pays with cash, card, or GCash, and gets a receipt. In ERP terms, that's point of sale, sales, eCommerce, and accounts receivable.",
          "Making: every drink is a recipe. A latte uses beans, milk, a cup, and a lid. In ERP terms, that's a bill of materials, connected to inventory.",
          "Stock: beans, perishable milk, and pastries, tracking waste, expiry, and counts per branch.",
          "Buying, also called procure-to-pay: reorder from suppliers when stock is low, receive the goods, and pay the bill. That's purchasing, reorder rules, and accounts payable.",
          "People: barista shifts, attendance, and payroll with SSS, PhilHealth, and Pag-IBIG deductions.",
          "Customers: loyalty points, promos, and feedback, which is CRM.",
          "And money and compliance: the daily close, cash variance, BIR receipts, and profit per drink.",
        ],
      },
      {
        title: "Step 2: follow one latte through the ERP",
        html: `<div class="latte">
          ${step(0, 1, "🧾", "Ring it up", "Barista rings up a latte on the POS; customer pays by GCash.")}
          ${step(1, 2, "⚖️", "Recipe deducts stock", "POS posts the sale; the recipe/BOM deducts 18 g beans, 200 ml milk, 1 cup, 1 lid.")}
          ${step(2, 3, "🥛", "Auto reorder", "Milk drops below minimum → a reorder rule creates a draft purchase order.")}
          ${step(3, 4, "✅", "Approve & receive", "Manager approves the PO; goods are received (stock up, with expiry date).")}
          ${step(4, 5, "💳", "Pay the supplier", "Supplier's bill is matched to the PO and receipt, then paid (AP).")}
          ${step(5, 6, "🔐", "Close the shift", "Cashier's declared cash vs expected cash is compared.")}
          ${step(6, 7, "📈", "Owner's dashboard", "Real-time sales per drink, profit per drink, best sellers, stock value…")}
          <div class="lstep"${H.B(7)} style="background:var(--accent);color:white;border:0;display:grid;place-items:center;text-align:center"><div><div class="em">🗄️</div><h4 style="color:white">…all from ONE database</h4><p style="color:#f3e8de">A single source of truth</p></div></div>
        </div>
        ${H.note("✍️ <b>Use this paragraph in essays.</b> It's “Apply” (step 3 of the frame) done perfectly: order-to-cash + procure-to-pay in one story.", 8, "green")}`,
        beats: [
          "Step two is the most useful paragraph you can write in an essay: follow one latte through the ERP. One: the barista rings up a latte on the point of sale, and the customer pays by GCash.",
          "Two: the sale posts, and the recipe automatically deducts eighteen grams of beans, two hundred milliliters of milk, one cup, and one lid from inventory.",
          "Three: milk drops below its minimum level, so a reorder rule automatically creates a draft purchase order to the dairy supplier.",
          "Four: the manager approves the purchase order, and the goods are received. Stock goes up, with an expiry date.",
          "Five: the supplier's bill is matched to the purchase order and the receipt, then paid. That's accounts payable.",
          "Six: at closing, the cashier's declared cash is compared to the expected cash.",
          "Seven: the owner sees real-time dashboards: sales per drink, profit per drink, best sellers, and stock value.",
          "And all of that comes from one database, a single source of truth.",
          "Use this story in your essays. It's step three of the frame, apply, done perfectly, because it shows order-to-cash and procure-to-pay working together.",
        ],
      },
      {
        title: "Step 3: how each option would run the café",
        html: H.table(
          ["Option", "How you'd configure / use it", "Fit"],
          [
            { b: 0, on: 0, cells: ["Odoo", "POS (tables, GCash, offline, loyalty) · Inventory with reorder rules & expiry · Manufacturing BoM/kits so drinks consume ingredients · Purchase · Accounting · Employees/Payroll · Website + eCommerce · Studio for a “drink size” field", "Growing chain (3+ branches, online orders) with few back-office users"] },
            { b: 1, on: 1, cells: ["ERPNext", "POS · Stock (warehouse per branch, reorder levels, batch/expiry) · BOM for drinks · Buying · Accounts · Frappe HR payroll · CRM · PO approval workflows", "Many staff logins, tight budget; needs a technical person"] },
            { b: 2, on: 2, cells: ["Dolibarr", "TakePOS · Products & Stock · POs & supplier invoices · customer invoices · leave & expenses", "OK for one simple café; weak on recipes & polish"] },
            { b: 3, on: 3, cells: ["Suppliq", "Business type “Food” → recipes auto-deduct, profit per drink · offline POS · GCash/split · senior/PWD · low-stock alerts · branch transfers · cash-variance close-outs · selfie attendance · BIR X/Z readings", "Small PH café that must start <b>this week</b>; pair with an accountant/ERP for the ledger"] },
            { b: 4, on: 4, cells: ["Supabase", "Tables: products, recipe_items, orders, order_items, stock_moves, suppliers, purchase_orders, employees, shifts · <b>RLS:</b> cashier sees own branch, manager sees all · Edge Function deducts ingredients · Realtime stock dashboard", "Capstone/custom build; must build accounting & audit trails yourselves"] },
            { b: 5, on: 5, cells: ["Google stack", "Forms for orders/stock counts → Sheets as tables → Apps Script deducts ingredients, emails low-stock alerts, makes PDF receipts → Sites dashboard", "Prototype or tiny kiosk; breaks with many users; no offline POS"] },
          ],
          "tiny"
        ),
        beats: [
          "Step three: how would each option actually run the café? In Odoo, you'd use point of sale with GCash and loyalty, inventory with reorder rules and expiry dates, manufacturing bills of materials so drinks consume ingredients, purchasing, accounting, payroll, and a website for online orders. It's best for a growing chain with few back-office users.",
          "In ERPNext: point of sale, a warehouse per branch with reorder levels and expiry tracking, bills of materials for drinks, buying, accounts, payroll, and approval workflows. Good when many staff need logins and the budget is tight, but you need a technical person.",
          "In Dolibarr: its TakePOS point of sale, products and stock, purchase orders, and invoices. Okay for one simple café, but weak on recipes and polish.",
          "In Suppliq: pick the food business type, and you get recipes that auto-deduct ingredients and show profit per drink, offline point of sale, GCash, senior and PWD discounts, low-stock alerts, cash-variance close-outs, and BIR readings. Best for a small Philippine café that must start this week, paired with an accountant for the full ledger.",
          "In Supabase, you'd design the tables yourself: products, recipe items, orders, stock moves, and so on. Row level security lets a cashier see only their own branch while a manager sees everything, and an edge function deducts ingredients on each order. Best for a capstone or custom build, but you build the accounting yourself.",
          "And with the Google stack: Forms for orders and stock counts, Sheets as tables, Apps Script to deduct ingredients and email low-stock alerts, and a Sites dashboard. Fine for a prototype or a tiny kiosk, but it breaks with many users and has no offline selling.",
        ],
      },
      {
        title: "Step 4: choose and justify",
        html: H.table(
          ["Scenario variant", "Pick", "Deciding feature", "Why not the runner-up"],
          [
            { b: 0, on: 0, cells: ["1 small café, non-technical owner, weak internet, suspected cash shortages", "Suppliq", "Offline POS, recipes, cash-variance close-outs, GCash, senior/PWD", "Odoo is more than needed; Sheets has no offline POS"] },
            { b: 1, on: 1, cells: ["4 branches + online ordering; one system for books, stock, staff; 6 back-office users", "Odoo", "POS + Inventory + Purchase + Accounting + Website on one DB; few seats", "ERPNext works but lacks Odoo's built-in eCommerce/ecosystem"] },
            { b: 2, on: 2, cells: ["10 branches, 60 staff logins, budget-conscious, has an IT person", "ERPNext", "No per-user fees; full ERP; deep customization", "Odoo's 60 seats get expensive"] },
            { b: 3, on: 3, cells: ["Student team must build a custom coffee-shop ERP", "Supabase", "Postgres, Auth, RLS, Realtime; free tier", "Google hits quotas and lacks integrity"] },
            { b: 4, on: 4, cells: ["School canteen, zero budget, needed this week", "Google stack", "Free, immediate", "Dolibarr needs hosting/setup time"] },
          ],
          "small"
        ),
        beats: [
          "Step four: choose and justify. Notice how the right answer changes with the details. One small café, a non-technical owner, weak internet, and suspected cash shortages? Suppliq, for its offline point of sale, recipes, and cash-variance close-outs. Odoo would be more than needed, and Sheets has no offline mode.",
          "Four branches plus online ordering, wanting one system for books, stock, and staff, with only six back-office users? Odoo, because everything lives on one database and few seats keep it affordable.",
          "Ten branches and sixty staff logins on a budget, with an IT person? ERPNext, because sixty Odoo seats get expensive.",
          "A student team building a custom coffee-shop ERP? Supabase, because Google would hit quotas and lacks data integrity.",
          "And a school canteen with zero budget, needed this week? The Google stack: free and immediate.",
        ],
      },
      {
        title: "Step 5: the rollout plan (with case lessons)",
        html: H.table(
          ["Phase", "Action", "Case lesson applied"],
          [
            { b: 0, on: 0, cells: ["1. Plan", "Scope, owner, budget with full TCO (software, setup, training, data conversion, contingency)", "CES budgeted only software; Jollibee had no realistic plan"] },
            { b: 1, on: 1, cells: ["2. Clean data", "One clean product list; recipes defined once; physical stock count; variants (S/M/L), not duplicates", "MIE normalized data; CES/National Grid dirty data"] },
            { b: 2, on: 2, cells: ["3. Re-engineer", "Adopt the ERP's standard POS/stock process instead of heavy customization", "MIE BPR; National Grid's 636 customizations"] },
            { b: 3, on: 3, cells: ["4. Pilot", "Go live at ONE branch first (real menu, real staff)", "MIE & Cisco CRPs; Jollibee/Nike big bang"] },
            { b: 4, on: 4, cells: ["5. Test", "Simulate the morning rush; refunds, discounts, offline mode, closing", "Cisco partial-load tests; Nike untested at volume"] },
            { b: 5, on: 5, cells: ["6. Train", "Train baristas & managers before go-live; a super-user per branch", "Nike 140–180 hrs/employee; MIE training"] },
            { b: 6, on: 6, cells: ["7. Parallel run", "Keep the old notebook/POS read-only for a few weeks; compare totals daily", "MIE view-only legacy; Jollibee no fallback"] },
            { b: 7, on: 7, cells: ["8. Go/no-go gate", "Expand only when criteria pass; <b>not during the Christmas rush</b>", "National Grid: “a deadline is not a readiness criterion”"] },
            { b: 8, on: 8, cells: ["9. Improve", "Monthly KPI review; add loyalty or an online store later", "Samsung G-ERP → N-ERP"] },
          ],
          "tiny"
        ),
        beats: [
          "Step five: the rollout plan, where every phase borrows a lesson from a case. Phase one, plan: define the scope, an owner, and a budget with the full TCO. CES budgeted only the software, and Jollibee had no realistic plan.",
          "Phase two, clean the data: one clean product list, recipes defined once, a physical stock count, and size variants instead of duplicate items. Like MIE, unlike CES and National Grid.",
          "Phase three, re-engineer: adopt the ERP's standard processes instead of heavy customization. Remember MIE's BPR versus National Grid's six hundred thirty-six customizations.",
          "Phase four, pilot: go live at one branch first, with the real menu and real staff.",
          "Phase five, test: simulate the morning rush, refunds, discounts, offline mode, and closing. Cisco and Nike didn't test at volume.",
          "Phase six, train baristas and managers before go-live, and appoint a super-user per branch.",
          "Phase seven, parallel run: keep the old notebook or point of sale read-only for a few weeks and compare totals daily. Jollibee had no fallback.",
          "Phase eight, a go or no-go gate: expand only when sales match, stock variance is low, and staff are confident. And never launch during the Christmas rush. A deadline is not a readiness criterion.",
          "And phase nine, improve: review KPIs monthly and add modules like loyalty or an online store later, just as Samsung kept evolving its ERP.",
        ],
      },
      {
        title: "Bonus: connect the café to the other topics",
        html: H.cards(
          [
            { b: 0, icon: "📣", title: "Digital marketing", color: "var(--pink)", body: "Google Business Profile with consistent NAP + local keywords (“coffee near UP Manila”) · Instagram for 18–30 students · collect name/number/email via loyalty sign-up → SMS/email promos · remarketing · respond to reviews (ORM)." },
            { b: 1, icon: "🤖", title: "Chatbots", color: "var(--teal)", body: "<b>BotPenguin</b> for FAQs and reservations on FB/IG/website with live-chat handoff · <b>ManyChat</b> comment-to-DM (“comment LATTE for a discount”) · <b>Botpress</b> if it must answer from long documents or call the ERP's API." },
            { b: 2, icon: "🛠️", title: "CASE tools", color: "#5b6478", body: "If your group built the café ERP: model it with <b>PlantUML</b> (use case, class, sequence diagrams); design the DB with <b>pgAdmin's ERD tool</b> (forward-engineer ERD → SQL); <b>GitHub</b> for collaboration." },
          ],
          3,
          "small"
        ),
        beats: [
          "Bonus: the café connects to the other topics too, which makes for a strong combined essay. For digital marketing: a Google Business Profile with consistent name, address, and phone, plus local keywords like coffee near UP Manila. Instagram for students aged eighteen to thirty. Collect names, numbers, and emails through a loyalty sign-up for SMS and email promos. And respond to reviews.",
          "For chatbots: BotPenguin for FAQs and reservations with live-chat handoff, ManyChat for comment-to-DM promos like, comment LATTE for a discount, and Botpress if it must answer from long documents or check order status through the ERP's API.",
          "And for CASE tools: if your group built the café ERP, model it with PlantUML diagrams, design the database with pgAdmin's ERD tool, and collaborate on GitHub. We'll cover all of these in the next chapters.",
        ],
      },
      {
        title: "Checkpoint",
        quiz: {
          q: "In the latte story, what automatically creates the draft purchase order for milk?",
          options: ["The cashier's shift close-out", "A reorder rule triggered when milk falls below its minimum", "The owner's dashboard", "The loyalty program"],
          answer: 1,
          explain: "The recipe/BOM deducts milk on every sale; when stock drops below the minimum, a reorder rule drafts a PO for the manager to approve. That's procure-to-pay kicking in automatically.",
        },
        beats: ["Checkpoint. In the latte story, what automatically creates the draft purchase order for milk?"],
      },
    ],
  });
})();
