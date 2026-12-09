H.chapter({
  title: "Welcome",
  color: "#2f6fed",
  scenes: [
    {
      title: "Welcome",
      bare: true,
      cls: "title-scene",
      html: `${H.hero(
        "CMSC 128.2 · Exam Review",
        "Running a business on one brain",
        "ERP systems, the six ERP options, their histories, real-world case studies, plus digital marketing, chatbots and CASE tools.",
        0
      )}
      ${H.note("No background needed. Every term gets explained the first time it shows up.", 2, "blue")}`,
      beats: [
        "Hi! Welcome to your complete exam review for CMSC 128.2.",
        "In this video, we'll go through everything in your four study guides: how businesses run on ERP systems, the six ERP options you need to know, where they came from, the famous success and failure stories, and then digital marketing, chatbots, and CASE tools.",
        "If you've never heard any of these words before, that's totally fine. We'll start from zero, and every piece of jargon gets explained the first time it appears.",
      ],
    },
    {
      title: "What's in this video",
      html: H.cards(
        [
          { b: 0, icon: "🧭", title: "Exam game plan", body: "The 3 question types and the 5-step essay frame", color: "var(--blue)" },
          { b: 1, icon: "🧠", title: "ERP fundamentals", body: "What an ERP is, why it matters, what it costs, how to roll it out", color: "var(--green)" },
          { b: 2, icon: "🧰", title: "Six ERP options", body: "Odoo, ERPNext, Dolibarr, Suppliq, Supabase, Google stack, plus the big vendors", color: "var(--purple)" },
          { b: 3, icon: "📜", title: "ERP histories", body: "Who built each one, when, and why that history matters", color: "var(--amber)" },
          { b: 4, icon: "🔥", title: "Case studies", body: "Jollibee, MIE, Cisco, Nike, Samsung & LG, National Grid, CES", color: "var(--red)" },
          { b: 5, icon: "☕", title: "Coffee shop scenario", body: "Applying everything to one make-believe café, plus practice essays", color: "var(--brown)" },
          { b: 6, icon: "📣", title: "Digital marketing", body: "SEO, SEM, local SEO, and the 8 pieces of the puzzle", color: "var(--pink)" },
          { b: 7, icon: "🤖", title: "Chatbots", body: "Botpress, BotPenguin and ManyChat", color: "var(--teal)" },
          { b: 8, icon: "🛠️", title: "CASE tools + cheat sheet", body: "Software modeling tools, then the last-night summary", color: "#5b6478" },
        ],
        3,
        "small"
      ),
      beats: [
        "Here's the road map. First, a game plan for the exam itself: what kinds of questions to expect and how to write an answer that earns marks.",
        "Then the foundations: what an ERP actually is, why companies pay millions for one, and how they roll it out.",
        "Next, the six ERP options from your course, plus the big-name vendors from the case studies.",
        "Then the history of each one, because one of the exam questions is about history.",
        "Then the case studies: real companies that succeeded or crashed and burned with ERP.",
        "After that, we'll apply all of it to a single coffee shop and practice full essay answers.",
        "Then digital marketing,",
        "chatbot platforms,",
        "and CASE tools, ending with a last-night cheat sheet.",
      ],
    },
    {
      title: "How to use this video",
      html: H.row(
        H.list([
          [0, "<b>It's interactive.</b> Every few minutes a <b>checkpoint</b> pauses the video and asks you a question."],
          [1, "Use the <b>chapter menu</b> on the left to jump anywhere. Your place is saved."],
          [2, "<b>Space</b> pauses. The <b>arrow keys</b> step back or forward one idea at a time."],
          [3, "Change the <b>speed</b> and turn <b>captions</b> on or off in the bottom bar."],
        ]),
        H.note("💡 Tip: the first time through, just listen. The second time, pause at each checkpoint and try saying the answer out loud before you click.", 4, "green")
      ),
      beats: [
        "A quick note on how this works. It's interactive. Every few minutes there's a checkpoint that pauses the video and asks you a question. Pick an answer and you'll get an explanation.",
        "The chapter menu on the left lets you jump anywhere, and your place is saved if you close the tab.",
        "Press space to pause, and use the arrow keys to step back or forward one idea at a time.",
        "You can also change the speed and toggle captions in the bottom bar.",
        "One tip: the first time through, just listen. The second time, try answering each checkpoint out loud before clicking. Alright, let's go.",
      ],
    },
  ],
});
