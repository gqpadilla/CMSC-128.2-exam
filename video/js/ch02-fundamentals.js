(function () {
  const silo = (name, c) => `<div class="silo"><div class="db" style="--c:${c}"></div>${name}</div>`;
  H.chapter({
    title: "ERP Fundamentals",
    color: "#1f9d6b",
    scenes: [
      {
        title: "ERP fundamentals",
        bare: true,
        cls: "title-scene",
        html: H.hero("Chapter 2", "What is an ERP, really?", "The idea, the value, the components, and the price tag.", 0),
        beats: ["Chapter two: the foundations. What is an ERP, really, and why do companies pay so much for one?"],
      },
      {
        title: "Before ERP vs after ERP",
        html: `<div class="silo-wrap">
          <div class="panel"${H.B(0)}>
            <h3 class="red">Before: every department has its own data</h3>
            <div class="silos">
              ${silo("Sales", "#e0473c")}${silo("HR", "#e69b13")}${silo("Finance", "#7a4fd6")}
              ${silo("Logistics", "#0f9aa8")}${silo("Warehouse", "#d6457f")}${silo("Purchasing", "#8a5a3b")}
            </div>
            ${H.note("“An endless inventory of disconnected spreadsheets.” Numbers don't match, and data is typed in twice.", 1, "red")}
          </div>
          <div class="panel"${H.B(2)}>
            <h3 class="green">After: one shared database</h3>
            <div class="hub">
              <div class="dept">Sales</div><div class="dept">HR</div><div class="dept">Finance</div>
              <div class="dept">Logistics</div><div class="core silo"><div class="db"></div>Central database</div><div class="dept">Warehouse</div>
              <div class="dept">Purchasing</div><div class="dept">CEO</div><div class="dept">AP clerk</div>
            </div>
            ${H.note("Update data in one module and it's updated everywhere: a <b>single source of truth</b>.", 3, "green")}
          </div>
        </div>`,
        beats: [
          "Picture a company before ERP. Sales has its own database. HR has its own. Finance has its own. Logistics, the warehouse, and purchasing each have their own too.",
          "The lecture calls this an endless inventory of disconnected spreadsheets. The same customer gets typed in three times, the numbers never match, and nobody knows which version is right.",
          "Now picture the same company after ERP. Every department plugs into one shared, central database. Everyone, from the CEO down to the accounts payable clerk, the person who pays the suppliers' bills, works from the same data.",
          "And here's the magic: when someone updates data in one module, it's immediately updated everywhere. That's called a single source of truth. There's one correct version of every fact.",
        ],
      },
      {
        title: "The definition (say this in your essay)",
        html: `${H.quote("ERP: the systems and software packages organizations use to manage day-to-day activities such as accounting, procurement, project management and manufacturing.", "Lecture definition", 0)}
        ${H.list([
          [1, "It integrates <b>all departments and functions</b> into a single IT system (or an integrated set) so people make <b>enterprise-wide decisions</b> from <b>enterprise-wide information</b>."],
          [2, "At its heart is a <b>central database</b> with a <b>common schema</b> (one agreed data structure)."],
          [3, "That removes duplication and gives <b>data integrity</b>: the data is correct, up to date and complete."],
          [4, "It's the organization's <b>backbone</b> for decision-making."],
        ])}`,
        beats: [
          "Here's the formal definition from the lecture. ERP is the systems and software packages organizations use to manage day-to-day activities, such as accounting, procurement, which just means buying, project management, and manufacturing.",
          "It integrates all departments and functions into one IT system, or an integrated set of systems, so employees can make enterprise-wide decisions using enterprise-wide information.",
          "At its heart is a central database with a common schema. A schema is just the agreed structure of the data, like the column headings everyone has to use.",
          "Because everyone shares one database, duplication disappears, and you get data integrity. The data is correct, up to date, and complete.",
          "That's why the lecture calls ERP the backbone of the organization's decision-making.",
        ],
      },
      {
        title: "How ERP automates a process: order-to-cash",
        html: `${H.flow(
          [
            { b: 0, label: "Sales", sub: "Quote → sales order", color: "var(--blue)" },
            { b: 1, label: "Warehouse", sub: "Pack and ship", color: "var(--amber)" },
            { b: 2, label: "Accounting", sub: "Billing → payment", color: "var(--purple)" },
            { b: 3, label: "Receiving", sub: "Returns", color: "var(--red)" },
          ]
        )}
        <div class="center"${H.B(4)}><div class="db" style="--c:var(--green);width:120px;height:90px"></div><b style="font-size:20px">Every step reads and writes the same central store</b></div>`,
        beats: [
          "Let's see ERP automate a process. The lecture uses the order-to-cash cycle, which is everything from a customer ordering to the company getting paid. It starts in Sales: a quote becomes a sales order.",
          "The warehouse instantly sees that order and packs and ships it. Nobody has to email or re-type it.",
          "Accounting sees that it shipped, sends the bill, and records the payment.",
          "And if the customer returns something, Receiving handles it.",
          "Every one of those steps reads and writes the same central information store. That's what integration means in practice.",
        ],
      },
      {
        title: "How big is ERP?",
        html: `${H.stats([
          { b: 0, num: "20,000", label: "SAP installations" },
          { b: 0, num: "10 million", label: "SAP users" },
          { b: 1, num: "~30%", label: "…and that's only SAP's share of the ERP market", color: "var(--red)" },
        ])}
        ${H.note("SAP is the leading ERP vendor. Remember this fact: it shows how huge the market is.", 2, "blue")}`,
        beats: [
          "How big is this industry? The lecture gives one fact worth quoting. SAP, the leading ERP vendor, had twenty thousand installations and ten million users.",
          "And yet that was only about thirty percent of the ERP market.",
          "So ERP is a massive industry, and SAP will come up again and again in the case studies.",
        ],
      },
      {
        title: "Business value: the 8 points",
        html: H.cards(
          [
            { b: 0, icon: "📊", title: "Business insight", body: "from real-time reports" },
            { b: 1, icon: "💸", title: "Lower operational costs", body: "via streamlined processes" },
            { b: 2, icon: "🤝", title: "Enhanced collaboration", body: "shared data in contracts, requisitions, POs" },
            { b: 3, icon: "⚡", title: "Improved efficiency", body: "via a common user experience" },
            { b: 4, icon: "🏗️", title: "Consistent infrastructure", body: "back office to front office look the same" },
            { b: 5, icon: "👍", title: "High user adoption", body: "from a common UX and design" },
            { b: 6, icon: "🛡️", title: "Reduced risk", body: "data integrity and financial controls" },
            { b: 7, icon: "🏢", title: "Lower management costs", body: "uniform, integrated systems" },
          ],
          4,
          "tiny"
        ),
        beats: [
          "Why would a company want this? The lecture lists eight points of business value. One: better business insight, because reports are real-time.",
          "Two: lower operational costs, because processes are streamlined.",
          "Three: enhanced collaboration, since people share data in contracts, requisitions, and purchase orders.",
          "Four: improved efficiency from a common user experience.",
          "Five: a consistent infrastructure, so the back office and the front office look and work the same way.",
          "Six: high user adoption, because one familiar design is easier to learn.",
          "Seven: reduced risk, thanks to data integrity and financial controls.",
          "And eight: lower management and operational costs, from having uniform, integrated systems.",
        ],
      },
      {
        title: "Evolution of ERP (lecture view)",
        html: H.cards(
          [
            { b: 0, icon: "🏭", title: "ERP (~1990)", body: "Materials planning, order entry, distribution, general ledger, accounting, shop-floor control", color: "var(--blue)" },
            { b: 1, icon: "🌐", title: "Extended ERP (~2000)", body: "Scheduling, forecasting, capacity planning, e-commerce, warehousing, logistics", color: "var(--purple)" },
            { b: 2, icon: "🧩", title: "ERP-II (present)", body: "Project mgmt, knowledge mgmt, workflow mgmt, CRM, HR mgmt, portal capability, integrated financials", color: "var(--green)" },
          ],
          3
        ) + H.note("Each generation reaches further: from the factory floor, to the whole company, to customers and partners. (Full history in Chapter 5.)", 3, "blue"),
        beats: [
          "ERP also evolved. Around 1990, ERP covered the internal basics: materials planning, order entry, distribution, the general ledger, which is the master record of all the money, accounting, and shop-floor control.",
          "Around 2000 came extended ERP, which added scheduling, forecasting, capacity planning, e-commerce, warehousing, and logistics.",
          "And today we have ERP two, which adds project management, knowledge management, workflow management, CRM, HR management, portals, and integrated financials.",
          "Notice the pattern. Each generation reaches further out: from the factory floor, to the whole company, to customers and partners. We'll do the full history in chapter five.",
        ],
      },
      {
        title: "Core vs extended ERP components",
        html: H.vs(
          {
            title: "Core ERP: internal operations",
            color: "var(--blue)",
            body: H.list([
              [1, "<b>Accounting & Finance:</b> general ledger, AP, AR, budgeting, assets. Most useful feature: <b>credit management</b>."],
              [2, "<b>Production & Materials:</b> demand forecasting, production scheduling, job costing, quality control."],
              [3, "<b>Human Resources:</b> payroll, benefits, compensation, performance, tax compliance. It can even flag employees likely to leave."],
            ]),
          },
          {
            title: "Extended ERP: external operations",
            color: "var(--purple)",
            body: H.list([
              [4, "<b>Business Intelligence</b>"],
              [4, "<b>CRM:</b> customer relationship management"],
              [4, "<b>SCM:</b> supply chain management"],
              [5, "<b>E-business:</b> e-logistics (transporting and storing goods) and e-procurement (B2B buying online). It needs two channels: <b>B2C</b> for customers and <b>B2B</b> for suppliers and partners."],
            ]),
          },
          0,
          4
        ),
        beats: [
          "Next, the parts of an ERP. The lecture splits them into core and extended. Core ERP handles internal operations, the stuff inside the company.",
          "First, accounting and finance: the general ledger, accounts payable, meaning money you owe, accounts receivable, meaning money owed to you, plus budgeting and asset management. The lecture says the most useful feature here is credit management.",
          "Second, production and materials management: demand forecasting, production scheduling, job cost accounting, and quality control.",
          "Third, human resources: payroll, benefits, compensation, performance reviews, and tax compliance. It can even flag employees who are likely to leave unless they get better pay or benefits.",
          "Extended ERP handles external operations, the stuff that reaches outside the company: business intelligence, customer relationship management, and supply chain management.",
          "Plus e-business. That covers e-logistics, the transport and storage of goods, and e-procurement, which is businesses buying from other businesses online. So vendors need two channels: B2C, business to consumer, for customers, and B2B, business to business, for suppliers and partners.",
        ],
      },
      {
        title: "SCM + CRM + ERP: the backbone of e-business",
        html: `${H.table(
          ["System", "Primary users", "Main benefit"],
          [
            { b: 0, on: 0, cells: ["CRM", "Sales, marketing, customer service", "Sales forecasts, sales strategies, marketing campaigns"] },
            { b: 1, on: 1, cells: ["SCM", "Customers, resellers, partners, suppliers, distributors", "Market demand, resource and capacity limits, real-time scheduling"] },
            { b: 2, on: 2, cells: ["ERP", "Accounting, finance, logistics, production", "Forecasting, planning, purchasing, materials, warehousing, inventory, distribution"] },
          ],
          "small"
        )}
        ${H.row(
          H.note("<b>Middleware</b> = software that sits between two or more applications and connects them.<br><b>EAI middleware</b> packages common functions so connecting different vendors' systems is faster. <i>Nike mixed SAP + i2 + Siebel, a classic integration risk.</i>", 3, "blue"),
          H.note("An ERP must be: <b>flexible</b> · <b>modular & open</b> · <b>comprehensive</b> · <b>beyond the company</b> (reaching suppliers, partners and customers).", 4, "green")
        )}`,
        beats: [
          "Three acronyms you'll see everywhere. CRM, customer relationship management, is used by sales, marketing, and customer service. It gives you sales forecasts, strategies, and campaigns.",
          "SCM, supply chain management, connects you with customers, resellers, partners, suppliers, and distributors. It tells you about market demand, capacity limits, and real-time scheduling.",
          "And ERP serves accounting, finance, logistics, and production, handling forecasting, planning, purchasing, materials, warehousing, inventory, and distribution. Integrated together, these three are the backbone of e-business.",
          "But what if they come from different vendors? Then you need middleware, which is software that sits between applications and connects them. EAI middleware, short for enterprise application integration, packages common functions to make that faster. Remember Nike: it mixed SAP, i2, and Siebel, which is a classic integration risk.",
          "Finally, the lecture says an ERP must be flexible, modular and open, comprehensive, and must reach beyond the company to suppliers, partners, and customers.",
        ],
      },
      {
        title: "Benefits vs cost: the TCO",
        html: H.row(
          `<div>${H.bars(
            [
              { b: 0, label: "Average savings / year", value: 1.6, display: "$1.6M", color: "var(--green)" },
              { b: 1, label: "Average TCO", value: 15, display: "$15M", color: "var(--red)" },
              { b: 2, label: "Highest TCO", value: 300, display: "$300M", color: "#7a2018" },
              { b: 2, label: "Lowest TCO", value: 0.4, display: "$400K", color: "var(--amber)" },
            ],
            300
          )}
          ${H.note("Benefits: integrated financial info · integrated customer orders · standardized, faster manufacturing · reduced inventory · standardized HR info.", 0, "green")}</div>`,
          `<div>${H.list(
            [
              [3, "Software"],
              [3, "Consulting fees"],
              [3, "Process rework"],
              [3, "Customization"],
              [3, "Integration & testing"],
              [3, "Training"],
              [3, "Data warehouse integration & data conversion"],
            ],
            "compact num"
          )}
          ${H.note("<b>TCO = total cost of ownership.</b> The license is only one line of seven!", 4, "red")}</div>`
        ),
        cls: "",
        beats: [
          "Now, money. The benefits are real: integrated financial information, integrated customer orders, standardized and faster manufacturing, reduced inventory, and standardized HR data. Average savings are about one point six million dollars a year.",
          "But look at the cost. The average total cost of ownership, or TCO, is fifteen million dollars.",
          "The highest is three hundred million dollars, and the lowest is four hundred thousand.",
          "TCO is everything it really costs to own the system, not just the price tag. The lecture lists seven items: software, consulting fees, process rework, customization, integration and testing, training, and data warehouse integration and data conversion, which means moving the old data in.",
          "Here's the essay point: the license is only one line out of seven. Companies that budget just for the software, like CES in our case studies, get burned.",
        ],
      },
      {
        title: "The future of ERP",
        html: H.list([
          [0, "The lines between <b>SCM, CRM and ERP</b> keep blurring."],
          [1, "The <b>Internet</b> integrates data and processes across departments."],
          [2, "Interfaces become <b>customizable employee browsers</b>."],
          [3, "<b>Wireless</b> technology supports a mobile workforce."],
        ]) + H.note("Today that means cloud ERP, in-memory databases and AI forecasting (more in Chapter 5).", 4, "blue"),
        beats: [
          "Finally, the lecture's view of the future of ERP. The lines between SCM, CRM, and ERP keep blurring.",
          "The Internet integrates data and processes across departments.",
          "Interfaces become customizable browsers for employees.",
          "And wireless technology supports a mobile workforce.",
          "Today, that looks like cloud ERP, in-memory databases, and AI forecasting, which we'll see in the histories.",
        ],
      },
      {
        title: "Checkpoint",
        quiz: {
          q: "A retail chain's monthly reports never match because sales, inventory and accounting use separate systems. Which ERP idea fixes this?",
          options: ["Remarketing", "A single source of truth on one central database", "Big bang rollout", "Open-core licensing"],
          answer: 1,
          explain: "Mismatched numbers come from duplicated data in separate systems. An ERP's central database with a common schema gives one correct version of every fact.",
        },
        beats: ["Checkpoint. A retail chain's monthly reports never match, because sales, inventory, and accounting use separate systems. Which ERP idea fixes this?"],
      },
      {
        title: "Checkpoint",
        quiz: {
          q: "Which of these is NOT part of the TCO list from the lecture?",
          options: ["Training", "Data conversion", "Influencer fees", "Process rework"],
          answer: 2,
          explain: "The seven TCO items are software, consulting, process rework, customization, integration & testing, training, and data warehouse integration & conversion. Influencers belong to digital marketing!",
        },
        beats: ["One more. Which of these is not part of the TCO list from the lecture?"],
      },
    ],
  });
})();
