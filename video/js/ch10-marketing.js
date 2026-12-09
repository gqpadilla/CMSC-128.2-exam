H.chapter({
  title: "Digital Marketing",
  color: "#d6457f",
  scenes: [
    {
      title: "Digital marketing",
      bare: true,
      cls: "title-scene",
      html: H.hero("Chapter 10", "📣 Digital marketing", "Getting found online, collecting leads, and turning them into customers. (From Dr. Ma. Sheila A. Magboo's lecture.)", 0),
      beats: ["Chapter ten: digital marketing, from Doctor Magboo's lecture. This is all about getting found online, collecting leads, and turning them into customers."],
    },
    {
      title: "Why digital marketing matters",
      html: H.row(
        `${H.bars(
          [
            { b: 0, label: "Youth online / day (before COVID)", value: 6, display: "6 hrs", color: "var(--blue)" },
            { b: 1, label: "During COVID", value: 12, display: "12 hrs", color: "var(--pink)" },
          ],
          12
        )}
        ${H.note("📱 The customer's <b>phone</b> is the new marketing medium. Reach people where their attention already is (the slide: a customer in bed, scrolling).", 2, "blue")}`,
        `<div class="flow vertical small">
          <div class="step"${H.B(3)} style="--c:var(--purple)"><div class="lbl">Channel 1: Social media</div><div class="sub">WhatsApp, Instagram, YouTube, Facebook, LinkedIn, Twitter… + FB/IG Ads</div></div>
          <div class="step"${H.B(3)} style="--c:var(--blue)"><div class="lbl">Channel 2: Google search</div><div class="sub"><b>SEM</b> (paid results) + <b>SEO</b> (organic results)</div></div>
          <div class="arrow"${H.B(4)}>→</div>
          <div class="step"${H.B(4)} style="--c:var(--green)"><div class="lbl">🌐 Your WEBSITE</div><div class="sub">Both channels point traffic here</div></div>
        </div>`
      ),
      beats: [
        "Why does digital marketing matter? According to News18, young people worldwide spent about six hours a day online before COVID.",
        "During COVID, that doubled to twelve hours.",
        "So the customer's phone is now the main marketing medium. The lecture slide shows someone in bed scrolling on their phone. That's where their attention is, so that's where you reach them.",
        "There are two broad online channels. One is social media: Instagram, Facebook, YouTube, WhatsApp, LinkedIn, and so on, with paid ads on Facebook and Instagram. The other is Google search, which has two parts: SEM, search engine marketing, the paid results, and SEO, search engine optimization, the free organic results.",
        "And both channels point traffic to the same place: your website.",
      ],
    },
    {
      title: "Key principle: be where your audience is",
      html: `${H.cards(
        [
          { b: 0, icon: "📸", title: "Ages 18–30 → Instagram", color: "var(--pink)", body: "Students, young professionals" },
          { b: 0, icon: "👍", title: "Ages 40–60 → Facebook", color: "var(--blue)", body: "Parents, established professionals" },
        ],
        2
      )}
      ${H.note("<b>Use it when</b> a scenario asks “which platform should they advertise on?” Start from the audience's <b>age and behaviour</b>, not from what's popular.", 1, "green")}`,
      beats: [
        "The key principle: be where your target audience is. The lecture's example: if your audience is eighteen to thirty, go to Instagram. If they're forty to sixty, go to Facebook.",
        "So when a scenario asks which platform to advertise on, start from the audience's age and behavior, not from what's trendy.",
      ],
    },
    {
      title: "Collecting visitor information (lead generation)",
      html: `${H.big("NAME · NUMBER · EMAIL", 0)}
      ${H.note("Without these, you can't follow up with email, SMS or remarketing. A <b>lead</b> = a potential customer whose contact details you have.", 0, "blue")}
      ${H.cards(
        [
          { b: 1, icon: "📄", title: "Gated content / lead form", color: "var(--purple)", body: "<b>AIM Postgraduate Diploma:</b> “Get Your Brochure.” The visitor gives name, email, phone, country and work experience in exchange for a download." },
          { b: 2, icon: "✉️", title: "Contact form", color: "var(--teal)", body: "<b>Heny Sison Culinary School:</b> “Contact Us” with name, email, subject and message, next to the address, phone and hours." },
          { b: 3, icon: "💬", title: "Ad-triggered chat", color: "var(--blue)", body: "<b>ALVEO Property:</b> a Messenger chat opened from an ad; an auto-reply thanks you and asks for full name, number and email." },
        ],
        3,
        "small"
      )}`,
      beats: [
        "Once people visit, you need to capture three things: their name, number, and email. Without them, you can't follow up with email, SMS, or remarketing. Someone whose contact details you've collected is called a lead.",
        "The lecture shows three ways. One, gated content. The AIM postgraduate page says, get your brochure. You trade a download for the visitor's name, email, phone, and more.",
        "Two, a contact form, like Heny Sison Culinary School's contact us page.",
        "And three, an ad-triggered chat. Clicking an ALVEO Property ad opens a Messenger chat, and an auto-reply thanks you and asks for your full name, number, and email.",
      ],
    },
    {
      title: "The 8 pieces of the digital marketing puzzle",
      html: H.cards(
        [
          { b: 0, icon: "💰", title: "SEM / Google Ads", color: "var(--blue)", body: "Paid results at the top, labelled “Ad.” <i>$6 Google Job Experiment.</i>" },
          { b: 1, icon: "🔎", title: "SEO", color: "var(--green)", body: "Make your site rank higher on the search results page (SERP), ideally page 1. Organic = unpaid." },
          { b: 2, icon: "📱", title: "Social media", color: "var(--pink)", body: "Market on the platforms your audience uses: 18–30 IG, 40–60 FB." },
          { b: 3, icon: "📧", title: "Email marketing", color: "var(--purple)", body: "Direct channel to your list. Subscribers opted in, so it's more likely to convert." },
          { b: 4, icon: "💬", title: "SMS marketing", color: "var(--teal)", body: "Promotions by text message, using the numbers you collected." },
          { b: 5, icon: "🔁", title: "Remarketing", color: "var(--amber)", body: "Ads to people who already visited or engaged. <i>Airbnb shows you the place you didn't book.</i>" },
          { b: 6, icon: "⭐", title: "Online Reputation Mgmt", color: "var(--red)", body: "Manage what people see and say: reviews. Higher review scores → more bookings." },
          { b: 7, icon: "🤳", title: "Influencer marketing", color: "var(--brown)", body: "Hire influencers to persuade followers. Works when their followers = your audience." },
        ],
        4,
        "tiny"
      ),
      beats: [
        "The lecture shows digital marketing as a puzzle with eight pieces. One: SEM, search engine marketing, also called Google Ads. These are the paid results at the top of Google, labelled Ad. The famous example is the Google Job Experiment: a job seeker spent just six dollars on ads using the names of top New York creative directors. When those directors Googled themselves, his ad asking for a job appeared at the top.",
        "Two: SEO, search engine optimization. That's shaping your website so it ranks higher on the search engine results page, or SERP, ideally on page one, for free.",
        "Three: social media marketing, on the platforms your audience actually uses.",
        "Four: email marketing, a direct channel to people on your contact list. Because subscribers chose to sign up, it's more likely to convert into sales.",
        "Five: SMS marketing, sending promotions by text message.",
        "Six: remarketing, showing ads to people who already visited your site or engaged with you. The example: Airbnb. You looked at a place but didn't book, and next time you open the app, there it is again.",
        "Seven: online reputation management, managing what people see and say about you, especially reviews. People are more likely to book a place with a higher review score.",
        "And eight: influencer marketing, hiring influencers to persuade their followers. It works when the influencer's followers match your target audience.",
      ],
    },
    {
      title: "SEM vs SEO (a classic essay comparison)",
      html: `${H.vs(
        {
          title: "💰 SEM (paid)",
          color: "var(--blue)",
          body: H.list(["Immediate visibility", "Stops when the budget stops", "Good for launches, promos, urgent needs", "<i>The $6 Google Job Experiment</i>"]),
        },
        {
          title: "🌱 SEO (organic)",
          color: "var(--green)",
          body: H.list(["Free, but slow to build", "Long-lasting", "Organic results tend to be trusted", "Good for sustainable traffic"]),
        },
        0,
        1
      )}
      ${H.note("<b>Best answer: do both.</b> SEM for quick wins while SEO builds up, then remarketing + email/SMS to convert the leads you collect.", 2, "green")}`,
      beats: [
        "SEM versus SEO is a classic comparison. SEM is paid. It gives immediate visibility, but it stops the moment your budget stops. It's good for launches, promos, and urgent needs.",
        "SEO is unpaid. It's slow to build but long-lasting, and people tend to trust organic results more. It's good for sustainable, long-term traffic.",
        "The strongest essay answer usually says: do both. Use SEM for quick wins while SEO builds up, then use remarketing, email, and SMS to convert the leads you collect.",
      ],
    },
    {
      title: "Local search marketing & Local SEO",
      html: H.row(
        `${H.list([
          [0, "<b>Local search marketing:</b> optimizing a local business's online presence with paid and unpaid tactics (search ads + local SEO), so it shows up when people search <i>in a particular location</i>."],
          [1, "<b>Goal of local SEO:</b> appear prominently in the <b>Local Map Pack</b> and/or organic results."],
          [2, "Most important step: set up a <b>Google Business Profile (GBP)</b>, formerly Google My Business: a free listing with your essential business info. A well-optimized GBP improves your chances in local results and Google Maps."],
        ])}`,
        `<div class="panel"${H.B(1)} style="font-size:15px">
          <div style="border:1px solid var(--line);border-radius:10px;padding:8px 12px;margin-bottom:10px;color:var(--ink2)">🔎 coffee near UP Manila</div>
          <div style="height:110px;border-radius:10px;background:linear-gradient(135deg,#dfe9d8,#cfe0ef);position:relative;margin-bottom:10px">
            <span style="position:absolute;left:22%;top:30%;font-size:26px">📍</span><span style="position:absolute;left:55%;top:50%;font-size:26px">📍</span><span style="position:absolute;left:75%;top:22%;font-size:26px">📍</span>
          </div>
          ${["Kape ni Juan ★4.8 · Open", "Brew Lab ★4.6 · Open", "Café Uno ★4.4 · Closes 9PM"].map((t) => `<div style="padding:6px 0;border-top:1px solid var(--line)"><b>${t.split(" ★")[0]}</b> ★${t.split(" ★")[1]}</div>`).join("")}
          <div class="kicker" style="margin-top:6px;font-size:11px">The Local Map Pack (illustration)</div>
        </div>`
      ),
      beats: [
        "Next, local search marketing: optimizing a local business's online presence, with both paid and unpaid tactics, so it shows up when people search for something in a particular location.",
        "The goal of local SEO is to appear in the Local Map Pack, that box of map pins and three businesses you see when you search something like coffee near UP Manila.",
        "It works like regular SEO with a few extra steps, and the most important one is setting up a Google Business Profile, formerly Google My Business. It's a free listing with your essential business information, and a well-optimized profile improves your chances in local results and Google Maps.",
      ],
    },
    {
      title: "Local SEO best practices (memorize all six)",
      html: H.cards(
        [
          { b: 0, icon: "🔑", title: "1. Keyword research", body: "Keywords tied to your products, location and competition that customers will search for." },
          { b: 1, icon: "📱", title: "2. On-page optimization", body: "Mobile-friendly, locally focused site; optimize titles, headings, links, meta descriptions, content." },
          { b: 2, icon: "📍", title: "3. Local listings", body: "A complete, active GBP. Keep <b>NAP</b> (Name, Address, Phone) <b>consistent</b> across directories." },
          { b: 3, icon: "⭐", title: "4. Reviews", body: "Positive, authentic reviews (especially on GBP), responded to quickly." },
          { b: 4, icon: "🔗", title: "5. Backlinks", body: "Inbound links from relevant local and industry sources to boost authority." },
          { b: 5, icon: "📝", title: "6. Content marketing", body: "Consistent, high-quality, locally relevant content that answers your audience's questions." },
        ],
        3,
        "small"
      ),
      beats: [
        "There are six local SEO best practices to memorize. One: keyword research. Find keywords tied to your products, your location, and your competition.",
        "Two: on-page optimization. A mobile-friendly, locally focused website, with optimized titles, headings, links, meta descriptions, and content.",
        "Three: local listings. A complete, active Google Business Profile, and a consistent NAP, meaning name, address, and phone, across every online directory.",
        "Four: reviews. Positive, authentic reviews, responded to quickly.",
        "Five: backlinks. Links to your site from relevant local and industry websites, which boost your authority.",
        "And six: content marketing. Consistently share quality, local content that answers your audience's questions.",
      ],
    },
    {
      title: "The 3-step SEO formula",
      html: H.row(
        `${H.flow(
          [
            { b: 0, label: "1. Find keywords", sub: "What do people actually type?" },
            { b: 1, label: "2. Filter by buying intention", sub: "Long-tail beats broad" },
            { b: 2, label: "3. Natural placement + synonyms", sub: "Semantic SEO" },
          ],
          "vertical small"
        )}`,
        `<div class="panel"${H.B(0)} style="font-size:17px">
          <div style="border:1px solid var(--line);border-radius:10px;padding:8px 12px">🔎 running sho|</div>
          <div style="padding:6px 12px;color:var(--ink2)">running shoes for women<br>running shoes nike<br>running shoes manila<br>running shoes philippines</div>
          <div class="kicker" style="font-size:11px">Google autocomplete · plus Ahrefs: keyword difficulty (KD) & search volume</div>
        </div>
        ${H.vs({ title: "“shoes”", color: "var(--red)", body: "<p style='margin:0;font-size:16px'>Huge volume, <b>no buying intention</b></p>" }, { title: "“running shoes for women manila”", color: "var(--green)", body: "<p style='margin:0;font-size:16px'>Long-tail, <b>high buying intention</b></p>" }, 1, 1)}
        ${H.note("Instead of repeating “organic barley,” use “barley superfood benefits,” “natural barley for health,” “best organic grains for wellness.” Google understands synonyms.", 2, "green")}`
      ),
      beats: [
        "Now the three-step SEO formula. Step one: find keywords, meaning what people actually type. Use Google autocomplete: type running sho, and it suggests running shoes for women, Nike, Manila, Philippines. Tools like Ahrefs' free keyword generator also show keyword difficulty and search volume.",
        "Step two: filter by buying intention. Would you rather rank for shoes, which is huge but has no buying intention, or for a longer keyword like running shoes for women Manila, from someone ready to buy? Those longer, specific phrases are called long-tail keywords.",
        "Step three: natural placement plus synonyms. Work keywords smoothly into headings and paragraphs, and use related terms, because Google understands synonyms. That's called semantic SEO. Instead of repeating organic barley, say barley superfood benefits, or natural barley for health.",
      ],
    },
    {
      title: "What to avoid: black-hat SEO",
      html: H.vs(
        {
          title: "❌ Bad",
          color: "var(--red)",
          body: `<p style="font-size:16px;margin:0 0 8px;font-style:italic">“Our organic barley is the best organic barley. If you love organic barley, buy our organic barley today.”</p>${H.list([
            [0, "<b>Keyword stuffing</b> (above)"],
            [1, "<b>Hiding keywords:</b> white text on white; irrelevant keywords in meta tags/alt text"],
            [1, "<b>Forcing keywords:</b> “Organic barley Philippines best buy organic barley Philippines cheapest…”"],
            [2, "<b>Why it's bad:</b> unnatural repetition, robotic, no real value, spammy CTA"],
          ])}`,
        },
        {
          title: "✅ Good: “Boost Your Health Naturally with Organic Barley”",
          color: "var(--green)",
          body: H.list([
            [3, "Uses related keywords naturally: health benefits, digestion, immune function, fiber, antioxidants"],
            [3, "Gives real information: why choose it, how to use it, why ours is different"],
            [3, "Ends with <b>one clear CTA</b> (call to action)"],
          ]),
        },
        0,
        3
      ),
      beats: [
        "And what to avoid, known as black-hat SEO. First, keyword stuffing: our organic barley is the best organic barley, if you love organic barley, buy our organic barley today.",
        "Second, hiding keywords, like white text on a white background, or irrelevant keywords in hidden tags. Third, forcing keywords into robotic phrases.",
        "Why is it bad? The repetition is unnatural, it reads like a robot, there's no real value, and the call to action is spammy.",
        "Compare the lecture's good example, titled boost your health naturally with organic barley. It uses related keywords naturally, like digestion, immune function, and fiber. It gives real information: why choose it, how to use it, and why theirs is different. And it ends with one clear call to action.",
      ],
    },
    {
      title: "Concept → scenario cue map",
      html: H.table(
        ["If the scenario says…", "Reach for…"],
        [
          { b: 0, on: 0, cells: ["“Nobody finds us online / nearby customers don't know we exist”", "Local search marketing, GBP, NAP consistency, reviews, local SEO practices"] },
          { b: 0, on: 0, cells: ["“We have a launch / promo next week”", "SEM / Google Ads (immediate), social ads on the right platform"] },
          { b: 1, on: 1, cells: ["“Our website gets traffic but no sales”", "Collect name/number/email → email & SMS, remarketing, buying-intention keywords"] },
          { b: 1, on: 1, cells: ["“People visit but leave without buying”", "Remarketing (Airbnb)"] },
          { b: 2, on: 2, cells: ["“Bad reviews / a viral complaint”", "ORM: respond quickly, encourage authentic reviews"] },
          { b: 2, on: 2, cells: ["“Our product targets young people / older professionals”", "Be where your audience is: 18–30 IG, 40–60 FB; influencers"] },
          { b: 2, on: 2, cells: ["“A writer wants to repeat our keyword everywhere”", "Keyword stuffing is black-hat → natural placement, semantic SEO"] },
        ],
        "small"
      ),
      beats: [
        "Here's a cheat code: a map from what a scenario says to which concept to use. If nobody can find the business online, or nearby customers don't know it exists, use local search marketing, a Google Business Profile, consistent NAP, and reviews. If there's a launch next week, use SEM, because it's immediate.",
        "If the website gets traffic but no sales, collect names, numbers, and emails for email and SMS, use remarketing, and target buying-intention keywords. If people visit but leave without buying, that's remarketing, like Airbnb.",
        "Bad reviews or a viral complaint? Online reputation management: respond quickly. Targeting young people or older professionals? Be where your audience is. And a writer who wants to repeat a keyword everywhere? That's keyword stuffing. Use natural placement instead.",
      ],
    },
    {
      title: "Practice scenarios (model outlines)",
      html: H.cards(
        [
          { b: 0, icon: "☕", title: "1. The neighbourhood café", color: "var(--brown)", body: "Few customers; owner posts on FB occasionally.<br><b>→</b> A visibility problem; students (18–30) not reached. GBP (photos, hours, menu), consistent NAP, “coffee near [university],” reviews; shift to <b>Instagram</b> + micro-influencers; collect contacts via Wi-Fi/loyalty sign-up → SMS/email; remarket. Measure foot traffic, GBP views, leads." },
          { b: 1, icon: "🌾", title: "2. The keyword-stuffed page", color: "var(--green)", body: "“organic barley Philippines” ×20, not ranking.<br><b>→</b> Identify stuffing and explain why it's bad; apply the 3-step formula; rewrite like the good example (benefits, how to use, why ours, one CTA); optionally run SEM while SEO recovers." },
          { b: 2, icon: "👟", title: "6. Combined: e-commerce shoe brand", color: "var(--blue)", body: "Google-ad traffic, many abandoned carts, orders in spreadsheets.<br><b>→</b> Marketing: buying-intention keywords, remarket to cart abandoners, capture emails, ORM. Operations: ERP with e-business (B2C, e-logistics) + CRM on one source of truth. Measurement plan + phased rollout." },
        ],
        3,
        "tiny"
      ),
      beats: [
        "Let's run through the guide's practice scenarios. Scenario one: a café near a university has good coffee but few customers, and the owner only posts on Facebook occasionally. Diagnose a visibility problem: the student audience isn't being reached. Set up a Google Business Profile with photos, hours, and menu, keep the NAP consistent, use keywords like coffee near the university, and gather reviews. Move effort to Instagram, maybe with student micro-influencers. Collect contacts through a Wi-Fi or loyalty sign-up for promos, and remarket. Measure foot traffic and leads.",
        "Scenario two: a page repeats organic barley Philippines twenty times and isn't ranking. Identify it as keyword stuffing, explain why it's bad, apply the three-step formula, rewrite it like the good example, and maybe run SEM while SEO recovers.",
        "And scenario six, combining topics: an online shoe brand gets lots of visits from Google ads, but many abandoned carts, and its order data is scattered across spreadsheets. On the marketing side: buying-intention keywords, remarketing to cart abandoners, and email capture. On the operations side: an ERP with e-business components and CRM integration, so marketing data and orders share one source of truth. Then a measurement plan and a phased rollout. The guide's other three scenarios, the retail chain, go live next month, and multi-vendor integration, are ERP questions you already know how to answer.",
      ],
    },
    {
      title: "Checkpoint",
      quiz: {
        q: "A clinic launches a promo next week and needs to appear on Google immediately. Which channel?",
        options: ["SEO", "SEM / Google Ads", "Backlinks", "Content marketing"],
        answer: 1,
        explain: "SEM is paid and immediate, perfect for launches and promos. SEO is free and long-lasting but slow. Best long-term: do both.",
      },
      beats: ["Checkpoint. A clinic is launching a promo next week and needs to appear on Google immediately. Which channel?"],
    },
    {
      title: "Checkpoint",
      quiz: {
        q: "In local SEO, what does NAP stand for, and what's the rule?",
        options: ["Name, Address, Phone: keep it consistent across directories", "News, Ads, Promos: post them daily", "Network, Audience, Platform: pick one", "Name, Age, Preferences: collect them from leads"],
        answer: 0,
        explain: "NAP = Name, Address, Phone. A complete Google Business Profile with consistent NAP everywhere helps you appear in the Local Map Pack.",
      },
      beats: ["Next. In local SEO, what does NAP stand for, and what's the rule?"],
    },
    {
      title: "Checkpoint",
      quiz: {
        q: "You looked at an Airbnb but didn't book. Next time, the app shows it to you again. Which of the 8 pieces is this?",
        options: ["Influencer marketing", "SMS marketing", "Remarketing", "Online reputation management"],
        answer: 2,
        explain: "Remarketing serves ads to people who already visited or engaged. It's the fix for “people visit but leave without buying.”",
      },
      beats: ["Last one. You looked at an Airbnb but didn't book, and next time the app shows it to you again. Which of the eight pieces is this?"],
    },
  ],
});
