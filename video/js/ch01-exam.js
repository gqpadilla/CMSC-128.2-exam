H.chapter({
  title: "The Exam Game Plan",
  color: "#2f6fed",
  scenes: [
    {
      title: "It's an essay exam, so knowing isn't enough",
      html: `${H.big("Name it → Apply it → Justify it", 0, "")}
      ${H.cards(
        [
          { b: 1, icon: "🏷️", title: "Name", body: "the right concept or ERP" },
          { b: 2, icon: "🔧", title: "Apply", body: "it concretely to the scenario they gave you" },
          { b: 3, icon: "⚖️", title: "Justify", body: "why it beats the alternatives" },
        ],
        3
      )}`,
      cls: "",
      beats: [
        "First, the exam itself. It's a full essay exam built around situations. So marks don't come from memorizing. They come from using what you know.",
        "Specifically, you earn marks by naming the right concept or ERP,",
        "applying it concretely to the scenario they give you,",
        "and justifying why your choice beats the alternatives. Keep those three verbs in mind: name, apply, justify.",
      ],
    },
    {
      title: "The three question types",
      html: H.cards(
        [
          {
            b: 0,
            icon: "1️⃣",
            title: "General usage of each ERP",
            body: "“Discuss the general usage of Odoo, ERPNext, Dolibarr, Suppliq, Supabase and Google Sheets.”<br><br><b>Earns marks:</b> what kind of tool it is, who uses it, main features, when to choose it, when to avoid it, pricing model.",
            color: "var(--purple)",
          },
          {
            b: 1,
            icon: "2️⃣",
            title: "History of a specific ERP",
            body: "“Trace the history of Odoo” (or ERPNext, SAP, Oracle…). Maybe “the evolution of ERP.”<br><br><b>Earns marks:</b> founder, year, why it was built, name changes, milestones, what it is today, why that history matters.",
            color: "var(--amber)",
          },
          {
            b: 2,
            icon: "3️⃣",
            title: "Scenarios from the presentations",
            body: "“A coffee shop / a company like Nike wants to… How would you use ERP X?”<br><br><b>Earns marks:</b> diagnose → pick the ERP and modules → steps → rollout plan with case lessons → risks.",
            color: "var(--red)",
          },
        ],
        3,
        "small"
      ),
      beats: [
        "There are three kinds of questions to expect. Type one: general usage. Something like, discuss the general usage of Odoo, ERPNext, Dolibarr, Suppliq, Supabase, and Google Sheets. For each one you'd say what kind of tool it is, who uses it, its main features, when to choose it, when to avoid it, and how it's priced.",
        "Type two: history. Trace the history of Odoo, for example, or the evolution of ERP in general. You'd cover the founder, the year, why it was built, its name changes, key milestones, and why that history matters today.",
        "Type three: scenarios based on your classmates' presentations. A coffee shop, or a company like Nike, wants to do something. How would you use ERP X? Here you diagnose the problem, pick the system and modules, explain the steps, plan the rollout using lessons from the case studies, and cover the risks.",
      ],
    },
    {
      title: "The universal 5-step essay frame",
      html: `${H.frame({ 0: [0], 1: [1], 2: [2], 3: [3], 4: [4] }, { 0: 0, 1: 1, 2: 2, 3: 3, 4: 4 })}
      <div style="position:relative;flex:1">
        ${["“The café's problem isn't sales. It's visibility: stock, cash and recipes are tracked in three disconnected places.”",
          "“An ERP integrates all functions on one central database, a single source of truth.”",
          "“The cashier rings up a latte in the POS; the recipe automatically deducts 18 g of beans and 200 ml of milk from Inventory…”",
          "“ERPNext would also work, but Odoo's built-in website and POS on one database fit better for 8 users.”",
          "“Unlike Jollibee's big bang, we pilot one branch first and keep the old system running.”"]
          .map((t, i) => `<div class="quote" data-only="${i}" style="position:absolute;inset:10px 0 auto 0">${t}</div>`)
          .join("")}
      </div>`,
      beats: [
        "Here's the single most useful tool for this whole exam: the five-step essay frame. Step one, diagnose. State the real problem in a sentence or two. The real problem, not the symptom. For example: the café's problem isn't sales, it's visibility. Stock, cash, and recipes are tracked in three disconnected places.",
        "Step two, name the concept or the ERP that fits, and define it briefly. For example: an ERP integrates all functions on one central database, a single source of truth.",
        "Step three, apply. Give concrete steps: which modules, who uses them, and what data flows where. For example: the cashier rings up a latte, and the recipe automatically deducts the beans and milk from inventory.",
        "Step four, justify. Say why your choice beats the closest alternative, and cite a case if you can.",
        "Step five, risks and safeguards. What could go wrong, and how do you prevent it? This is where the case study lessons shine. For example: unlike Jollibee's big bang, we pilot one branch first and keep the old system running.",
      ],
    },
    {
      title: "Shortcut: “Which ERP should they choose?”",
      html: `${H.flow(
        [
          { b: 0, label: "Need", sub: "Many users, tight budget" },
          { b: 1, label: "Deciding feature", sub: "No per-user fees" },
          { b: 2, label: "Pick", sub: "ERPNext" },
          { b: 3, label: "Why not the runner-up", sub: "Odoo's seat fees add up for 40 users" },
          { b: 4, label: "Trade-off", sub: "Needs a capable implementer + training budget (TCO)" },
        ],
        ""
      )}
      ${H.note("Use this one-liner whenever a question asks you to <b>choose</b>. It forces you to compare, which is where the marks are.", 5, "blue")}`,
      beats: [
        "When a question asks which ERP someone should choose, use this shortcut formula. Start with the need. Say, many users on a tight budget.",
        "Then the deciding feature that matters for that need: no per-user fees.",
        "Then your pick: ERPNext.",
        "Then why not the closest alternative: Odoo charges per user, so forty users gets expensive.",
        "And finally, the trade-off to watch: ERPNext needs a capable implementer and a budget for training. That's TCO, total cost of ownership, which we'll explain soon.",
        "This formula forces you to compare, and comparing is exactly where the marks are.",
      ],
    },
    {
      title: "Words that signal you know the course",
      html: `<div style="font-size:24px;line-height:2.1">
        ${[
          "single source of truth", "central database", "data integrity", "integration", "modules", "core vs extended ERP",
          "TCO", "BPR", "big bang vs phased vs parallel vs pilot", "conference room pilot (CRP)", "go/no-go gates",
          "stress / volume testing", "change management", "data migration & cleansing", "vendor lock-in", "open source vs open core", "middleware / EAI",
        ]
          .map((w, i) => `<span class="chip"${H.B(i < 6 ? 0 : i < 11 ? 1 : 2)}>${w}</span>`)
          .join(" ")}
      </div>
      ${H.note("Don't memorize these yet. Every one gets explained later. Just notice them as they come up.", 3, "green")}`,
      beats: [
        "Finally, there's a vocabulary that tells the examiner you know the course. Words like single source of truth, central database, data integrity, modules, and core versus extended ERP.",
        "TCO, BPR, big bang versus phased versus parallel versus pilot, conference room pilot, and go or no-go gates.",
        "Stress testing, change management, data cleansing, vendor lock-in, open source versus open core, and middleware.",
        "Don't try to memorize these now. Every single one gets explained later in this video. Just notice them when they come up, and drop them naturally into your essays.",
      ],
    },
    {
      title: "Checkpoint",
      quiz: {
        q: "In the 5-step essay frame, what comes right after “Diagnose”?",
        options: ["Justify your choice against alternatives", "Name the concept or ERP that fits", "List the risks and safeguards", "Describe the company's background"],
        answer: 1,
        explain: "The order is Diagnose → Name → Apply → Justify → Risks & safeguards. Once you've found the real problem, you name the concept or ERP that solves it.",
      },
      beats: ["Checkpoint time. In the five-step essay frame, what comes right after diagnose?"],
    },
  ],
});
