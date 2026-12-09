H.chapter({
  title: "CASE Tools",
  color: "#5b6478",
  scenes: [
    {
      title: "What CASE tools are",
      html: `${H.quote("CASE = Computer-Aided Software Engineering: tools that support requirements, analysis, design, development, testing and documentation.", "", 0)}
      ${H.note("They <b>support</b> the developer; they don't replace them.", 1, "blue")}
      ${H.vs(
        { title: "⬆️ Upper CASE", color: "var(--purple)", body: H.list(["<b>Modeling</b>: requirements, analysis, design", "e.g. UML diagrams, ERDs"]) },
        { title: "⬇️ Lower CASE", color: "var(--teal)", body: H.list(["<b>Code and testing</b>", "e.g. code generation, debugging, test tools"]) },
        2,
        2
      )}`,
      beats: [
        "Chapter twelve: CASE tools. This is a supporting topic, condensed in your guide. CASE stands for computer-aided software engineering: tools that support the whole software lifecycle, from requirements, analysis, and design, to development, testing, and documentation.",
        "The key phrase: they support the developer, they don't replace them.",
        "There are two kinds. Upper CASE tools are for modeling: requirements, analysis, and design, like UML diagrams and entity-relationship diagrams. Lower CASE tools are for code and testing.",
      ],
    },
    {
      title: "Forward vs reverse engineering",
      html: `${H.flow(
        [
          { b: 0, label: "📐 Model", sub: "Class diagram / ERD", color: "var(--purple)" },
          { b: 0, label: "Forward →", sub: "Generate", color: "var(--green)" },
          { b: 0, label: "💻 Code / SQL", sub: "Java skeleton / CREATE TABLE…", color: "var(--blue)" },
        ]
      )}
      ${H.flow(
        [
          { b: 1, label: "💻 Code / database", sub: "Existing system", color: "var(--blue)" },
          { b: 1, label: "← Reverse", sub: "Extract", color: "var(--amber)" },
          { b: 1, label: "📐 Model", sub: "Diagram of what exists", color: "var(--purple)" },
        ]
      )}
      ${H.note("⚠️ <b>Limits:</b> generated code is only a <b>skeleton</b>; reverse engineering <b>can't recover design rationale</b> (the “why”).", 2, "red")}`,
      beats: [
        "Two directions to know. Forward engineering goes from model to code. For example, a class diagram generates a Java skeleton, or an ERD, an entity-relationship diagram, generates the SQL to create the database.",
        "Reverse engineering goes the other way: from existing code or a database, back to a model, so you can see what's there.",
        "Their limits: generated code is only a skeleton, and reverse engineering can't recover the design rationale, meaning why things were built that way.",
      ],
    },
    {
      title: "The tools (and which group picked what)",
      html: `${H.table(
        ["Tool", "What it does"],
        [
          { b: 0, cells: ["Umbrello", "UML ↔ code, multi-language, XMI. <b>Group 1's pick</b>"] },
          { b: 0, cells: ["Modelio", "UML + BPMN, Java reverse engineering. <b>Group 3</b>"] },
          { b: 1, cells: ["PlantUML", "Diagrams <b>as code</b> (.puml, @startuml/@enduml), Git-friendly. <b>Groups 2 and 6</b>"] },
          { b: 1, cells: ["pyreverse", "Python code → UML"] },
          { b: 2, cells: ["MySQL Workbench", "EER ↔ SQL, admin, SQL editor"] },
          { b: 2, cells: ["pgAdmin ERD Tool", "Generate an ERD; ERD → SQL"] },
          { b: 3, cells: ["Group 5's lifecycle toolkit", "Figma, GitHub, React DevTools, Pesticide"] },
        ],
        "small"
      )}
      ${H.note("<b>Group 1 statuses:</b> Umbrello <b>selected</b> · MySQL Workbench/pgAdmin conditional · Modelio backup · PlantUML auxiliary · pyreverse conditional · Visual Paradigm <b>rejected</b> (not truly open source) · Papyrus <b>rejected</b> (too heavy).", 4, "blue")}`,
      beats: [
        "The tools from your classmates' presentations. Umbrello does UML to code and back in many languages. That was Group 1's pick. Modelio does UML plus BPMN, the business process notation, with Java reverse engineering. That was Group 3.",
        "PlantUML lets you write diagrams as code, in dot puml files between at-start-uml and at-end-uml tags, which makes them easy to keep in Git. Groups 2 and 6 used it. Pyreverse turns Python code into UML.",
        "MySQL Workbench and pgAdmin's ERD tool are for databases: they go from diagrams to SQL and back.",
        "And Group 5 presented a lifecycle toolkit: Figma for design, GitHub, React DevTools, and Pesticide for layout debugging.",
        "Group 1 also ranked tools. Umbrello was selected. MySQL Workbench and pgAdmin were conditional. Modelio was the backup, PlantUML auxiliary, and pyreverse conditional. Visual Paradigm was rejected for not being truly open source, and Papyrus for being too heavy.",
      ],
    },
    {
      title: "Selection criteria & keeping models useful",
      html: H.row(
        `<h3 style="margin:0">How to choose a CASE tool</h3>${H.list(
          [
            [0, "Open source / cost"],
            [0, "Forward engineering"],
            [0, "Reverse engineering"],
            [0, "Practicality"],
            [0, "Fit to your tech stack"],
            [1, "Team familiarity"],
            [1, "Maintainability (version control)"],
            [1, "Community"],
            [1, "Lifecycle coverage"],
          ],
          "compact"
        )}`,
        `<h3 style="margin:0">Keeping models useful</h3>${H.list(
          [
            [2, "<b>Design before coding</b>"],
            [2, "<b>Assign ownership</b> of each model"],
            [2, "<b>Review after changes</b>: reverse-engineer to detect <b>drift</b> between model and code"],
            [2, "<b>Store .puml files in Git</b>"],
          ],
          "compact"
        )}`
      ),
      beats: [
        "How do you choose a CASE tool? Consider cost and whether it's open source, forward engineering, reverse engineering, practicality, and fit with your tech stack.",
        "Plus team familiarity, maintainability with version control, community support, and how much of the lifecycle it covers.",
        "And to keep models useful over time: design before coding, assign an owner to each model, review after changes by reverse engineering to detect drift, which is when the model and the real code no longer match, and store PlantUML files in Git.",
      ],
    },
    {
      title: "Checkpoint",
      quiz: {
        q: "Generating SQL CREATE TABLE statements from an ERD in pgAdmin is an example of…",
        options: ["Reverse engineering", "Forward engineering", "Lower CASE testing", "Remarketing"],
        answer: 1,
        explain: "Forward engineering goes model → code/SQL. Reverse goes code/DB → model. Remember: the generated output is only a skeleton.",
      },
      beats: ["Checkpoint. Generating SQL create-table statements from an ERD in pgAdmin is an example of what?"],
    },
  ],
});
