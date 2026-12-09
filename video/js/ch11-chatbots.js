(function () {
  const steps = (arr, startB = 0) =>
    `<ol class="list num compact" style="font-size:16px">${arr.map((s, i) => `<li${H.B(startB + (s[0] || 0))}>${s[1]}</li>`).join("")}</ol>`;
  H.chapter({
    title: "Chatbot Platforms",
    color: "#0f9aa8",
    scenes: [
      {
        title: "Chatbot platforms",
        bare: true,
        cls: "title-scene",
        html: `${H.hero("Chapter 11", "🤖 Botpress · BotPenguin · ManyChat", "How they work, how to implement each, and how to choose.", 0)}
        ${H.note("Answer frame: <b>Diagnose</b> the business need → <b>Pick</b> the platform → <b>Implement</b> → <b>Justify</b> vs the alternatives → <b>Limitations & safeguards</b>.", 1, "blue")}`,
        beats: [
          "Chapter eleven: chatbot platforms. Botpress, BotPenguin, and ManyChat.",
          "The answer frame is the same idea as before: diagnose the business need, pick the platform, explain how to implement it, justify it against the alternatives, and cover limitations and safeguards.",
        ],
      },
      {
        title: "Two kinds of chatbot logic",
        html: `${H.vs(
          {
            title: "🔀 Rule-based (flow) chatbot",
            color: "var(--blue)",
            body: H.list([
              "Follows a pre-built <b>flowchart</b>: buttons, keywords and conditions decide the next message",
              "<b>+</b> Predictable, easy to control, cheap; great for menus, FAQs, collecting leads",
              "<b>−</b> Breaks when users type something the flow didn't expect",
              "<i>e.g. ManyChat comment-to-DM flow; a BotPenguin chat flow</i>",
            ]),
          },
          {
            title: "🧠 AI / LLM chatbot (AI agent)",
            color: "var(--purple)",
            body: H.list([
              "A large language model understands free text and <b>generates</b> answers, often grounded in a knowledge base",
              "<b>+</b> Handles unexpected questions and typos; natural; can take actions with tools",
              "<b>−</b> Can give wrong answers if poorly grounded; costs per use; needs testing and guardrails",
              "<i>e.g. Botpress Autonomous Node; BotPenguin AI agent; ManyChat AI Step</i>",
            ]),
          },
          0,
          1
        )}
        ${H.note("All three platforms now <b>combine both</b>. They differ in what they lead with: ManyChat → marketing flows · BotPenguin → no-code omnichannel bots · Botpress → AI agents.", 2, "green")}`,
        beats: [
          "First, the two kinds of chatbot logic. A rule-based, or flow, chatbot follows a pre-built flowchart: buttons, keywords, and conditions decide the next message. It's predictable, easy to control, and cheap, which makes it great for menus, FAQs, and collecting leads. But it breaks when users type something the flow didn't expect.",
          "An AI chatbot, or AI agent, uses a large language model to understand free text and generate answers, usually grounded in a knowledge base. It handles unexpected questions and typos, feels natural, and can take actions with tools. But it can give wrong answers if poorly grounded, it costs money per use, and it needs testing and guardrails.",
          "All three platforms now combine both. The difference is what they lead with: ManyChat leads with marketing flows, BotPenguin with no-code bots on many channels, and Botpress with AI agents.",
        ],
      },
      {
        title: "Key terms",
        html: H.row(
          H.table(
            ["Term", "Meaning"],
            [
              { b: 0, cells: ["Flow builder", "Drag-and-drop canvas connecting messages, buttons, conditions, actions"] },
              { b: 0, cells: ["Trigger", "The event that starts an automation: keyword, comment, story mention, ad click, QR code"] },
              { b: 0, cells: ["Channel", "Where the bot talks: website widget, Messenger, Instagram, WhatsApp, Telegram, SMS…"] },
              { b: 1, cells: ["Knowledge base (KB)", "Docs, pages or FAQs the bot searches to answer"] },
              { b: 1, cells: ["Intent", "What the user wants, recognized even with different wording"] },
              { b: 1, cells: ["Human handoff / live chat", "Passing the chat to a real person when the bot can't help"] },
              { b: 2, cells: ["Unified inbox", "One screen for conversations from all channels"] },
              { b: 2, cells: ["Lead", "A potential customer whose details you've collected"] },
              { b: 2, cells: ["Broadcast / drip", "One message to many / a timed series of follow-ups"] },
            ],
            "small"
          ),
          H.note("<b>Meta rules apply to all three.</b> FB Messenger and Instagram bots must use Meta's official API. Instagram bots need a <b>Professional</b> (Business/Creator) account, usually linked to a Facebook Page.<br><br>The <b>24-hour messaging window</b> limits messaging people who haven't interacted recently, which is why <b>comment-to-DM and keyword triggers</b> are popular: <i>the user starts the conversation.</i> Unofficial tools can get an account restricted.", 3, "blue")
        ),
        beats: [
          "Some key terms. A flow builder is the drag-and-drop canvas. A trigger is the event that starts an automation, like a keyword or a comment. A channel is where the bot talks, like a website widget, Messenger, Instagram, or WhatsApp.",
          "A knowledge base is the set of documents or FAQs the bot searches to answer. An intent is what the user wants, recognized even if they word it differently. Human handoff, or live chat, passes the conversation to a real person.",
          "A unified inbox shows conversations from all channels on one screen. A lead is a potential customer whose details you've collected. A broadcast is one message to many people, and a drip is a timed series of follow-ups.",
          "One important rule for all three: Meta's rules. Messenger and Instagram bots must use Meta's official API, and Instagram bots need a professional account. Meta also has a twenty-four-hour messaging window that limits messaging people who haven't interacted recently. That's why comment-to-DM and keyword triggers are popular: the user starts the conversation.",
        ],
      },
      // ---------------- BOTPRESS ----------------
      {
        title: "Botpress: the AI-agent builder (“Brains”)",
        html: `${H.note("Cloud-based <b>AI agent and chatbot builder</b>: give an agent knowledge, define what it can do, connect it to systems, deploy to channels. Main workspace: <b>Botpress Studio</b>, an IDE with a visual flow builder. No code to start, but custom code allowed. (Old v12 was open source; today it's Botpress Cloud.)", 0, "blue")}
        ${H.cards(
          [
            { b: 1, title: "Agent Studio", body: "Visual canvas to design, test and connect tools; real-time team editing" },
            { b: 1, title: "Autonomous Node", body: "An LLM guides the chat and decides which tasks to do (search KB, call a tool)" },
            { b: 2, title: "Knowledge Bases", body: "Files, websites, Notion, Drive, Confluence, GitHub; auto-referenced answers (<b>RAG</b>)" },
            { b: 2, title: "Tables · custom code", body: "Built-in storage (leads, orders); actions/hooks to call APIs" },
            { b: 3, title: "Integrations Hub", body: "190+ tools (HubSpot, Notion, Jira, Calendly)" },
            { b: 3, title: "Channels", body: "Webchat, WhatsApp, Telegram, IG, Messenger, Slack, Twilio voice/SMS" },
            { b: 4, title: "Emulator · HITL · Monitoring", body: "Test before live; human-in-the-loop agent; logs & analytics" },
            { b: 4, title: "Compliance", body: "<b>SOC 2 and GDPR</b>" },
          ],
          4,
          "tiny"
        )}`,
        beats: [
          "Botpress: the AI-agent builder. Memory hook: Botpress equals brains. It's a cloud platform where you give an agent knowledge, define what it can do, connect it to other systems, and deploy it to channels. You build in Botpress Studio, an IDE, or integrated development environment, with a visual flow builder. No code is needed to start, but you can write custom code.",
          "Key features: Agent Studio, the visual canvas where teams build together in real time. And the Autonomous Node, where a language model guides the conversation and decides which task to do, like searching the knowledge base or calling a tool.",
          "Knowledge bases: you upload files, websites, or connect Notion or Google Drive, and the agent references them automatically. That technique is called RAG, retrieval-augmented generation. There are also tables for storing data, and custom code to call APIs.",
          "An integrations hub with over a hundred ninety tools, and deployment to webchat, WhatsApp, Telegram, Instagram, Messenger, Slack, and voice or SMS through Twilio.",
          "Plus an emulator for testing, a human-in-the-loop agent, monitoring, and enterprise compliance: SOC 2 and GDPR.",
        ],
      },
      {
        title: "Botpress: implementation, pros & cons, pricing", cls: "dense",
        html: H.row(
          steps([
            [0, "<b>Create</b> the project: open Studio, new agent, pick a template"],
            [0, "<b>Define</b> the agent: purpose, instructions, personality"],
            [1, "<b>Add knowledge:</b> Knowledge Base → + Add Knowledge Source"],
            [1, "<b>Build workflows:</b> Autonomous Node (+ Search Knowledge) + standard nodes for fixed steps"],
            [1, "<b>Connect tools</b> from the Hub or custom actions"],
            [2, "<b>Test</b> in the emulator"],
            [2, "<b>Publish.</b> Live channels run the published version, so edits need <b>re-publishing</b>"],
            [2, "<b>Deploy:</b> copy the Webchat embed code into your site's HTML; Deploy → Channels for others"],
            [2, "<b>Monitor & improve:</b> logs, conversations, analytics; fix KB gaps; re-publish"],
          ]),
          `${H.vs(
            { title: "Benefits", color: "var(--green)", body: H.list(["Most powerful AI: LLM agents, RAG, tools", "Highly customizable: code, APIs, SDK", "Many channels & integrations", "Enterprise-ready", "Strong learning resources"]) },
            { title: "Limitations", color: "var(--red)", body: H.list(["Steeper learning curve", "Usage costs hard to predict", "Pricier paid plans", "Weak social growth tools vs ManyChat"]) },
            3,
            3
          )}
          ${H.note("💰 <b>Plan + usage:</b> Free (3 bots, small quota) · Plus $150/mo · Team $750/mo (annual) · Enterprise custom. Pay for conversations + <b>AI spend</b>.", 4, "")}`
        ),
        beats: [
          "To implement Botpress: create the project in Studio and pick a template, then define the agent's purpose, instructions, and personality.",
          "Add knowledge sources to the knowledge base, build workflows with an autonomous node for AI-led conversation plus standard nodes for fixed steps, and connect tools from the hub.",
          "Test in the emulator, then publish. Important detail: live channels run the published version, so later edits need re-publishing. Deploy by pasting the webchat embed code into your website's HTML, or connect other channels. Then monitor and improve.",
          "Benefits: the most powerful AI of the three, highly customizable, many channels, and enterprise-ready. Limitations: a steeper learning curve, unpredictable usage costs, pricier plans, and weaker social media growth tools than ManyChat.",
          "Pricing is a plan plus usage: free, Plus at a hundred fifty dollars a month, Team at seven hundred fifty, and Enterprise. You pay for conversations plus AI spend.",
        ],
      },
      // ---------------- BOTPENGUIN ----------------
      {
        title: "BotPenguin: the no-code omnichannel bot (“Breadth”)",
        html: `${H.note("Founded <b>2018</b>. A <b>no-code</b> AI chatbot platform: build, train and launch a bot “in minutes” across many channels, with live chat and marketing automation built in. Uses: lead generation, appointment booking, support. Templates for education, real estate, e-commerce, hotels, hospitals.", 0, "blue")}
        ${H.cards(
          [
            { b: 1, title: "Omnichannel", body: "Website, WhatsApp, Messenger, Instagram, Telegram, <b>MS Teams, SMS, phone calls</b>" },
            { b: 1, title: "No-code flow builder", body: "Drag-and-drop flows; keyword & time-based triggers" },
            { b: 2, title: "AI chatbot & training", body: "Generative AI trained on pages, FAQs, docs; set personality" },
            { b: 2, title: "AI & voice agents", body: "Update CRMs, book appointments, answer calls (higher plans)" },
            { b: 3, title: "Live chat + unified inbox", body: "Human takeover; one inbox; mobile apps" },
            { b: 3, title: "Marketing automation", body: "IG/FB auto-replies, broadcasts, drip campaigns" },
            { b: 4, title: "100+ integrations", body: "ChatGPT, Zapier, Zoho, HubSpot, Google Calendar…" },
            { b: 4, title: "On-premise option", body: "On the top <b>Emperor</b> plan (the only one of the three)" },
          ],
          4,
          "tiny"
        )}`,
        beats: [
          "BotPenguin: the no-code omnichannel bot. Memory hook: BotPenguin equals breadth. Founded in 2018, it lets businesses build, train, and launch a bot in minutes across many channels, with live chat and marketing automation built in. It's used for lead generation, appointment booking, and customer support, with templates for schools, real estate, e-commerce, hotels, and hospitals.",
          "It has the most channels of the three: website, WhatsApp, Messenger, Instagram, Telegram, Microsoft Teams, SMS, and even phone calls. And a no-code drag-and-drop flow builder with keyword and time-based triggers.",
          "Its AI can be trained on your web pages, FAQs, and documents, and AI agents can take actions like updating a CRM or booking appointments, with voice agents on higher plans.",
          "It includes live chat with a unified inbox, so humans can take over, plus Instagram and Facebook auto-replies, broadcasts, and drip campaigns.",
          "Over a hundred integrations, like Zoho, HubSpot, and Google Calendar. And an on-premise option on its top plan, called Emperor, which is the only on-premise option among the three.",
        ],
      },
      {
        title: "BotPenguin: implementation (FB/IG), pros & cons, pricing", cls: "dense",
        html: H.row(
          steps([
            [0, "<b>Sign up</b> (free, no credit card)"],
            [0, "<b>Create a bot:</b> Dashboard → Create New Bot → primary purpose"],
            [0, "<b>Pick the platform</b> (Website, WhatsApp, Facebook, Instagram…)"],
            [1, "<b>Log in to Facebook</b> and allow permissions"],
            [1, "<b>Connect the Page.</b> <b>One bot per Page</b>; Instagram must be a <b>Professional</b> account"],
            [2, "<b>Build the chat flow:</b> greeting, menu buttons, collect name/phone/email, FAQs"],
            [2, "<b>Train the AI</b> on pages, FAQs, docs; set personality"],
            [2, "<b>Set triggers & auto-replies</b> for comments and DMs"],
            [3, "<b>Integrate:</b> send leads to a CRM or calendar"],
            [3, "<b>Test, launch, monitor:</b> test from a separate account; use live chat for handoffs"],
          ]),
          `${H.vs(
            { title: "Benefits", color: "var(--green)", body: H.list(["Easiest to start: no code, templates", "Most channels (incl. Teams, SMS, voice)", "Flat plan pricing", "Live chat + inbox + CRM integrations included", "Generous free plan"]) },
            { title: "Limitations", color: "var(--red)", body: H.list(["Less deep AI/coding than Botpress", "Fewer IG growth tools than ManyChat", "Message caps; branding removal costs extra", "Advanced AI/voice only on higher plans"]) },
            4,
            4
          )}
          ${H.note("💰 <b>Flat plans capped by messages:</b> Baby free (1 bot, 1,000 msgs) · Little $29 · King $99 (AI & voice agents) · Emperor custom (SaaS or on-premise).", 5, "")}`
        ),
        beats: [
          "Implementing BotPenguin on Facebook or Instagram: sign up for free, no credit card needed. Create a new bot, choose its purpose, and pick the platform.",
          "Log in to Facebook, allow the permissions, and connect your page. Remember: one bot connects to one page, and Instagram needs a professional account.",
          "Build the chat flow with a greeting, menu buttons, questions to collect name, phone, and email, and FAQ answers. Train the AI on your pages and documents, and set triggers and auto-replies.",
          "Integrate by sending leads to a CRM or calendar. Then test every path from a separate account, launch, and monitor, using live chat for handoffs.",
          "Benefits: the easiest to start, the most channels, flat pricing, and live chat included. Limitations: less deep AI than Botpress, fewer Instagram growth tools than ManyChat, message caps, and advanced features only on higher plans.",
          "Pricing: flat plans capped by messages. Baby is free with one bot and a thousand messages, Little is twenty-nine dollars, King is ninety-nine with AI and voice agents, and Emperor is custom, including on-premise.",
        ],
      },
      // ---------------- MANYCHAT ----------------
      {
        title: "ManyChat: social-media chat marketing (“Marketing”)",
        html: `${H.note("A <b>chat-marketing automation</b> platform for Instagram, Messenger, WhatsApp, TikTok and SMS, used by creators, marketers, e-commerce brands and agencies. It turns <b>social engagement into leads and sales</b>. Signature use case: <b>comment-to-DM</b>.", 0, "blue")}
        ${H.cards(
          [
            { b: 1, title: "Flow Builder", body: "Messages, buttons, product cards, conditions, actions (tag, save data); simpler Basic Builder" },
            { b: 1, title: "Triggers", body: "Comments on posts/Reels, DM keywords, story replies & mentions, Live comments, ads, QR codes" },
            { b: 2, title: "Quick Automations", body: "Templates: comment-to-DM, follow-to-DM, story-share-to-DM, collect emails" },
            { b: 2, title: "Growth Tools", body: "Capture new contacts: Comments Growth Tool, ref links, widgets" },
            { b: 3, title: "Keyword controls", body: "Include/exclude; specific/all/next post; public reply + private DM" },
            { b: 3, title: "Audience CRM", body: "Tags + custom fields for segmentation" },
            { b: 4, title: "Manychat AI", body: "AI Step · Intention Recognition · Flow Builder Assistant · Text Improver" },
            { b: 4, title: "Live Chat + integrations", body: "Team inbox; e-commerce, email, CRMs, Zapier-style" },
          ],
          4,
          "tiny"
        )}`,
        beats: [
          "ManyChat: social media chat marketing. Memory hook: ManyChat equals marketing. It automates chats on Instagram, Messenger, WhatsApp, TikTok, and SMS, for creators, marketers, and brands. Its focus is turning social engagement, like comments, story mentions, and DMs, into leads and sales. Its signature move is comment-to-DM: someone comments a keyword on your post, and automatically receives a direct message with a link or discount.",
          "Features: a flow builder with messages, buttons, product cards, and conditions. And triggers: comments on posts or reels, DM keywords, story replies and mentions, live comments, ads, and QR codes.",
          "Quick automations, which are ready-made templates like comment-to-DM. And growth tools that capture new contacts.",
          "Keyword controls let you include or exclude words, and apply them to a specific post, all posts, or the next post, with a public reply plus a private DM. And an audience CRM with tags and custom fields for segmentation.",
          "ManyChat AI adds an AI step, intention recognition that understands meaning beyond exact keywords, a flow builder assistant, and a text improver. Plus live chat and integrations.",
        ],
      },
      {
        title: "ManyChat: building a comment-to-DM automation",
        html: `${H.flow(
          [
            { b: 0, label: "📸 Connect", sub: "Instagram Professional account" },
            { b: 0, label: "⚡ Automation", sub: "Quick Automation or Flow Builder" },
            { b: 1, label: "💬 Trigger", sub: "“User comments on your Post or Reel”" },
            { b: 1, label: "🔑 Configure", sub: "Which post · keywords (include/exclude) · public reply" },
          ],
          "small"
        )}
        ${H.flow(
          [
            { b: 2, label: "DM flow", sub: "Greeting → button “Send me the link” → ask email → save to field → tag → deliver link/coupon" },
            { b: 3, label: "🤖 (Optional) AI", sub: "AI Step / Intention Recognition" },
            { b: 3, label: "🧪 Test every path", sub: "Incl. odd answers & fallbacks: no dead ends" },
            { b: 4, label: "🟢 Set Live", sub: "Trigger switched on" },
            { b: 4, label: "📈 Grow & measure", sub: "Promote keyword; track contacts, clicks, conversions" },
          ],
          "small"
        )}
        ${H.row(
          H.note("<b>Benefits:</b> best for IG/FB marketing · very easy · growth tools + segmentation · big community (1M+ users claimed) · AI add-ons.<br><b>Limitations:</b> social focus, not a website/enterprise-support bot · cost grows with <b>active contacts</b> · less customizable AI than Botpress · depends on Meta/TikTok rules.", 5, ""),
          H.note("💰 <b>By active contacts:</b> Free (25) · Essential $14 (250) · Pro $29 (2,500, incl. AI) · Business $69 (7,500) · Advanced $139 (25,000).", 6, "")
        )}`,
        beats: [
          "Let's build ManyChat's signature comment-to-DM automation. Sign up and connect an Instagram professional account, then start an automation, either a quick automation template or the flow builder.",
          "Add a trigger: user comments on your post or reel. Configure it: which post, which keywords to include or exclude, and the public reply under the comment, like, check your DMs!",
          "Build the DM flow: a greeting, a button saying send me the link, a question asking for their email, saving it to a custom field, applying a tag, and delivering the link or coupon.",
          "Optionally add AI for free-text questions. Then test every path, including weird answers and fallbacks, so nobody hits a dead end.",
          "Click set live, make sure the trigger is on, then promote the keyword in your captions and stories, and measure contacts, clicks, and conversions.",
          "Benefits: the best for Instagram and Facebook marketing, very easy, with growth tools and segmentation. Limitations: it's social-focused rather than a website or enterprise support bot, its AI is less customizable than Botpress, it depends on platform rules, and its cost grows with active contacts.",
          "Pricing is by active contacts: free for twenty-five, then fourteen dollars for two hundred fifty, twenty-nine for two thousand five hundred with AI, and up from there.",
        ],
      },
      {
        title: "Side by side",
        html: `${H.table(
          ["", "Botpress", "BotPenguin", "ManyChat"],
          [
            { b: 0, cells: ["Core identity", "AI-agent development platform", "No-code omnichannel bot + live chat", "Social-media chat marketing"] },
            { b: 0, cells: ["Best for", "Custom AI assistants, complex support, developers", "SMEs wanting a bot on many channels fast", "Creators & brands growing on IG/FB/TikTok"] },
            { b: 1, cells: ["Ease of use", "Moderate", "Easiest", "Very easy"] },
            { b: 1, cells: ["AI depth", "<b>Highest</b>: LLM agents, RAG, tools", "Medium: trained on web/FAQ/docs", "Add-on: AI Step, Intention Recognition"] },
            { b: 2, cells: ["Website chatbot", "Yes (Webchat embed)", "Yes (widget)", "Not its focus"] },
            { b: 2, cells: ["Social growth tools", "Basic", "Comment/DM auto-replies, broadcasts", "<b>Strongest</b>: comment-to-DM, story mentions"] },
            { b: 2, cells: ["Custom code / API", "Yes (actions, hooks, SDK)", "Limited", "Limited"] },
            { b: 3, cells: ["Pricing model", "Plan + usage (conversations + AI)", "Flat plans capped by messages", "Plans by active contacts"] },
          ],
          "small"
        )}
        ${H.cards(
          [
            { b: 4, icon: "🧠", title: "Botpress = Brains", body: "Most powerful AI; custom assistants", color: "var(--purple)" },
            { b: 4, icon: "🌐", title: "BotPenguin = Breadth", body: "Most channels; easiest no-code bot", color: "var(--teal)" },
            { b: 4, icon: "📣", title: "ManyChat = Marketing", body: "Best for IG/FB engagement & lead capture", color: "var(--pink)" },
          ],
          3,
          "tiny"
        )}`,
        beats: [
          "Side by side. Botpress is an AI agent development platform, best for custom AI assistants and complex support. BotPenguin is a no-code omnichannel bot, best for small businesses that want a bot on many channels fast. ManyChat is social media chat marketing, best for creators and brands growing on Instagram, Facebook, and TikTok.",
          "On ease of use, BotPenguin is easiest. On AI depth, Botpress is highest.",
          "For a website chatbot, Botpress and BotPenguin both work, but it's not ManyChat's focus. For social growth tools, ManyChat is strongest. For custom code, only Botpress goes deep.",
          "And the pricing models differ: Botpress charges a plan plus usage, BotPenguin uses flat plans capped by messages, and ManyChat charges by active contacts.",
          "So remember the memory hook: Botpress equals brains, BotPenguin equals breadth, and ManyChat equals marketing.",
        ],
      },
      {
        title: "Choosing a platform for a scenario",
        html: `${H.table(
          ["If the scenario needs…", "Choose", "Why"],
          [
            { b: 0, cells: ["Instagram comments → DMs, giveaways, lead magnets", "ManyChat", "Comment-to-DM, keywords, story triggers, growth tools"] },
            { b: 0, cells: ["A bot on website + WhatsApp, Telegram, FB, IG with one team inbox", "BotPenguin", "Omnichannel, unified inbox, live chat, no code"] },
            { b: 0, cells: ["Answers from long manuals; complex tasks; API calls", "Botpress", "Knowledge bases (RAG), Autonomous Node, custom code"] },
            { b: 1, cells: ["Non-technical small business, tight fixed budget", "BotPenguin (or ManyChat if social-only)", "Flat pricing, templates, free tier"] },
            { b: 1, cells: ["Large IG audience (tens of thousands of contacts)", "ManyChat, but check the cost", "Pricing grows with active contacts"] },
            { b: 2, cells: ["Enterprise security, compliance, team roles", "Botpress (Team/Enterprise)", "SOC 2, GDPR, RBAC, SLAs"] },
            { b: 2, cells: ["Phone calls answered by AI", "BotPenguin voice agents / Botpress (Twilio)", "Voice channel support"] },
            { b: 2, cells: ["Data must stay on company servers", "BotPenguin Emperor", "Only on-premise option of the three"] },
          ],
          "small"
        )}
        ${H.note("⚠️ Vendor “us vs them” pages are marketing. Claims like “pay 3× less” are biased. Compare on <b>needs</b>: channels, AI depth, skills, budget model.", 3, "red")}`,
        beats: [
          "Choosing for a scenario. Instagram comments into DMs, giveaways, or lead magnets: ManyChat. A bot on your website plus WhatsApp, Telegram, Facebook, and Instagram with one team inbox: BotPenguin. Answers from long manuals, complex tasks, or API calls: Botpress.",
          "A non-technical small business on a tight fixed budget: BotPenguin, or ManyChat if it's social-only. A huge Instagram audience: ManyChat, but check the cost, since pricing grows with contacts.",
          "Enterprise security and compliance: Botpress. Phone calls answered by AI: BotPenguin's voice agents or Botpress with Twilio. And data that must stay on company servers: BotPenguin's Emperor plan.",
          "One warning: each company publishes us-versus-them comparison pages. They're marketing, so claims like pay three times less are biased. In an essay, compare on needs: channels, AI depth, skills, and the budget model.",
        ],
      },
      {
        title: "Implementation best practices (any platform)",
        html: H.list(
          [
            [0, "<b>Define the goal first</b> (lead capture, support, bookings, sales); pick the platform from the goal"],
            [1, "<b>Map the conversation</b>: greeting → menu → key paths → fallback (“I didn't get that”) → <b>human handoff</b>"],
            [2, "<b>Collect only the data you need</b> and say why (privacy); store it in the CRM or tags/fields"],
            [3, "<b>Ground the AI</b> in an accurate, updated knowledge base; add rules for what it must <i>not</i> answer"],
            [4, "<b>Test every trigger and branch</b>, including wrong inputs, from a separate test account"],
            [5, "<b>Follow channel rules</b> (Meta policies; Professional IG account)"],
            [6, "<b>Measure and iterate:</b> logs, drop-off points, conversion rate, unanswered questions"],
          ],
          "num compact"
        ),
        beats: [
          "Seven best practices that apply to any platform. One: define the goal first, whether that's lead capture, support, bookings, or sales, and pick the platform from the goal.",
          "Two: map the conversation before building. Greeting, main menu, key paths, a fallback for when the bot doesn't understand, and a handoff to a human.",
          "Three: collect only the data you need, and explain why. That's privacy.",
          "Four: ground the AI in an accurate, up-to-date knowledge base, and add rules for what it must not answer.",
          "Five: test every trigger and branch, including wrong inputs, from a separate test account before going live.",
          "Six: follow the channel rules, like Meta's policies.",
          "And seven: measure and iterate, using conversation logs, drop-off points, conversion rates, and unanswered questions.",
        ],
      },
      {
        title: "Practice scenarios",
        html: H.cards(
          [
            { b: 0, icon: "☕", title: "1. Café's social pages", color: "var(--brown)", body: "Repeated FB/IG questions; non-technical owner; small budget → <b>BotPenguin</b> (or ManyChat for IG promos). Create bot → Facebook → connect Page → repeat for IG Professional → menu (Hours, Menu, Location, Reserve) → train AI on FAQs → collect name/phone → live chat → test. <i>Risk: outdated info; always offer a human.</i>" },
            { b: 1, icon: "💪", title: "2. Influencer's free guide", color: "var(--pink)", body: "Comment “PLAN” on a Reel → get a PDF + join the email list → <b>ManyChat</b>. Trigger on the keyword PLAN; public reply “Check your DMs!”; DM → button → ask email → custom field → tag “workout-lead” → send link → follow-ups. <i>Cost grows with contacts.</i>" },
            { b: 2, icon: "🎓", title: "3. University help desk", color: "var(--purple)", body: "Answer from a 300-page handbook + check enrollment via API → <b>Botpress</b>. Upload handbook to KB → Autonomous Node + Search Knowledge → custom action to the API → emulator → Publish → Webchat embed. <i>Safeguards: test vs handbook, HITL, monitor, budget AI costs.</i>" },
            { b: 3, icon: "👕", title: "4. “Which is better?”", color: "var(--blue)", body: "It <b>depends on the need</b>: social-first → ManyChat; many channels + live chat → BotPenguin; advanced AI/integrations → Botpress. Warn about biased vendor pages; pilot the free plans first." },
            { b: 4, icon: "🐞", title: "5. The bot gives wrong answers", color: "var(--red)", body: "Outdated prices, can't handle complaints → <b>ungrounded/outdated KB; no escalation</b>. Update the KB; forbid quoting prices not in it; add a human handoff for complaints; review logs; re-test and <b>re-publish</b> (Botpress)." },
          ],
          3,
          "tiny"
        ),
        beats: [
          "Let's run the guide's five practice scenarios. One: a small café gets the same questions over and over on Facebook and Instagram, and the owner isn't technical. Recommend BotPenguin, or ManyChat if the goal is Instagram promos. Connect the page, build a menu with hours, menu, location, and reservations, train the AI on FAQs, collect name and phone for reservations, and add live chat. The risk is outdated info, so always offer a human option.",
          "Two: a fitness creator wants followers who comment PLAN on a reel to get a free workout PDF and join an email list. That's the classic ManyChat comment-to-DM. Trigger on the keyword, reply publicly with check your DMs, then ask for their email, tag them, and send the link.",
          "Three: a university wants a website assistant that answers from a three-hundred-page student handbook and checks enrollment status through an API. That's Botpress: upload the handbook to the knowledge base, use an autonomous node, add a custom API action, test in the emulator, publish, and embed it. Add a human-in-the-loop path and budget for AI costs.",
          "Four: a clothing shop asks which is better. The answer: it depends on the need. Compare channels, AI depth, ease, and pricing model, warn about biased vendor pages, and suggest piloting the free plans first.",
          "Five: after launch, the bot gives outdated prices and can't handle complaints. Diagnose an ungrounded or outdated knowledge base with no escalation path. Fix it by updating the knowledge base, stopping the AI from quoting prices that aren't in it, adding a human handoff for complaints, and reviewing logs. And in Botpress, remember to re-publish.",
        ],
      },
      {
        title: "Checkpoint",
        quiz: {
          q: "A university wants a website assistant that answers from a 300-page handbook and checks enrollment via an API. Which platform?",
          options: ["ManyChat", "BotPenguin", "Botpress", "Google Sites"],
          answer: 2,
          explain: "Botpress = Brains: knowledge bases (RAG) over long documents, the Autonomous Node, and custom API actions, deployed with the Webchat embed code.",
        },
        beats: ["Checkpoint. A university wants a website assistant that answers from a three-hundred-page handbook and checks enrollment through an API. Which platform?"],
      },
      {
        title: "Checkpoint",
        quiz: {
          q: "Why are comment-to-DM and keyword triggers so popular on Instagram?",
          options: [
            "They're the only features that are free",
            "The user starts the conversation, which fits Meta's 24-hour messaging window",
            "They don't need an Instagram Professional account",
            "They avoid using Meta's official API",
          ],
          answer: 1,
          explain: "Meta limits messaging people who haven't interacted recently. When the user comments or sends a keyword, they've started the conversation, so the bot can reply legitimately.",
        },
        beats: ["Next. Why are comment-to-DM and keyword triggers so popular on Instagram?"],
      },
      {
        title: "Checkpoint",
        quiz: {
          q: "Which pricing model belongs to which platform?",
          options: [
            "Botpress: by contacts · BotPenguin: usage · ManyChat: flat",
            "Botpress: plan + usage/AI spend · BotPenguin: flat plans capped by messages · ManyChat: by active contacts",
            "All three: per user per month",
            "Botpress: free forever · BotPenguin: per bot · ManyChat: per message",
          ],
          answer: 1,
          explain: "Botpress charges plan + conversations + AI spend; BotPenguin has flat plans capped by messages; ManyChat scales with active contacts, so it gets costly as your audience grows.",
        },
        beats: ["Last chatbot checkpoint. Which pricing model belongs to which platform?"],
      },
    ],
  });
})();
