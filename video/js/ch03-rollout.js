(function () {
  // Tiny visual for each rollout strategy: rows of "sites" switching from old (grey) to new (green)
  const grid = (pattern) =>
    `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:8px">${pattern
      .map((c) => `<div style="height:22px;border-radius:5px;background:${c === "n" ? "var(--green)" : c === "b" ? "linear-gradient(90deg,#9aa3b5 50%,var(--green) 50%)" : "#c9ced8"}"></div>`)
      .join("")}</div>`;
  H.chapter({
    title: "Rolling Out an ERP",
    color: "#e69b13",
    scenes: [
      {
        title: "Rollout strategies (every case uses these)",
        html: H.cards(
          [
            {
              b: 0,
              icon: "💥",
              title: "Big bang",
              color: "var(--red)",
              body: `Everything switches on at once; the old system is turned off.${grid(["n", "n", "n", "n"])}<br><b>Risk:</b> cheapest and fastest <i>if</i> it works, but the highest risk with no fallback.<br><b>Cases:</b> Jollibee 2014 (72 stores closed), Nike 2000 ($100M lost).`,
            },
            {
              b: 1,
              icon: "🪜",
              title: "Phased",
              color: "var(--blue)",
              body: `One module or location at a time, in waves.${grid(["n", "n", "o", "o"])}<br><b>Risk:</b> problems stay contained, but it takes longer.<br><b>Cases:</b> MIE (7 phases), Nike's recovery (by geography, ~6 years).`,
            },
            {
              b: 2,
              icon: "👯",
              title: "Parallel",
              color: "var(--green)",
              body: `Old and new run side by side; compare the outputs.${grid(["b", "b", "b", "b"])}<br><b>Risk:</b> the safest, but double the effort.<br><b>Case:</b> MIE kept its legacy systems view-only for comparison.`,
            },
            {
              b: 3,
              icon: "🧪",
              title: "Pilot",
              color: "var(--purple)",
              body: `One site, branch or process goes live first.${grid(["n", "o", "o", "o"])}<br><b>Risk:</b> proves the system cheaply.<br><b>Cases:</b> MIE and Cisco conference room pilots; LG Philips' pilot-test loop.`,
            },
          ],
          4,
          "tiny"
        ),
        beats: [
          "Buying an ERP is one thing. Switching it on is where companies win or lose. There are four rollout strategies, and every case study uses them, so memorize these. First, big bang. Everything switches on at once and the old system is turned off. It's the cheapest and fastest if it works, but it's the highest risk, because there's no fallback. Jollibee did this in 2014 and closed seventy-two stores. Nike did it in 2000 and lost a hundred million dollars in sales.",
          "Second, phased. You roll out one module or one location at a time, in waves. Problems stay contained, but it takes longer. MIE used seven phases, and Nike's recovery was phased by geography over about six years.",
          "Third, parallel. The old and new systems run side by side, and you compare their outputs. It's the safest option, but it's double the effort. MIE kept its old systems in view-only mode for comparison.",
          "Fourth, pilot. One site, branch, or process goes live first to prove the system cheaply. A related term is a conference room pilot, or CRP, where real users test the system in a controlled room with real scenarios before go-live. MIE and Cisco both used these.",
        ],
      },
      {
        title: "Lessons to quote in ANY ERP scenario",
        html: H.list(
          [
            [0, "<b>Don't rush.</b> Use a realistic plan, timeline and budget: 2–3 years for a large rollout."],
            [1, "<b>Keep the old system as a fallback</b> until the new one is proven."],
            [2, "<b>Test with real data at real volume:</b> functional, integration and stress tests. <span class='muted-ink'>(Cisco, Nike and National Grid all failed here first.)</span>"],
            [3, "<b>Clean the data before migrating.</b> <span class='muted-ink'>(MIE, National Grid, CES)</span>"],
            [4, "<b>Train users before go-live and manage change.</b> <span class='muted-ink'>(MIE; Nike's recovery: 140–180 hrs per employee)</span>"],
            [5, "<b>Vet the implementer</b> for product AND local/industry experience. <span class='muted-ink'>(Jollibee's Capgemini, National Grid's Wipro)</span>"],
            [6, "<b>Use go/no-go readiness gates.</b> “A deadline is not a readiness criterion.” <span class='muted-ink'>(National Grid)</span>"],
          ],
          "num compact"
        ),
        beats: [
          "Now, the seven lessons you can quote in any ERP scenario. These come from Jollibee and every group's case. One: don't rush. Use a realistic plan, timeline, and budget. A large rollout needs two to three years.",
          "Two: keep the old system as a fallback until the new one is proven.",
          "Three: test with real data at real volume. That means functional tests, integration tests, and stress tests, which check whether the system survives a huge number of transactions at once. Cisco, Nike, and National Grid all failed here first.",
          "Four: clean the data before you migrate it. Garbage in, garbage out.",
          "Five: train users before go-live and manage the change. Nike's recovery took a hundred and forty to a hundred and eighty hours of training per employee.",
          "Six: vet the implementer. The consultant who installs the system needs experience with the product and with the local industry. Jollibee's and National Grid's partners lacked that.",
          "And seven: use go or no-go readiness gates. Before going live, check objective criteria, and only launch if they pass. As National Grid taught us, a deadline is not a readiness criterion.",
        ],
      },
      {
        title: "Checkpoint",
        quiz: {
          q: "A café owner wants the new ERP live in all 3 branches on the same day, with the old POS switched off. What's this called, and what's the safer alternative?",
          options: [
            "Parallel run; switch to big bang instead",
            "Big bang; pilot one branch and run the old system in parallel",
            "Phased rollout; it's already the safest option",
            "Pilot; expand to all branches at once",
          ],
          answer: 1,
          explain: "Everything at once with no fallback is a big bang, the Jollibee and Nike mistake. Pilot one branch, keep the old POS running in parallel, and expand only when go/no-go criteria pass.",
        },
        beats: ["Checkpoint. A café owner wants the new ERP live in all three branches on the same day, with the old system switched off. What's this called, and what's the safer alternative?"],
      },
    ],
  });
})();
