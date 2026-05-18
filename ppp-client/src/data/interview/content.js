// Interview round learning content
// Same shape as aptitude/content.js — title, why, concepts[], formulas[], freqTypes[]
// freqTypes[].example.answers[] — 3-5 sample answers covering different personas/situations

export const INTERVIEW_CONTENT = {

  // ════════════════════════════════════════════════════════
  // GROUP DISCUSSION
  // ════════════════════════════════════════════════════════

  gd_current_affairs: {
    title: 'Current Affairs & News Topics',
    why: 'GDs on current affairs test whether you can form and defend an opinion on real-world events under social pressure. Companies like TCS, Infosys, Wipro, and Cognizant use GDs to filter communication skills, confidence, and awareness before the technical round.',

    concepts: [
      {
        name: 'The GD Evaluation Grid',
        body: `Evaluators score 4 dimensions — not just "who spoke most":

1. Content Quality    — Are your points accurate, relevant, structured?
2. Communication      — Clarity, language, volume, pace
3. Leadership         — Do you guide the group, mediate conflict, summarize?
4. Team Behavior      — Do you listen, build on others, not interrupt?

Most candidates over-index on content and forget that HOW you interact
with the group often scores higher than WHAT you say.`,
        ascii: `┌────────────────┬────────────────────────────────┐
│ Dimension      │ What evaluators watch          │
├────────────────┼────────────────────────────────┤
│ Content        │ Facts, structure, relevance     │
│ Communication  │ Clarity, pace, confidence       │
│ Leadership     │ Mediation, initiative, summary  │
│ Team behavior  │ Listening, building, yielding   │
└────────────────┴────────────────────────────────┘`,
      },
      {
        name: 'Initiating a GD — Do it Right',
        body: `Opening the GD earns you early evaluator attention — but only if done well.

Strong openings:
  - Fact/statistic: "According to NASSCOM, India's IT sector employs 5 million people..."
  - Definition frame: "Before we debate X, let's define what we mean by it..."
  - Context setting: "This topic has two sides — economic and ethical. Let me start with..."

Weak openings (avoid):
  - "I think this is a very interesting topic..."
  - "As everyone knows..."
  - Jumping in with an extreme opinion before framing`,
      },
      {
        name: 'How to Re-enter a Conversation',
        body: `If you missed chances to speak, use bridge phrases:

  "Building on what [name] said, I want to add a dimension we haven't covered..."
  "I agree with [name]'s point on X, but I see the Y angle differently..."
  "We've talked about [X] — can we also look at the impact on [Y]?"

Never interrupt. Never say "I haven't spoken yet so let me speak."
Never repeat a point already made — add or extend.`,
      },
      {
        name: 'Summarizing the GD',
        body: `A good summary wins points even if your earlier contributions were average.

Rules:
  1. Don't add new points in the summary
  2. Capture both/all sides neutrally
  3. End with a balanced conclusion or open question
  4. Keep it under 45 seconds

Structure:
  "Today we discussed [topic]. The key points raised were [A, B, C].
   The group broadly agreed on [X] but diverged on [Y].
   A balanced takeaway is [Z]."`,
      },
    ],

    formulas: [
      { label: 'Ideal speaking turns',    formula: '3–4 substantive contributions' },
      { label: 'Opening window',          formula: 'Speak within first 60 seconds or let others start' },
      { label: 'Summary length',          formula: '30–45 seconds' },
      { label: 'Prep before GD starts',   formula: '30 seconds silent → 2–3 points jotted' },
    ],

    freqTypes: [
      {
        type: 'Opening statement for a current affairs GD',
        approach: 'Start with a fact, frame the debate, and invite others. Don\'t hog the floor.',
        topic: '"Is work-from-home the future of IT?"',
        answers: [
          {
            label: 'Stat-Led Open',
            persona: 'Data-oriented opener',
            text: '"According to a 2023 McKinsey report, 58% of knowledge workers globally can work remotely at least part-time. This question isn\'t about IF remote work works — it\'s about whether Indian IT is structurally ready for it. I see three angles: productivity, collaboration, and talent access. Let me start with productivity."',
            note: 'Strong — immediately grounds the GD in data and frames the agenda.',
          },
          {
            label: 'Contrarian Open',
            persona: 'Playing devil\'s advocate',
            text: '"Before we celebrate WFH, let\'s ask: who does it NOT work for? Entry-level engineers who joined during COVID have reported lower mentorship, slower skill growth, and weaker networks. If we\'re deciding the future, we should also weigh the cost to those starting out — not just the productivity gains for senior engineers."',
            note: 'Risky but memorable — shows you can challenge the obvious narrative.',
          },
          {
            label: 'Definition Open',
            persona: 'Structured thinker',
            text: '"The phrase \'future of IT\' can mean very different things — process future, talent strategy, or real estate planning. I\'d suggest we frame this specifically: are we talking about output quality, employee retention, or cost efficiency? Different angles give different answers. Let me offer one framework..."',
            note: 'Works well when the topic is vague — evaluators notice this kind of clarity.',
          },
        ],
      },
    ],
  },

  gd_abstract: {
    title: 'Abstract & Opinion Topics',
    why: 'Abstract GD topics have no "right answer" — they test your ability to generate insight from ambiguity. Companies use these to find candidates who can think laterally, handle uncertainty, and form structured opinions under pressure.',

    concepts: [
      {
        name: 'Decoding an Abstract Topic',
        body: `Steps to decode any abstract GD topic:

1. Literal meaning    — What do the words literally say?
2. Metaphorical layer — What concept could it represent?
3. Current relevance  — Does it connect to society, tech, or business?
4. Pick your angle    — State the angle you'll argue, briefly

Example: "Blue sky thinking"
  Literal → thinking about the sky (useless in GD)
  Metaphor → thinking without constraints, innovation
  Current → relevant to how companies should approach AI or disruption
  Angle → "Blue-sky thinking is undervalued in execution-obsessed cultures"`,
      },
      {
        name: 'Avoiding Two Common Traps',
        body: `Trap 1 — Going too literal
  Topic: "Change is the only constant"
  Bad: Talk about climate change, changing weather
  Good: Argue this as a principle of business resilience or career adaptability

Trap 2 — Being too philosophical with no grounding
  Bad: "Change means everything changes all the time in all ways, which is constant change"
  Good: "This applies directly to how software teams handle requirement shifts —
         agile methodology institutionalizes this principle"`,
      },
    ],

    formulas: [
      { label: 'Abstract decode time',   formula: '30 seconds before speaking' },
      { label: 'Angle to pick',          formula: '1 clear metaphorical interpretation + 1 real-world example' },
    ],

    freqTypes: [
      {
        type: 'Interpreting and opening on an abstract topic',
        topic: '"Every coin has two sides"',
        approach: 'Interpret metaphorically. Pick a specific context. Don\'t be vague.',
        answers: [
          {
            label: 'Business Lens',
            persona: 'Strategy thinker',
            text: '"This topic is about the necessity of examining trade-offs before any decision. In the context of AI adoption in business — the productivity gains are the shiny side everyone sees. The other side: workforce displacement, data privacy risks, and over-reliance on black-box systems. The best decisions happen when both sides are actively considered."',
            note: 'Strong — grounds an abstract phrase in a current, specific debate.',
          },
          {
            label: 'Personal Growth Lens',
            persona: 'Reflective opener',
            text: '"I\'d interpret this as a principle of perspective. A student who fails an exam sees only failure — but that same failure often becomes the driver of their strongest comeback. I\'ve seen this in my own journey. The question for this GD is: are we, as professionals-in-training, trained to see the second side instinctively?"',
            note: 'Personal story makes it memorable. Works when you want to stand out humanly.',
          },
          {
            label: 'Policy Lens',
            persona: 'Public affairs thinker',
            text: '"Think of any government policy — say, GST. Implementation increased compliance and tax base — that\'s one side. The compliance burden on small businesses — that\'s the other. Neither side negates the other. My view is that this topic asks us to practice intellectual empathy: genuinely understanding the downside before advocating for any side."',
            note: 'Using a policy example shows awareness of the real world beyond campus.',
          },
        ],
      },
    ],
  },

  gd_case_based: {
    title: 'Case-Based GD',
    why: 'Case GDs are used by product companies, consulting firms, and top IT companies for lateral hires. They test structured problem-solving and whether you can apply concepts to business scenarios — not just discuss opinions.',

    concepts: [
      {
        name: 'Framework: How to Crack a Case GD',
        body: `Step 1: Frame the problem
  "The core question here is whether [X] is viable given [constraint Y]."

Step 2: List key factors to analyze
  "To answer this, we need to look at: market demand, cost structure, competition, and execution risk."

Step 3: Go through factors with inputs from the group
  Don't monologue — invite: "Priya, what\'s your view on the demand side?"

Step 4: Synthesize and recommend
  "Based on what we've discussed, the strongest path seems to be [X] because [Y]."

Note: You don't need to be right. Evaluators want structured reasoning, not correct answers.`,
        ascii: `┌─────────────────────────────────────┐
│  FRAME → FACTORS → ANALYZE → REC   │
│                                     │
│  Frame:   "The core question is..." │
│  Factors: "We need to look at..."   │
│  Analyze: Let group contribute      │
│  Rec:     "The strongest path..."   │
└─────────────────────────────────────┘`,
      },
    ],

    formulas: [
      { label: 'Case GD framework', formula: 'Frame → Factors → Analyze → Recommend' },
      { label: 'Top frameworks',    formula: 'SWOT, PESTEL, Porter\'s 5 Forces, Cost-Benefit' },
    ],

    freqTypes: [
      {
        type: 'Opening or steering a case GD',
        topic: '"Should a mid-size Indian IT company invest in building its own AI product or remain a services company?"',
        approach: 'Frame the decision, list key factors, assign group members to angles.',
        answers: [
          {
            label: 'Framer',
            persona: 'Structured opener',
            text: '"This is fundamentally a strategic risk question. Services give predictable revenue; products give leverage but require long-term investment. To analyze this, I\'d suggest we look at three factors: their current client concentration, their R&D capacity, and market timing for AI products. Can we take one each?"',
            note: 'Perfect GD opening — frames, factors, delegates. Earns leadership score.',
          },
          {
            label: 'Devil\'s Advocate',
            persona: 'Challenger',
            text: '"The obvious answer is \'do both\' — but that\'s usually how companies spread themselves thin and fail at both. I\'d argue the more important question is: what is their moat? If their moat is client relationships and delivery, products may cannibalize that trust. Let\'s stress-test the product path before recommending it."',
            note: 'Challenges the consensus — shows independent thinking.',
          },
          {
            label: 'Synthesizer',
            persona: 'Summarizer mid-GD',
            text: '"We\'ve discussed market timing and R&D cost — two points where most agreed the risk is high. But Arjun raised a good counterpoint about talent retention: top engineers want to build products, not just deliver services. That\'s a real risk on the other side. Can we weigh both before recommending?"',
            note: 'Great mid-GD move — synthesizes without concluding, re-energizes the discussion.',
          },
        ],
      },
    ],
  },

  gd_tech_trends: {
    title: 'Tech & Industry Trends',
    why: 'Tech GDs are increasingly common in product and IT company GD rounds. They test whether you have informed opinions on the industry you\'re joining — not just your degree.',

    concepts: [
      {
        name: 'How to Speak About Tech You\'re Not Expert In',
        body: `You don't need to be an AI researcher to speak about AI in a GD.
Use the 3-layer framework:

  Layer 1 — The trend: "Generative AI is now part of mainstream software workflows"
  Layer 2 — The evidence: "GitHub Copilot has 1M+ users; ChatGPT crossed 100M users fastest ever"
  Layer 3 — The implication: "This changes what junior developers are hired to do"

Always end with an implication — evaluators want thinking, not trivia.`,
      },
      {
        name: 'High-Frequency Tech GD Topics (Prep these)',
        body: `1. Will AI replace software developers?
2. Is data the new oil — myth or reality?
3. Should social media companies be regulated?
4. Is remote work sustainable for the Indian IT industry?
5. Pros and cons of rapid startup culture in India
6. Should coding be taught in schools from Grade 1?
7. Blockchain — hype or future infrastructure?
8. Is India ready to be a global AI superpower?`,
      },
    ],

    formulas: [
      { label: 'Tech claim structure',   formula: 'Trend → Evidence → Implication' },
      { label: 'Safe default stance',    formula: 'Balanced — acknowledge both disruption and adaptation' },
    ],

    freqTypes: [
      {
        type: 'Arguing a position in a tech trends GD',
        topic: '"Will AI replace software developers?"',
        approach: 'Take a nuanced stance. Avoid extremes. Use real examples.',
        answers: [
          {
            label: 'Augmentation Argument',
            persona: 'Optimistic realist',
            text: '"AI won\'t replace developers — it\'s replacing the 30% of a developer\'s time spent on boilerplate, documentation, and repetitive bug-fixing. GitHub Copilot doesn\'t write systems; it autocompletes them. What changes is the bar: developers who use AI will replace developers who don\'t. The role evolves — it doesn\'t disappear."',
            note: 'Most defensible position. Easy to extend without getting cornered.',
          },
          {
            label: 'Skeptic Argument',
            persona: 'Grounded challenger',
            text: '"The argument that AI replaces only the \'easy\' parts assumes the hard parts are safe. But AI is already generating production-quality code for well-defined problems. Give it 10 years and a large enough context window, and the definition of \'hard\' shifts. We should be honest: the number of junior developer jobs will shrink — just as ATMs reduced teller jobs without eliminating banking."',
            note: 'Brave stance — use only if you can defend the comparison under pushback.',
          },
          {
            label: 'Systemic View',
            persona: 'Systems thinker',
            text: '"The real question isn\'t about replacement — it\'s about the rate of new problem creation vs the rate of automation. Every time computing automated something, demand for software grew faster than jobs were eliminated. If AI lowers the cost of building software, more software gets built — and someone still needs to architect, review, and own it."',
            note: 'Historical framing earns respect — shows you think in systems, not headlines.',
          },
        ],
      },
    ],
  },

  // ════════════════════════════════════════════════════════
  // TECHNICAL ROUND
  // ════════════════════════════════════════════════════════

  intro_questions: {
    title: 'Self Introduction & Background',
    why: 'The first 2 minutes set the tone for the entire interview. A structured, confident intro shows communication skills and self-awareness — interviewers decide 60% of their impression here.',

    concepts: [
      {
        name: 'The 4-Part Formula',
        body: `WHO  — Name, college, branch, year
WHAT — Top 2–3 skills or tech stack relevant to the role
DID  — 1 standout project or achievement (specific outcome, not vague)
WANT — Why you\'re here / what excites you about this role

Keep it under 90 seconds. Practice until it sounds natural, not rehearsed.
The worst intros sound like they were read off a paper — even if the content is good.`,
        ascii: `┌─────────────────────────────────────────┐
│  WHO   → Name + College + Branch        │
│  WHAT  → Skills / Tech Stack (2–3)      │
│  DID   → 1 Project / Achievement        │
│  WANT  → Goal / Why this company        │
└─────────────────────────────────────────┘
         Total: 60–90 seconds`,
      },
      {
        name: 'Common Mistakes',
        body: `✗ Starting with "My name is... I was born in..." — family/origin is irrelevant
✗ Reading out your resume line by line — they have it already
✗ "I am a hardworking, dedicated person" — everyone says this, proves nothing
✗ Going beyond 2 minutes — interviewers lose interest after 90 seconds
✗ No closing sentence — ending with silence is awkward; end with direction`,
      },
    ],

    formulas: [
      { label: 'Ideal intro length',   formula: '60–90 seconds' },
      { label: 'Structure',            formula: 'WHO → WHAT → DID → WANT' },
      { label: 'Projects to mention',  formula: '1 (most recent or impactful)' },
      { label: 'Skills to mention',    formula: '2–3 (relevant to the role)' },
    ],

    freqTypes: [
      {
        type: '"Tell me about yourself"',
        approach: 'Use the 4-part formula. End with why you want THIS role specifically.',
        answers: [
          {
            label: 'Full-Stack Developer Profile',
            persona: 'MERN stack fresher with a real project',
            text: '"Good morning. I\'m Arjun, a final-year CSE student at BITS Pilani. I work primarily with React on the front end and Node.js and MongoDB on the back end. My most recent project is a placement prep platform — I built the entire stack solo: JWT auth, test engine, real-time dashboard, and deployed it on Render. About 200 of my batchmates use it today. I\'m excited to take that kind of end-to-end ownership into a professional engineering environment."',
            note: 'Strongest version — specific numbers (200 users), specific tech, deployed product.',
          },
          {
            label: 'Data / ML Profile',
            persona: 'CS student pivoting toward data roles',
            text: '"Hi, I\'m Kavya, final-year IT at NIT Trichy. I\'ve been focused on machine learning for the past year — specifically NLP and classification problems. My final year project is a fake news classifier using BERT fine-tuning, which reached 91% accuracy on a real Indian news dataset. I\'ve also done an internship at a healthtech startup where I cleaned and analyzed patient survey data. I\'m looking to join a team where I can work on models that ship to production — not just experiments."',
            note: 'Good — specific metric (91%), internship, and a clear professional goal.',
          },
          {
            label: 'Moderate Profile (Honest, No Big Project)',
            persona: 'Average CGPA, no internship, but self-taught',
            text: '"I\'m Rohit, final-year ECE at VIT. My branch was ECE but I spent most of the last two years learning web development on my own — HTML, CSS, JavaScript, and recently React. I\'ve built a few projects: a to-do app with local storage, a weather dashboard using OpenWeather API, and a movie search app with TMDB. Nothing deployed at scale, but I understand the fundamentals well enough to debug, iterate, and learn fast. I\'m looking for a role where I can grow from there."',
            note: 'Honest, confident version for average profiles — avoids overselling, shows initiative.',
          },
          {
            label: 'Strong CGPA / Academic Profile',
            persona: 'High academic performer, limited project depth',
            text: '"I\'m Meera, final-year CSE at IIT Bombay with a 9.2 CGPA. My academic focus has been on algorithms and distributed systems — I\'ve done courses on both from MIT OpenCourseWare in parallel. My project work is lighter than I\'d like, but I\'m strong in CS fundamentals: I can trace through algorithms, reason about complexity, and understand what\'s happening at the system level. I\'m here because I want to move from theory to building real systems."',
            note: 'Self-aware — acknowledges the gap and reframes it. Works with honest interviewers.',
          },
        ],
      },
    ],
  },

  oop_concepts: {
    title: 'OOP & Programming Paradigms',
    why: 'OOP is asked in 90%+ of tech interviews for service companies (TCS, Infosys, Wipro) and most product companies. Questions test both theoretical understanding and practical application — especially real-world analogies and code-level consequences.',

    concepts: [
      {
        name: 'The 4 Pillars — What Each Actually Means',
        body: `Encapsulation  — Bundle data + methods; hide internal state.
               "You use ATM without knowing its circuit board."

Inheritance    — Subclass reuses parent's properties + methods.
               "A Car IS-A Vehicle. Inherits move(), adds honk()."

Polymorphism   — Same interface, different behavior.
               "animal.sound() → Dog barks, Cat meows — same call, different result."

Abstraction    — Expose what matters, hide how it works.
               "You drive using steering + pedals. You don't need to know the engine internals."`,
        ascii: `┌────────────────┬──────────────────────────────────┐
│ Encapsulation  │ Data + Methods bundled, hidden    │
│ Inheritance    │ Parent → Child (IS-A relation)    │
│ Polymorphism   │ Same call → different behavior    │
│ Abstraction    │ Show interface, hide internals    │
└────────────────┴──────────────────────────────────┘`,
      },
      {
        name: 'Overloading vs Overriding (The Trap Question)',
        body: `Overloading  — Same method name, different parameters. Same class. Compile-time.
               add(int a, int b)  vs  add(double a, double b)

Overriding   — Subclass redefines parent method. Same signature. Runtime.
               Animal.sound() → Dog overrides → Dog.sound() returns "Bark"

Key distinction: Overloading = compile-time polymorphism.
                 Overriding  = runtime polymorphism.`,
      },
      {
        name: 'Why Java Doesn\'t Allow Multiple Class Inheritance',
        body: `Diamond Problem:
  Class A has method display()
  Class B extends A, overrides display()
  Class C extends A, overrides display()
  Class D extends B and C — which display() does D call?

Java\'s fix: Allow multiple interface implementation (not class extension).
Interfaces define contracts but no state — so no ambiguity.
Since Java 8, default methods in interfaces re-raise this — handled by forcing the class to override.`,
      },
    ],

    formulas: [
      { label: '4 pillars',           formula: 'Encapsulation, Inheritance, Polymorphism, Abstraction' },
      { label: 'Overloading',         formula: 'Same class + same name + diff params → compile-time' },
      { label: 'Overriding',          formula: 'Parent-child + same signature → runtime' },
      { label: 'Abstract class vs Interface', formula: 'Abstract: state + partial impl | Interface: contract only' },
    ],

    freqTypes: [
      {
        type: '"Explain OOP with a real-world example"',
        approach: 'Don\'t just define — give an analogy and connect it to code.',
        answers: [
          {
            label: 'Vehicle Analogy',
            persona: 'Classic, clear, safe',
            text: '"Take a Vehicle class. It has attributes like speed and fuel, and methods like start() and stop(). Encapsulation hides the engine details — you just call start(). Car and Bike inherit from Vehicle — they get start() and stop() for free but can override how start() works. Polymorphism means I can write a fleet management system that calls vehicle.start() without caring if it\'s a Car or Bike at runtime."',
            note: 'Standard answer. Covers all 4 pillars. Reliable in any company.',
          },
          {
            label: 'Payment Gateway Analogy',
            persona: 'Tech-forward, product-oriented',
            text: '"Think of a Payment interface with a processPayment() method. UPI, NetBanking, and Card all implement this interface — same method signature, completely different implementations. The checkout system calls processPayment() without knowing which provider it\'s using at runtime. That\'s polymorphism via abstraction. Encapsulation ensures that UPI\'s internal token logic stays hidden from the checkout system."',
            note: 'Strong for product companies — grounds OOP in a real engineering context.',
          },
          {
            label: 'Animal Hierarchy',
            persona: 'Academic, textbook example — for fresher/campus',
            text: '"The classic example: Animal is the parent class with a speak() method. Dog and Cat override speak() — Dog returns \'Bark\', Cat returns \'Meow\'. Encapsulation means each animal\'s internal state (hunger, health) is private. Abstraction means I interact with all animals through the same speak() method. This is why zoos and game inventories work — you manage heterogeneous collections through a unified interface."',
            note: 'Works for service company campus interviews. Simple and complete.',
          },
        ],
      },
    ],
  },

  dsa_questions: {
    title: 'DSA & Problem Solving',
    why: 'DSA questions are the backbone of tech interviews at product companies (Amazon, Google, Flipkart) and increasingly at service companies too. You\'re tested on time/space complexity reasoning, data structure selection, and trade-off thinking — not just memorized code.',

    concepts: [
      {
        name: 'Big-O — What You Actually Need to Know',
        body: `Complexity order (best to worst):
  O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2^n) < O(n!)

Most common patterns:
  O(1)      → HashMap lookup, array index
  O(log n)  → Binary search, balanced BST
  O(n)      → Single loop
  O(n log n)→ Merge sort, Quick sort average
  O(n²)     → Nested loops, Bubble sort

Interview tip: When you optimize from O(n²) to O(n log n) or O(n),
always state WHY — what structure or technique enabled it.`,
      },
      {
        name: 'The 5 Most Common DSA Patterns',
        body: `1. Two Pointers    → Sorted array problems, palindrome, pair sum
2. Sliding Window  → Max subarray, longest substring
3. Fast/Slow Ptr   → Linked list cycle detection
4. BFS/DFS         → Tree traversal, shortest path, connected components
5. Dynamic Prog    → Overlapping subproblems — Fibonacci, knapsack, LCS

For each pattern, know: one example problem, its complexity, and when to apply it.`,
      },
      {
        name: 'How to Think Through a DSA Problem Aloud',
        body: `Step 1: Repeat + clarify  "So we have an array, we need the pair that sums to K — can values repeat?"
Step 2: Brute force first "Naive approach: check every pair — O(n²)"
Step 3: Optimize         "Use a HashSet — track complement of each element — O(n)"
Step 4: Edge cases       "What if the array is empty? What if K is negative?"
Step 5: Complexity       "Time O(n), space O(n) for the set"

Never jump to code before talking through the approach.
Interviewers hire the thinker, not the memorizer.`,
      },
    ],

    formulas: [
      { label: 'Array search (sorted)',   formula: 'Binary search → O(log n)' },
      { label: 'Quick sort average',      formula: 'O(n log n)' },
      { label: 'Quick sort worst',        formula: 'O(n²) — sorted input, bad pivot' },
      { label: 'Merge sort',              formula: 'O(n log n) always, O(n) space' },
      { label: 'HashMap ops',             formula: 'O(1) average, O(n) worst (collision)' },
      { label: 'Balanced BST ops',        formula: 'O(log n) search/insert/delete' },
    ],

    freqTypes: [
      {
        type: '"Explain how you\'d solve: Find two numbers in an array that sum to a target"',
        approach: 'Walk through brute force → optimized → complexity. Think aloud.',
        answers: [
          {
            label: 'HashSet Approach',
            persona: 'Optimal, standard answer',
            text: '"Brute force is O(n²) — check every pair. But we can do O(n): iterate through the array. For each element X, check if (target - X) already exists in a HashSet. If yes, we found our pair. If no, add X to the set. One pass, O(n) time, O(n) space. Edge case: what if the same element can\'t be used twice? Then I\'d check that the index is different."',
            note: 'Textbook optimal answer for this problem. Know this cold.',
          },
          {
            label: 'Sorted Array Two-Pointer',
            persona: 'Asking a follow-up extension',
            text: '"If the array is already sorted, we can do O(n) time and O(1) space using two pointers: one at start, one at end. If their sum equals target, done. If sum is too small, move left pointer right. If too large, move right pointer left. This avoids extra space versus the HashSet approach — useful if memory is constrained."',
            note: 'Good extension — shows you know multiple approaches and their trade-offs.',
          },
          {
            label: 'Thinking-Aloud Version',
            persona: 'Interview under pressure — transparent reasoning',
            text: '"Let me think through this. The obvious approach is two nested loops — check every pair. That\'s O(n²), which is fine for small n but bad at scale. What if I reduce the search cost? If I store what I\'ve seen, I can answer \'have I seen target - current element?\' in O(1) using a HashSet. So the algorithm becomes: one loop, one lookup per element — O(n) total. Let me trace through an example to verify before writing code..."',
            note: 'Most authentic version — evaluators see your thinking process, not a rehearsed answer.',
          },
        ],
      },
    ],
  },

  dbms_sql: {
    title: 'DBMS & SQL Queries',
    why: 'DBMS is among the top 3 technical topics asked in campus interviews. SQL query writing is tested in almost every service company and many product companies. Normalization and ACID are frequently asked in system design discussions.',

    concepts: [
      {
        name: 'ACID — What Each Property Really Means',
        body: `Atomicity    — All or nothing. If one step fails, the whole transaction rolls back.
               "Transfer ₹1000: debit A succeeds, credit B fails → debit rolls back. Account A unchanged."

Consistency  — DB moves from one valid state to another. Constraints are always met.
               "Foreign key constraints, NOT NULL rules — always enforced."

Isolation    — Concurrent transactions don't see each other\'s intermediate state.
               "Two people booking the last seat — only one succeeds."

Durability   — Once committed, data survives system crashes.
               "Power cut after COMMIT → data still there after restart."`,
      },
      {
        name: 'Joins — Which to Use When',
        body: `INNER JOIN  → Only matching rows from both tables
LEFT JOIN   → All rows from left; NULLs for unmatched right
RIGHT JOIN  → All rows from right; NULLs for unmatched left
FULL JOIN   → All rows from both; NULLs for unmatched sides
CROSS JOIN  → Every row of A with every row of B (Cartesian product)
SELF JOIN   → Table joined with itself (employee → manager relationship)

Memory trick: "INNER is the intersection. LEFT keeps all of left."`,
        ascii: `LEFT  ──┐
        ├── INNER (overlap)
RIGHT ──┘`,
      },
      {
        name: 'Normalization — When to Stop',
        body: `1NF → No repeating groups. Each cell holds one value.
2NF → 1NF + No partial dependencies (non-key attribute depends on WHOLE key)
3NF → 2NF + No transitive dependencies (non-key attribute depends only on key)
BCNF→ Stricter 3NF — every determinant is a candidate key

In practice, most real databases target 3NF.
Going beyond (4NF, 5NF) is academic — know it exists, don\'t over-explain it.`,
      },
    ],

    formulas: [
      { label: 'ACID',                  formula: 'Atomicity + Consistency + Isolation + Durability' },
      { label: 'WHERE vs HAVING',       formula: 'WHERE = before GROUP BY | HAVING = after GROUP BY' },
      { label: 'Clustered index',       formula: '1 per table — physically sorts rows' },
      { label: 'Non-clustered index',   formula: 'Multiple per table — separate structure with pointers' },
    ],

    freqTypes: [
      {
        type: '"Write a SQL query to find the second highest salary"',
        approach: 'Know 3 approaches — LIMIT/OFFSET, subquery, DENSE_RANK.',
        answers: [
          {
            label: 'LIMIT/OFFSET (MySQL)',
            persona: 'Fastest, works for simple cases',
            text: '"SELECT DISTINCT salary FROM employees ORDER BY salary DESC LIMIT 1 OFFSET 1. This sorts descending, skips the highest (offset 1), and takes the next. DISTINCT handles duplicate salaries. Limitation: doesn\'t work for Nth salary without changing the offset manually."',
            note: 'Most common answer. Know the DISTINCT requirement.',
          },
          {
            label: 'Subquery Approach',
            persona: 'Standard, works across SQL dialects',
            text: '"SELECT MAX(salary) FROM employees WHERE salary < (SELECT MAX(salary) FROM employees). Inner query finds the max; outer query finds the max below it. This is the most portable approach — works in Oracle, MySQL, SQL Server, PostgreSQL."',
            note: 'Best answer for cross-database interviews. Easy to explain the logic.',
          },
          {
            label: 'DENSE_RANK (Most Robust)',
            persona: 'Production-quality answer',
            text: '"SELECT salary FROM (SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk FROM employees) ranked WHERE rnk = 2. DENSE_RANK handles ties properly — if two people share the highest salary, they both get rank 1, and the true second-highest gets rank 2. LIMIT/OFFSET would miss this. For production use, window functions are the right tool."',
            note: 'Best answer for product companies — shows awareness of window functions and edge cases.',
          },
        ],
      },
    ],
  },

  os_concepts: {
    title: 'Operating Systems',
    why: 'OS questions come up in both service company aptitude and technical rounds, and in system design discussions at product companies. Deadlock, scheduling, memory management, and synchronization are the four high-frequency areas.',

    concepts: [
      {
        name: 'Deadlock — All 4 Conditions (Coffman)',
        body: `All 4 must hold simultaneously for deadlock to occur:

1. Mutual Exclusion  — Resource can only be held by one process at a time
2. Hold and Wait     — Process holds one resource, waits for another
3. No Preemption     — Resources can't be forcibly taken away
4. Circular Wait     — A cycle of processes, each waiting for the next

Prevention strategy: Break any ONE condition.
  Most practical: break Circular Wait using ordered resource acquisition.`,
        ascii: `P1 → holds R1, wants R2
P2 → holds R2, wants R1
     ↳ Circular Wait = Deadlock`,
      },
      {
        name: 'Scheduling Algorithms — Quick Comparison',
        body: `FCFS        → Simple, fair, suffers from convoy effect (short jobs wait for long ones)
SJF         → Optimal avg waiting time — but needs burst time known in advance
Round Robin → Preemptive, time quantum based — good for time-sharing
Priority    → Higher priority runs first — risk: starvation of low-priority processes
MLFQ        → Multi-level feedback queue — adapts to process behavior over time

For campus interviews: Know FCFS and Round Robin with Gantt chart tracing.`,
      },
      {
        name: 'Virtual Memory & Paging',
        body: `Virtual memory lets a process use more address space than physical RAM.
Paging divides memory into fixed-size blocks (pages / frames).

Page Fault: CPU needs a page not in RAM → OS loads it from disk.
Thrashing: Too many page faults → more swapping than executing → CPU stalls.

Thrashing fix: Reduce degree of multiprogramming or use Working Set model.`,
      },
    ],

    formulas: [
      { label: 'Deadlock conditions',       formula: 'Mutual Exclusion + Hold & Wait + No Preemption + Circular Wait' },
      { label: 'SJF avg wait time',         formula: 'Minimum possible among all non-preemptive algorithms' },
      { label: 'Round Robin quantum',        formula: 'Time slice = q; context switch overhead ↑ as q ↓' },
      { label: 'Semaphore binary',          formula: 'S=1 → mutex (mutual exclusion)' },
      { label: 'Semaphore counting',        formula: 'S=N → N simultaneous accesses' },
    ],

    freqTypes: [
      {
        type: '"What is a deadlock? How can it be prevented?"',
        approach: 'Define, give a real analogy, list Coffman conditions, state one prevention strategy.',
        answers: [
          {
            label: 'Textbook + Analogy',
            persona: 'Clear, complete campus answer',
            text: '"A deadlock is when two or more processes are permanently blocked, each waiting for a resource held by the other. Real-world analogy: two single-lane cars meeting on a narrow bridge — neither can move until the other backs up, but neither backs up. The four Coffman conditions must ALL hold for deadlock: mutual exclusion, hold-and-wait, no preemption, and circular wait. The most practical prevention is ordered resource acquisition — if every process always requests resources in the same order, circular wait is impossible."',
            note: 'Complete answer. The bridge analogy makes it memorable.',
          },
          {
            label: 'System-Level Answer',
            persona: 'For OS-heavy interviews',
            text: '"In an OS context, deadlock typically involves locks. Thread 1 acquires Lock A, tries for Lock B. Thread 2 acquires Lock B, tries for Lock A. Both block permanently. Banker\'s Algorithm is the classic avoidance strategy — OS checks before granting resources whether granting puts the system in an unsafe state. In practice, most production systems use lock ordering or tryLock with timeout rather than Banker\'s, since Banker\'s requires knowing max resource needs in advance."',
            note: 'Strong for product company system design discussions.',
          },
          {
            label: 'Concise Campus Version',
            persona: 'Short, sharp answer for time-limited rounds',
            text: '"Deadlock: circular dependency among processes where each holds a resource the other needs. Four conditions: mutual exclusion, hold-and-wait, no preemption, circular wait. Prevent by breaking any one — most commonly by enforcing a fixed resource-request order across all processes."',
            note: 'Use when the interviewer wants quick answers and you\'re being timed.',
          },
        ],
      },
    ],
  },

  networking: {
    title: 'Computer Networks',
    why: 'Networking is asked in almost every service company technical round and appears in backend/system design discussions at product companies. TCP/IP model, HTTP vs HTTPS, DNS, and the three-way handshake are the highest-frequency topics.',

    concepts: [
      {
        name: 'OSI vs TCP/IP Model',
        body: `OSI (7 layers — theoretical):
  Application, Presentation, Session, Transport, Network, Data Link, Physical

TCP/IP (4 layers — practical):
  Application  → OSI layers 5+6+7
  Transport    → TCP (reliable) / UDP (fast)
  Internet     → IP addressing, routing
  Network Access → Physical + Data Link

For interviews: Know OSI layers by name (All People Seem To Need Data Processing).
For practice: Know TCP/IP — that\'s what actually runs the internet.`,
        ascii: `OSI          TCP/IP
─────────    ──────────
Application  ┐
Presentation ├→ Application
Session      ┘
Transport   →→ Transport (TCP/UDP)
Network     →→ Internet (IP)
Data Link    ┐
Physical     ┴→ Network Access`,
      },
      {
        name: 'TCP vs UDP — When to Use Which',
        body: `TCP  — Reliable, ordered, connection-oriented. Uses 3-way handshake.
        Use for: HTTP, file transfer, email — anything where data integrity matters.

UDP  — Fast, connectionless, no guarantee of delivery.
        Use for: Video streaming, gaming, DNS queries, VoIP — where speed > reliability.

The key trade-off: TCP's reliability costs latency. UDP's speed costs reliability.`,
      },
      {
        name: 'HTTP Status Codes You Must Know',
        body: `2xx Success:    200 OK, 201 Created, 204 No Content
3xx Redirect:   301 Moved Permanently, 304 Not Modified
4xx Client err: 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 429 Too Many Requests
5xx Server err: 500 Internal Server Error, 502 Bad Gateway, 503 Service Unavailable`,
      },
    ],

    formulas: [
      { label: 'OSI layers (mnemonic)',  formula: 'All People Seem To Need Data Processing' },
      { label: 'TCP handshake',         formula: 'SYN → SYN-ACK → ACK' },
      { label: 'DNS purpose',           formula: 'Domain name → IP address translation' },
      { label: 'HTTPS over HTTP',       formula: 'HTTP + TLS/SSL encryption layer' },
    ],

    freqTypes: [
      {
        type: '"What happens when you type a URL and press Enter?"',
        approach: 'The classic networking walkthrough. Cover DNS, TCP, HTTP, rendering.',
        answers: [
          {
            label: 'Full Walkthrough',
            persona: 'Complete, layered answer',
            text: '"First, the browser checks its cache for the IP of the domain. If not found, it sends a DNS query — typically to your router, which forwards it up the hierarchy until a nameserver resolves the IP. Then the browser opens a TCP connection using the three-way handshake (SYN, SYN-ACK, ACK). If HTTPS, a TLS handshake follows to establish encryption. The browser then sends an HTTP GET request. The server processes it, returns an HTTP 200 with HTML. The browser parses HTML, discovers CSS and JS, fires more GET requests, constructs the DOM, applies styles, and renders the page."',
            note: 'The most asked networking question in interviews. Know this end-to-end.',
          },
          {
            label: 'Concise Version (2 minutes)',
            persona: 'Quick, structured',
            text: '"DNS resolves the domain to an IP. TCP handshake establishes a connection. TLS handshake adds encryption for HTTPS. Browser sends HTTP GET. Server responds with HTML/CSS/JS. Browser parses and renders. The whole thing takes under 100ms for a fast site — most of the latency is in DNS lookup and TCP round trips."',
            note: 'Use when asked for a quick overview. Shows you understand the pipeline without padding.',
          },
          {
            label: 'System Design Angle',
            persona: 'For product company backend discussions',
            text: '"At scale, this involves a CDN: the DNS response may point to an edge node, not the origin server. The CDN serves cached assets — HTML, JS, images — reducing origin load. The origin handles dynamic API requests. TCP connections are reused via HTTP/2 multiplexing. TLS session resumption avoids the full handshake on return visits. Each of these is a deliberate performance optimization on the basic flow."',
            note: 'For senior or product company interviews — shows awareness of how the basic flow is optimized.',
          },
        ],
      },
    ],
  },

  coding_questions: {
    title: 'Code Trace & Dry Run',
    why: 'Code tracing tests your mental model of execution — not your ability to write code. Interviewers give a snippet and ask what it outputs. The goal is seeing if you understand scope, pass-by-value, operator precedence, and language quirks.',

    concepts: [
      {
        name: 'How to Dry Run Code Systematically',
        body: `Step 1: Identify variables and their initial state
Step 2: Execute line by line — track state in a table
Step 3: Handle control flow (loops, conditionals) by marking iteration
Step 4: Watch for language-specific traps (post/pre increment, string interning, pass-by-value)

Common traps:
  Java:  x++ (post: use then increment) vs ++x (pre: increment then use)
  Java:  String == compares reference, .equals() compares value
  Java:  Integer cache: -128 to 127 → == works; outside → use .equals()
  All:   Scoping — variables declared inside loops don\'t leak out`,
      },
      {
        name: 'Pass by Value vs Reference',
        body: `Java is ALWAYS pass by value — even for objects.
For primitives: value is copied. Changes inside method don't affect original.
For objects: the reference (address) is copied. You CAN mutate the object's fields.
             You CANNOT make the caller's variable point to a new object.

Common trick:
  void swap(int a, int b) { int t=a; a=b; b=t; }
  This doesn\'t actually swap the caller\'s variables — Java passed copies.`,
      },
    ],

    formulas: [
      { label: 'Post increment (x++)',  formula: 'Return current value, THEN increment' },
      { label: 'Pre increment (++x)',   formula: 'Increment FIRST, THEN return new value' },
      { label: 'String == in Java',     formula: 'Reference equality — use .equals() for content' },
      { label: 'Java pass-by',         formula: 'Always pass by value (reference copy for objects)' },
    ],

    freqTypes: [
      {
        type: 'Code trace questions — how to approach',
        approach: 'Always trace with a variable table. State your assumption of the language.',
        answers: [
          {
            label: 'Increment Trap',
            persona: 'Careful systematic tracer',
            text: '"For `int x=5; int y=x++;`: post-increment means y gets the current value of x (which is 5), then x increments. So y=5, x=6. Output: \'6 5\'. If it were `y=++x`, x increments first to 6, then y gets 6. Output would be \'6 6\'."',
            note: 'Classic trap. Draw the assignment table step by step.',
          },
          {
            label: 'String Equality Trap',
            persona: 'Java internals aware',
            text: '"For `String a=\"hello\"; String b=\"hello\"; a==b`: String literals are interned in Java — both reference the same object in the string pool. So == returns true. But if either were `new String(\"hello\")`, that bypasses interning and creates a new heap object, so == would return false. Always use .equals() to compare string content — == for strings is an accident waiting to happen."',
            note: 'Know the exception to the rule. Common trap in Java campus interviews.',
          },
          {
            label: 'Recursive Trace',
            persona: 'Patient, systematic tracer',
            text: '"For recursive traces: draw a call tree. Each frame has its own local variables. The base case returns first, and returns propagate upward. For `factorial(3)`: frame 3 calls frame 2 calls frame 1 calls base case (0→1). Then 1×1=1 returns to frame 2, 2×1=2 returns to frame 3, 3×2=6 returns to caller. Never try to trace recursion in your head — always draw the stack."',
            note: 'Visualization technique. Interviewers respect candidates who draw before answering.',
          },
        ],
      },
    ],
  },

  project_questions: {
    title: 'Project-Based Questions',
    why: 'Project questions are where freshers win or lose technical interviews. Interviewers drill into your project to assess depth of understanding, ownership, technical decision-making, and honesty. If you can\'t defend your own project, no resume bullet saves you.',

    concepts: [
      {
        name: 'The PARO Structure for Project Answers',
        body: `P — Problem     "What problem were you solving, and why did it matter?"
A — Approach    "What was your technical approach and why did you choose it?"
R — Role        "What specifically did YOU build or decide?"
O — Outcome     "What was the result? What did you learn?"

Always know these 4 for your main project cold.
Interviewers follow up on whichever layer you\'re weakest on — so drill all 4.`,
      },
      {
        name: 'The Follow-Up Trap Questions',
        body: `1. "Why did you choose X tech over Y?"
   → Must have a real reason (team familiarity, performance, ecosystem)
   → "Because the tutorial used it" is the worst answer

2. "What was the hardest bug you fixed?"
   → Must have a specific technical story: symptom → diagnosis → fix
   → Generic "it was complex" fails

3. "How would you scale this to 1M users?"
   → Think aloud: caching, DB indexing, load balancing, CDN
   → You don't need experience — you need structured reasoning

4. "What would you do differently?"
   → Shows growth mindset. Have one honest answer ready.
   → "Nothing, it was perfect" is disqualifying`,
      },
    ],

    formulas: [
      { label: 'Project answer structure', formula: 'Problem → Approach → My Role → Outcome' },
      { label: 'Scaling answer structure', formula: 'Cache → Index → LB → CDN → Shard' },
      { label: 'Bug story structure',      formula: 'Symptom → Hypothesis → Debug → Fix → Prevention' },
    ],

    freqTypes: [
      {
        type: '"Tell me about your project"',
        approach: 'Use PARO. Be specific about your role. Mention one challenge.',
        answers: [
          {
            label: 'Solo Full-Stack Project',
            persona: 'Built and owns the whole thing',
            text: '"I built a placement prep platform for my college. The problem was that students were scattered across 5 different websites for aptitude, mock tests, and HR prep — no single place tracked progress across all of it. I chose the MERN stack: React for the UI, Node.js + Express for the API, MongoDB for flexible question schemas. I built it solo over 3 months — auth with JWT, a test engine that supports MCQ and fill-in-the-blank, and a dashboard that shows streaks and weak topics. 200+ of my batchmates use it today. The biggest challenge was the timer synchronization in timed tests — I eventually used server-side timestamps instead of client-side to prevent manipulation."',
            note: 'Gold standard answer — problem, stack decision, specific contribution, real metric, specific challenge.',
          },
          {
            label: 'Team Project (Honest About Role)',
            persona: 'Part of a 4-person team',
            text: '"My final year project was a hospital appointment system. It was a team of 4. I was specifically responsible for the backend API — all the REST endpoints, authentication, and the appointment scheduling logic. My teammate handled the React frontend, another handled the database schema. I chose Node.js over Django because our team was more comfortable with JavaScript end-to-end, which reduced the context-switching cost. My specific challenge was handling concurrent appointment bookings — I used DB-level transactions to prevent double-booking."',
            note: 'Honest about team split — a must. Interviewers spot fake "I built everything" answers instantly.',
          },
          {
            label: 'Simple Project, Deep Understanding',
            persona: 'Small project but explained with depth',
            text: '"I built a weather dashboard as a learning project — it hits the OpenWeather API and shows forecast cards with animated icons. It sounds basic, but I learned a lot: I had to handle API rate limiting, cache responses in localStorage to avoid hitting the limit, and debounce the search input so it didn\'t fire a request on every keystroke. I also implemented error boundaries in React so that a failed API call doesn\'t crash the whole app. The project isn\'t impressive in scale — but I understand every line of it."',
            note: 'For students with limited project depth — depth of understanding beats scale of project.',
          },
          {
            label: 'ML / Data Project',
            persona: 'AI/ML focused fresher',
            text: '"My project was a fake news classifier. I fine-tuned a BERT model on an Indian news dataset I scraped from 3 sources. The problem was class imbalance — 80% real, 20% fake — which caused the model to just predict \'real\' for everything. I addressed this with weighted cross-entropy loss and oversampling the minority class. Final model achieved 91% accuracy and 0.87 F1 score on the test set. I\'d do two things differently: I\'d use a multilingual model to handle regional language headlines, and I\'d expose it as an API rather than a Jupyter notebook."',
            note: 'Strong ML answer — states the problem (imbalance), the solution (weighted loss), the metric, and honest retrospection.',
          },
        ],
      },
    ],
  },

  puzzles_logic: {
    title: 'Puzzles & Logical Reasoning',
    why: 'Puzzles are used by Microsoft, Adobe, and consulting firms to test structured thinking under uncertainty. The goal is NEVER the final answer — it\'s watching you think. A wrong answer with clear reasoning scores higher than a right answer with no explanation.',

    concepts: [
      {
        name: 'Puzzle-Solving Strategy',
        body: `Step 1: Restate the problem in your own words (makes sure you understood it)
Step 2: Identify what you can control / measure
Step 3: Work from the constraints — not toward the answer
Step 4: State assumptions explicitly: "I\'m assuming the scale is a balance scale, not a digital one"
Step 5: Solve step-by-step, narrating each decision

If you\'re stuck: "Let me try a simpler version first — what if there were only 3 balls?"
If you realize you\'re wrong: "Wait, that doesn\'t account for [X]. Let me revise."`,
      },
      {
        name: 'Classic Puzzles — Know These',
        body: `1. 8 Balls (one heavier) — 2 weighings minimum
   Split: 3-3-2. Weigh 3 vs 3. If equal, weigh 2. If unequal, weigh 1 vs 1 from heavier side.

2. Rope burning (60 min each, uneven) — measure 45 min
   Light rope A one end + rope B both ends simultaneously.
   Rope B finishes in 30 min → light rope A's second end → burns in 15 more. Total = 45.

3. 25 horses, 5 tracks — find top 3 in minimum races
   5 qualifier races (rank each group) → 1 race of 5 winners → analyze candidates → 1 final race
   Total = 7 races.

4. Man in a room with 3 light switches and 3 bulbs
   Turn on A for 10 min, turn it off. Turn on B. Enter room.
   Hot bulb = A. On bulb = B. Cold off bulb = C.`,
      },
    ],

    formulas: [
      { label: 'Puzzle approach',       formula: 'Restate → Constrain → Narrate → Revise' },
      { label: '8 balls solution',      formula: '2 weighings: Split 3-3-2' },
      { label: '45 min rope',           formula: 'Both ends of rope B + one end of rope A simultaneously' },
      { label: '25 horses top 3',       formula: '7 races minimum' },
    ],

    freqTypes: [
      {
        type: '"How do you measure 45 minutes with two ropes that burn unevenly?"',
        approach: 'Narrate your reasoning step-by-step. State what you\'re doing and why.',
        answers: [
          {
            label: 'Step-by-Step Narration',
            persona: 'Classic clean answer',
            text: '"My constraint is I can\'t cut the ropes since they burn unevenly — length tells me nothing. But lighting from both ends of one rope doubles the burn rate, guaranteeing it finishes in 30 minutes regardless of unevenness. So: at t=0, I light rope A from one end and rope B from both ends. When rope B finishes (t=30 min), I immediately light rope A\'s second end. Now rope A burns from both ends and finishes in half its remaining time — 15 minutes. So at t=45 minutes, rope A is gone. 30 + 15 = 45."',
            note: 'Perfect narration — explains the insight (both ends = halved time) before the answer.',
          },
          {
            label: 'With Mistake and Self-Correction',
            persona: 'Shows thinking under pressure',
            text: '"Initially I thought: light A from one end, wait 45 min — but that only works if it burns evenly, which it doesn\'t. Let me reconsider. The key insight is: if I light a rope from both ends, it must finish in exactly 30 minutes no matter how unevenly it burns. So at t=0: both ends of rope B, one end of rope A. At t=30 when B is done, I light the other end of A. A has 30 min of burn time left, but now it burns from both ends — so it finishes in 15 min. 30 + 15 = 45."',
            note: 'Shows honest thinking. Interviewers respect candidates who catch their own mistakes.',
          },
        ],
      },
    ],
  },

  // ════════════════════════════════════════════════════════
  // MANAGERIAL ROUND
  // ════════════════════════════════════════════════════════

  leadership: {
    title: 'Leadership & Teamwork',
    why: 'Leadership questions in a managerial round are not about authority — they\'re about influence, communication, and judgment under ambiguity. Interviewers want to see that you take initiative without being aggressive, and support others without being passive.',

    concepts: [
      {
        name: 'What "Leadership" Means for Freshers',
        body: `You don\'t need a title to lead. In interviews, leadership evidence includes:
  - Initiating a project nobody asked you to start
  - Making a decision when the group was stuck
  - Speaking up when something was wrong, even if uncomfortable
  - Taking ownership of a failure and fixing it

The bar isn\'t "I ran a startup" — it\'s "I showed judgment and took responsibility in a real situation."`,
      },
      {
        name: 'The Disagree and Commit Principle',
        body: `Amazon / Microsoft / Google leadership principle:

1. Voice your disagreement privately, with reasoning
2. Once the team decides, commit fully — even if you still disagree
3. Don\'t passive-aggressively underperform because you lost the argument

Why it matters: Teams need alignment to execute. Public disagreement after a decision is a morale killer.
Exception: If the decision is unethical — that overrides disagree-and-commit.`,
      },
    ],

    formulas: [
      { label: 'Leadership answer structure', formula: 'Context → What you initiated/decided → Outcome' },
      { label: 'Credit formula',             formula: 'Give credit to team, own failures personally' },
      { label: 'Conflict resolution order',  formula: '1-on-1 first → group mediation → escalate only if needed' },
    ],

    freqTypes: [
      {
        type: '"Tell me about a time you led a team or took initiative"',
        approach: 'STAR format. Own your specific action. Show the outcome.',
        answers: [
          {
            label: 'Academic Project Lead',
            persona: 'Led a final year project team',
            text: '"During our final year project, our team of 4 spent 2 weeks debating which tech stack to use and hadn\'t written a line of code. I called a meeting and said: let\'s decide today and move — we can refactor later. I made a comparison table of the options, presented it in 10 minutes, and asked the group to vote. We decided in 30 minutes and shipped the first working version in 3 days. The project was submitted on time with zero crunch. My role wasn\'t to overrule — it was to break the analysis paralysis."',
            note: 'Great example — shows decisive leadership without being authoritarian.',
          },
          {
            label: 'Volunteering for a Hard Task',
            persona: 'Taking initiative nobody asked for',
            text: '"During a hackathon, 2 hours before submission, our app had a critical auth bug that nobody knew how to fix. The team was about to drop the feature entirely. I volunteered to debug it alone while the rest continued polishing other features. I isolated it to a JWT expiry edge case in 45 minutes and patched it. We submitted with the feature intact and won 2nd place. I didn\'t have a leadership role — I just didn\'t wait to be asked."',
            note: '"I didn\'t wait to be asked" is a powerful phrase. Evaluators love it.',
          },
          {
            label: 'Leading Upward — Disagreeing with a Decision',
            persona: 'Mature, shows judgment',
            text: '"In a group project, our team decided to use a complex microservices architecture for what was basically a 3-page CRUD app. I raised my concern privately with the project lead: the overhead would slow us down without delivering real benefit at our scale. He disagreed initially. I documented my reasoning in a short note — deployment complexity, learning time, timeline risk — and shared it. He reconsidered and we went with a monolith. We finished 2 weeks early. I didn\'t push in the group — I made my case calmly and let the logic do the work."',
            note: 'Shows technical judgment + mature communication + the "disagree privately" principle.',
          },
        ],
      },
    ],
  },

  conflict_resolution: {
    title: 'Conflict & Problem Resolution',
    why: 'Every team has conflict. Interviewers want proof that you handle it maturely — directly, calmly, and without escalating unnecessarily. The worst answers either avoid the conflict entirely or escalate to management immediately.',

    concepts: [
      {
        name: 'Harvard Method — Principled Negotiation',
        body: `1. Separate people from the problem
   → The issue is the code quality standard, not "Rahul is bad"

2. Focus on interests, not positions
   → "I want the app to be maintainable" not "We must use my design pattern"

3. Generate options before deciding
   → Brainstorm 3 solutions before picking one

4. Use objective criteria
   → "Industry standard is X" or "Our project rubric says Y" > "I think Z is better"`,
      },
    ],

    formulas: [
      { label: 'Conflict first step',   formula: 'Private 1-on-1 — never in public' },
      { label: 'Escalation order',      formula: 'Self → Peer mediation → Manager (last resort)' },
      { label: 'Harvard rule 1',        formula: 'Attack the problem, not the person' },
    ],

    freqTypes: [
      {
        type: '"Tell me about a time you had a conflict in a team"',
        approach: 'Be honest. Show what YOU did, not just what happened. Show resolution.',
        answers: [
          {
            label: 'Technical Disagreement',
            persona: 'Conflict over approach',
            text: '"My teammate and I disagreed on whether to use SQL or MongoDB for our project. He wanted SQL because he knew it better; I wanted MongoDB for flexible schema. Instead of arguing, I proposed we build a small prototype in both over 2 days and compare. We did — SQL had complex joins for our nested data; MongoDB was cleaner. He agreed after seeing the comparison. The resolution was data-driven, not based on preference. We both felt heard."',
            note: 'Practical, technical, resolved well. Shows maturity and engineering mindset.',
          },
          {
            label: 'Credit Dispute',
            persona: 'Teammate taking credit',
            text: '"In our final presentation, a teammate took credit for the backend I had built entirely on my own. In the moment I stayed calm — calling it out publicly would have damaged the presentation and our grade. Afterward, I spoke to them privately and said specifically: \'In the demo you attributed the auth system to yourself — I built that, and I\'d like that to be accurate if it comes up again.\' They apologized and it didn\'t happen again. I also made sure my contributions were documented in our git history."',
            note: 'Shows emotional maturity — didn\'t escalate in public, addressed it directly after.',
          },
          {
            label: 'Personality Conflict',
            persona: 'Working style mismatch',
            text: '"One teammate had a habit of pushing half-tested code to our shared branch before reviews, which broke other people\'s work. It started causing tension. Instead of complaining about him, I proposed the team adopt a simple rule: no merges without at least one reviewer sign-off. I framed it as a process improvement for everyone — not as \'fix Arjun\'s behavior.\' The team agreed, we added a GitHub branch protection rule, and the problem stopped."',
            note: 'Depersonalizes the conflict by solving it structurally — the best kind of resolution.',
          },
        ],
      },
    ],
  },

  decision_making: {
    title: 'Decision Making Scenarios',
    why: 'Decision-making questions test how you handle ambiguity, trade-offs, and incomplete information. Interviewers want to see structured thinking — not gut-feel or paralysis.',

    concepts: [
      {
        name: 'The Two-Door Framework (Bezos)',
        body: `Two-way door (reversible): Decide fast. Low cost to undo. Over-analysis is the real risk.
One-way door (irreversible): Slow down. More analysis. High cost to get wrong.

Most decisions in early career are two-way doors — but people treat them like one-way doors.
Result: analysis paralysis, slow execution, missed opportunities.

Before deciding: "Is this reversible? If yes, decide now and iterate."`,
      },
      {
        name: 'Structured Decision Framework',
        body: `For any decision question:

1. State the goal clearly     "We want to maximize [X] within [constraint Y]"
2. List your options          "Option A, B, C — each has different trade-offs"
3. Apply criteria             "Evaluate on: impact, feasibility, time, risk"
4. Pick and justify           "Option B because it minimizes risk while achieving 80% of the impact"
5. State what you\'d monitor   "I\'d revisit this if [condition changes]"`,
      },
    ],

    formulas: [
      { label: 'Reversible decision',    formula: 'Decide fast → learn → iterate' },
      { label: 'Irreversible decision',  formula: 'Gather data → analyze trade-offs → decide carefully' },
      { label: 'Decision criteria',      formula: 'Impact × Feasibility × Time × Risk' },
    ],

    freqTypes: [
      {
        type: '"Describe a difficult decision you had to make"',
        approach: 'Show the trade-offs you considered. Show that you took ownership of the outcome.',
        answers: [
          {
            label: 'Academic Trade-off',
            persona: 'Choosing between two paths',
            text: '"In my 6th semester, I had to choose between doing my final year project on a safe, well-documented topic or attempting a novel NLP problem with uncertain outcomes. The safe option had a higher chance of a good grade; the novel one had higher learning and research value but real failure risk. I chose the NLP project. My reasoning: the grade impact was bounded (worst case: one lower grade), but the learning asymmetry was huge. The project didn\'t perform as well as I hoped initially, but I learned more in 3 months than in my previous 2 years. I\'d make the same call again."',
            note: 'Good decision story — explicit trade-off, reasoning, ownership of outcome.',
          },
          {
            label: 'Team Decision Under Deadline',
            persona: 'Had to decide fast without full information',
            text: '"During our hackathon, 6 hours in, we realized our original idea wasn\'t feasible with the APIs available. We had two options: pivot to a simpler, more reliable version or keep pushing on the original and risk having nothing to show. I called a quick 10-minute vote with the team, laid out both options with their risks, and we chose the simpler pivot. We finished and submitted. Two teams that didn\'t pivot submitted broken demos. The lesson: a working simple product beats an ambitious broken one every time — especially under time constraint."',
            note: 'Shows pragmatic decision-making under real constraints. Evaluators love this framing.',
          },
        ],
      },
    ],
  },

  time_management: {
    title: 'Time & Priority Management',
    why: 'Time management questions check whether you can handle competing demands without panicking or dropping quality. Freshers often fail this by saying "I just worked harder" — the right answer involves a system.',

    concepts: [
      {
        name: 'Eisenhower Matrix',
        body: `Categorize tasks on two dimensions: Urgency and Importance.

  Q1 — Urgent + Important     → DO immediately (crisis, deadline)
  Q2 — Not urgent + Important → SCHEDULE (planning, learning, health)
  Q3 — Urgent + Not important → DELEGATE if possible (interruptions, some meetings)
  Q4 — Not urgent + Not imp.  → ELIMINATE (scrolling, low-value time)

Most people live in Q1 and Q3. High performers protect Q2.`,
        ascii: `           URGENT       NOT URGENT
          ┌───────────┬───────────┐
IMPORTANT │  Q1: DO   │ Q2: PLAN  │
          ├───────────┼───────────┤
NOT IMP.  │ Q3: DELE  │ Q4: DROP  │
          └───────────┴───────────┘`,
      },
      {
        name: 'Communication as a Time Management Tool',
        body: `The best time managers communicate EARLY.
  - When you know you\'ll miss a deadline: tell stakeholders immediately with a revised ETA
  - When scope expands: raise it before you\'re already behind
  - When unclear on priority: ask directly — don\'t guess and work on the wrong thing

"I\'ll just stay up all night" is a failure of planning, not a badge of honor.`,
      },
    ],

    formulas: [
      { label: 'Eisenhower Q1',   formula: 'Urgent + Important → Do now' },
      { label: 'Eisenhower Q2',   formula: 'Not urgent + Important → Schedule (this is leverage)' },
      { label: 'Pareto principle', formula: '80% results from 20% of effort — identify that 20%' },
    ],

    freqTypes: [
      {
        type: '"How do you handle multiple deadlines at once?"',
        approach: 'Describe a real system — not just "I prioritize." Show a specific example.',
        answers: [
          {
            label: 'Framework-Based Answer',
            persona: 'Structured thinker',
            text: '"I use a version of the Eisenhower matrix. When I have multiple tasks, I first check: what actually breaks if it\'s late? Those are Q1. What\'s important but not yet urgent? I schedule those before they become Q1. During exams and project deadlines simultaneously last semester, I made a physical task board: three columns — this week, tomorrow, today. The visual helped me see overload coming before it happened, not after."',
            note: 'Mentions a real framework, applies it to a real situation. Solid.',
          },
          {
            label: 'Communication-First Answer',
            persona: 'Collaboration-aware',
            text: '"The first thing I do with competing deadlines is verify them. Sometimes what seems equally urgent isn\'t — a 5-minute conversation reveals that one task can slip 2 days. If I genuinely can\'t do everything, I communicate early and ask for priority input rather than guessing. In a group project last year, I had 3 deliverables due the same week. I told each team what I could realistically commit to by when and asked them to confirm. We renegotiated two deadlines — and actually delivered better work than if I\'d rushed all three."',
            note: 'Shows maturity — prioritization includes communication, not just personal planning.',
          },
          {
            label: 'Honest Mistake + Learning',
            persona: 'Reflective, growth-minded',
            text: '"Honestly, I didn\'t manage this well in my 4th semester — I underestimated an OS assignment, left it late, and submitted something I wasn\'t proud of. That taught me one thing: break everything into 2-hour chunks at the start of the week. I can\'t estimate \'10 hours of work\' accurately. I can estimate \'4 chunks of 2 hours\' and place them in my calendar. Since I started doing that, I haven\'t missed a deadline."',
            note: 'Vulnerable + specific + actionable. Stands out from generic answers.',
          },
        ],
      },
    ],
  },

  failure_learning: {
    title: 'Failures & Lessons Learned',
    why: 'Failure questions are among the most important in the managerial round. They test self-awareness, intellectual honesty, and growth mindset. Interviewers want proof that you reflect — not that you\'re perfect.',

    concepts: [
      {
        name: 'What Makes a Good Failure Answer',
        body: `The answer is NOT about the failure. It\'s about what comes after.

Good failure answers have:
  1. A real, specific failure (not "I worked too hard")
  2. Ownership — no blaming teammates, professors, circumstances
  3. Reflection — what did you realize and when?
  4. Applied learning — what did you actually DO differently afterward?

The most powerful sentence: "I now [specific habit/system/behavior] because of this."

Weak: "I failed and I learned from it."
Strong: "I failed because I [specific cause]. Now I [specific habit]. Last month it worked when [evidence]."`,
      },
    ],

    formulas: [
      { label: 'Failure answer structure', formula: 'Failure → Cause (own it) → Reflection → Changed behavior → Evidence it worked' },
      { label: 'Never say',               formula: '"I\'ve never really failed at anything important"' },
      { label: 'Best category of failure', formula: 'Effort/planning failures > skill failures (shows agency)' },
    ],

    freqTypes: [
      {
        type: '"Tell me about your greatest failure"',
        approach: 'STAR + cause + what changed. Own it completely.',
        answers: [
          {
            label: 'Academic Failure',
            persona: 'Failed a subject or exam',
            text: '"I failed my Data Structures internal exam in 3rd semester — not because I didn\'t study, but because I studied the wrong way. I read theory and skipped problem sets, assuming I understood it. The exam was all application. I got 18/50. The realization: passive understanding doesn\'t translate to active problem-solving. I restructured my entire study approach — every topic I now do a minimum of 10 problems before I move on. My DS end-sem was 82. That exam failure probably did more for my technical skills than any assignment I passed."',
            note: 'Specific score, specific cause, specific change, specific evidence. Near-perfect answer.',
          },
          {
            label: 'Project Failure',
            persona: 'Project didn\'t meet the goal',
            text: '"I built a campus carpooling app for a hackathon. Nobody used it after launch. I\'d spent 80% of the time on the code and zero time talking to actual users before building. The failure wasn\'t technical — it was process. I built what I assumed people wanted, not what they actually needed. Since then, I start every project with 5 user interviews before writing a line of code. The placement prep platform I built afterward has 200 users — and those users shaped almost every feature decision."',
            note: '"Nobody used it" is a brave admission. Shows product thinking and a real behavioral shift.',
          },
          {
            label: 'Team Failure',
            persona: 'Let the team down',
            text: '"I was responsible for the API integration in a team project and underestimated it badly. I told the team it would take 3 days and it took 10. The whole project slipped. I didn\'t communicate the delay until day 5 — I kept thinking I\'d catch up. That was the real failure: not the estimate, but the silence. I now have a rule for myself: if I\'m going to be late by even 20%, I say something on day 1 of delay. Better to renegotiate early than surprise people late."',
            note: 'The "silence was the real failure" reframe shows sophisticated self-awareness.',
          },
          {
            label: 'Interpersonal Failure',
            persona: 'Failed as a communicator',
            text: '"As a project lead once, I made a major architecture decision without consulting the person who\'d have to implement it most. They found out from the design doc. They felt excluded and disengaged for weeks — understandably. I had focused entirely on the technical decision and ignored the human one. I apologized directly and made sure going forward that anyone who would be impacted by a decision was in the room when it was made. It\'s something I still think about before big decisions."',
            note: 'Rare answer — leadership/EQ failure. Shows emotional self-awareness.',
          },
        ],
      },
    ],
  },

  // ════════════════════════════════════════════════════════
  // HR ROUND
  // ════════════════════════════════════════════════════════

  self_intro: {
    title: 'Tell Me About Yourself',
    why: 'Asked in 100% of HR rounds. It sets the interview agenda — interviewers follow up on whatever you mention here. This is your only chance to steer the conversation toward your strengths.',

    concepts: [
      {
        name: 'HR vs Technical Intro — Key Difference',
        body: `Technical intro: emphasise projects, tech stack, and problem-solving.
HR intro: emphasise personality, values, and a real human moment.

HR cares about:
  → Can you communicate clearly?
  → Are you self-aware?
  → Will you fit the team culture?
  → Are you genuinely motivated — not just job-hunting?

Forbidden buzzwords (say these and immediately lose points):
  "Hardworking" / "Team player" / "Passionate learner" / "Dedicated" / "Go-getter"
  Replace every one with a specific story.`,
      },
      {
        name: 'Structure for HR Intro',
        body: `1. Background   — College, branch, year (10–15 seconds)
2. Passion      — What genuinely excites you (with one real example)
3. Experience   — One thing you built or did (outcome, not description)
4. Personality  — One soft trait with undeniable proof
5. Future       — What you want from THIS role specifically

Target: 90 seconds. Never go over 2 minutes in HR.`,
      },
    ],

    formulas: [
      { label: 'HR intro length',     formula: '90 seconds max' },
      { label: 'Tech details in HR',  formula: 'Minimal — one project name, no tech stack details' },
      { label: 'Soft trait rule',     formula: 'Every trait must have 1 concrete proof story' },
      { label: 'Closing rule',        formula: 'Always forward-looking — never "That\'s all about me"' },
    ],

    freqTypes: [
      {
        type: '"Tell me about yourself" (HR version)',
        approach: 'Lead with personality and motivation. One real moment. Forward close.',
        answers: [
          {
            label: 'Motivation-Led Intro',
            persona: 'Genuinely passionate, product-curious',
            text: '"I\'m Priya, final-year CSE at VIT. What drives me is building things people actually use — not just assignments. I spent 3 months building a placement prep platform that 200+ of my batchmates use daily. What I\'m most proud of isn\'t the code — it\'s that I kept improving it based on their feedback, even after it \'worked.\' I take ownership: if something I built is broken, I fix it without waiting to be asked. I\'m here because I want to do that kind of meaningful work in a professional environment."',
            note: 'Strong — motivation-first, real proof, trait backed by action.',
          },
          {
            label: 'Growth-Led Intro',
            persona: 'Overcame a real challenge',
            text: '"Hi, I\'m Karthik, final-year IT at SRMIST. I\'m someone who learns fastest by getting uncomfortable. I had zero programming experience in 11th grade — I taught myself Python in 2 months to automate a repetitive task at my uncle\'s small business. That experience showed me how much leverage software gives you. Since then I\'ve built several projects, done one internship, and I\'m currently focused on full-stack development. I\'m here because I want to keep growing in that direction with real-world problems to solve."',
            note: 'Origin story intro — compelling if the origin is real and specific.',
          },
          {
            label: 'Honest, No-Hype Intro',
            persona: 'Average profile, authentic',
            text: '"I\'m Rohit, final-year CSE at VIT. My CGPA is 7.4, which is honest — I spent too much of my first two years on the wrong things. But in my 5th semester I made a deliberate shift: I focused on learning web development properly rather than cramming for marks. I\'ve built 4 projects in the last 18 months, each one more complex than the last. I\'m not the highest-ranked candidate in the room, but I\'m the one who knows exactly why I want to be here and what I want to build."',
            note: 'Brave answer — acknowledges the average CGPA directly and reframes it. Risky but memorable.',
          },
          {
            label: 'Leadership-Trait Intro',
            persona: 'Has a clear leadership story',
            text: '"Good morning. I\'m Divya, final-year MBA-Tech at Symbiosis. I\'m naturally someone who takes initiative — not because I like being in charge, but because I find inaction uncomfortable when I can see what needs to be done. Last year, our college\'s placement process was a mess — students had no central tracker, deadlines were missed. I built a shared Notion dashboard for 400 students, coordinated with the placement office, and reduced missed applications by 80% in one semester. I\'m here because I want to work on problems where that kind of ownership has real business impact."',
            note: 'HR loves leadership stories with concrete impact. The "inaction uncomfortable" line is authentic.',
          },
        ],
      },
    ],
  },

  strengths_weaknesses: {
    title: 'Strengths & Weaknesses',
    why: 'Top 5 most asked HR questions globally. The goal isn\'t to find your weaknesses — it\'s to check self-awareness, honesty, and a growth mindset. Most candidates fail by giving fake answers. Real answers win.',

    concepts: [
      {
        name: 'How to Answer Strengths',
        body: `Rule: ONE strength. Directly relevant to the job. Proven with a specific story.
Don\'t list 5 — it sounds like you read a template.

Template:
  "My strength is [X].
   For example, [specific situation].
   That led to [specific result]."

Good strengths for freshers:
  - Problem-solving: "I break large problems into testable pieces"
  - Ownership: "If something I built is broken, I fix it before being asked"
  - Learning speed: "I taught myself React in 3 weeks to finish a project on deadline"
  - Communication: "I\'m the person in every team who writes the documentation nobody else wants to write"`,
      },
      {
        name: 'How to Answer Weaknesses',
        body: `Rule: REAL weakness + what you\'re actively doing about it.

Never say:
  "I\'m a perfectionist" — everyone says this, nobody believes it
  "I work too hard" — obvious deflection
  "I don\'t have any weaknesses" — instant red flag

Real weakness examples:
  "I used to avoid asking for help — I\'d spend hours stuck alone. Now I timebox 30 min, then ask."
  "Public speaking made me nervous. I joined my college debate club. I still prefer 1-on-1 but I can present now."
  "I\'d over-engineer solutions. I now write the simplest working version first, then add complexity only if needed."
  "I avoid conflict. I\'m working on giving direct feedback earlier — I had one specific instance this semester where I did."`,
      },
    ],

    formulas: [
      { label: 'Strengths to give',     formula: '1 (proven with story)' },
      { label: 'Weaknesses to give',    formula: '1 (real + active improvement evidence)' },
      { label: 'Forbidden weakness',    formula: 'Perfectionist / Work too hard / No weaknesses' },
      { label: 'Strength template',     formula: 'Trait → Situation → Result' },
      { label: 'Weakness template',     formula: 'Real weakness → What I noticed → What I now do → Evidence' },
    ],

    freqTypes: [
      {
        type: '"What is your greatest strength?"',
        approach: 'One strength + one story + one result. No lists.',
        answers: [
          {
            label: 'Problem-Solving Under Pressure',
            persona: 'Technical role candidate',
            text: '"My strength is problem-solving under pressure. During our final project demo, the backend crashed 2 hours before the presentation. Everyone panicked. I took 5 minutes to isolate the error — a race condition in our JWT middleware when concurrent requests hit at startup. I patched it with a mutex lock on the initialization flow. Demo ran perfectly. Nobody in the audience knew. I find that kind of pressure sharpens my focus rather than breaking it."',
            note: 'Specific, technical, high-stakes. Perfect for tech-track HR.',
          },
          {
            label: 'Ownership',
            persona: 'Product-mindset candidate',
            text: '"My strength is ownership — I don\'t wait to be asked. When I built the placement prep platform, I kept getting user feedback about a bug in the timer for mobile screens. It wasn\'t my originally-scoped feature. I fixed it anyway, pushed an update, and posted in the group chat. 30 people thanked me the next day. That feeling — of something being broken and you being the one who fixes it — is what I\'m looking for in a job."',
            note: 'Ownership is the most powerful HR answer for product companies.',
          },
          {
            label: 'Learning Speed',
            persona: 'Self-taught or diverse background',
            text: '"My strength is the speed at which I learn when I have a real goal. I had never touched machine learning before my 5th semester. I needed it for my project. In 6 weeks — studying nights and weekends — I went from zero to fine-tuning a BERT model and hitting 91% accuracy. Not because I\'m unusually smart but because I\'m unusually focused when I\'ve committed to something. That\'s how I approach every new technology I\'ll face on the job."',
            note: 'Self-directed learning story — great for any candidate who is self-taught.',
          },
        ],
      },
      {
        type: '"What is your greatest weakness?"',
        approach: 'Real weakness + what triggered the realization + what you actively do now + evidence.',
        answers: [
          {
            label: 'Avoiding Help',
            persona: 'Independent to a fault',
            text: '"I used to avoid asking for help. I\'d stay stuck on a problem for hours, feeling like asking was admitting I couldn\'t figure it out. I lost 2 days on a bug that a senior developer solved in 10 minutes when I finally showed it to them. That was embarrassing enough to change my behavior. Now I give myself 30 minutes on a stuck problem, then ask. My output velocity has improved significantly, and I think the people I ask actually appreciate being involved."',
            note: 'Best weakness for developers. Real, relatable, fixed with a specific habit.',
          },
          {
            label: 'Public Speaking',
            persona: 'Introvert or shy candidate',
            text: '"I used to dread presenting in front of large groups — I\'d either over-prepare obsessively or rush through nervously. I knew it was holding me back so I joined my college\'s debate club in 3rd year. I was terrible for the first two months. By 6th month I was winning internal rounds. I still prefer 1-on-1 or small groups — I probably always will — but I can now present confidently to a room. That growth was completely self-initiated."',
            note: 'A classic weakness but done well — shows deliberate, specific action taken.',
          },
          {
            label: 'Over-Engineering',
            persona: 'Technical perfectionist',
            text: '"I have a tendency to over-engineer solutions — I\'d spend time on abstraction, edge case handling, and scalability before the basic version even worked. Twice this cost me hackathon submissions where simpler teams won by shipping something functional. I now follow a personal rule: build the dumbest version that could work first. Get feedback. Then make it better. It feels uncomfortable — but the feedback from real users is worth more than the \'clean architecture\' I was building into the void."',
            note: 'Great for developers — technical weakness shows depth. Growth insight is mature.',
          },
          {
            label: 'Giving Feedback',
            persona: 'Conflict-avoidant candidate',
            text: '"I avoid confrontation — specifically, I delay giving direct feedback when I see a problem in someone else\'s work. I\'d drop hints or hope they\'d notice. This caused a real issue in a group project where a teammate\'s code quality was dragging us down and I didn\'t address it directly for 3 weeks. I\'m working on this specifically: I now give feedback within 24 hours of noticing something, framed as \'I think this might cause [problem] — can we look at it together?\' I used this approach last month and it worked without any conflict."',
            note: 'Interpersonal weakness — rare and authentic. Strong for non-technical HR rounds.',
          },
        ],
      },
    ],
  },

  situational: {
    title: 'Situational & STAR Questions',
    why: 'Behavioral questions (Tell me about a time when...) are the core of HR interviews. Interviewers use past behavior to predict future performance. The STAR framework ensures you answer completely without rambling.',

    concepts: [
      {
        name: 'STAR Framework — The Full Picture',
        body: `S — Situation  Context. Set the scene. Keep it brief.
T — Task       Your specific responsibility. What were YOU responsible for?
A — Action     What YOU did, step by step. This is the most important part. Use "I", not "we".
R — Result     What happened? Quantify if possible. What did you learn?

Common mistakes:
  → Spending 80% on S and T, rushing through A and R
  → Using "we" throughout — interviewer can\'t tell what YOU did
  → Vague results: "it went well" — what specifically was better?

Target time per STAR story: 2–3 minutes`,
        ascii: `┌────────────────────────────────────────────┐
│ S — 15%  Set the context briefly           │
│ T — 15%  Your specific role/task           │
│ A — 50%  YOUR specific actions (use "I")   │
│ R — 20%  Result + what you learned         │
└────────────────────────────────────────────┘`,
      },
      {
        name: 'The STAR Question Bank (Prep These 6)',
        body: `1. "Tell me about a time you showed leadership"
2. "Tell me about a conflict in a team and how you handled it"
3. "Tell me about a time you failed"
4. "Tell me about a time you handled pressure or a tight deadline"
5. "Tell me about a time you went above and beyond"
6. "Tell me about a time you had to make a difficult decision"

Prepare one real story that can flex across multiple of these questions.
Most stories can be adapted — the same project can answer questions 1, 3, 4, and 5.`,
      },
    ],

    formulas: [
      { label: 'STAR time split',    formula: 'S+T=30%, A=50%, R=20%' },
      { label: 'Language rule',      formula: '"I" not "we" in Action section' },
      { label: 'Result rule',        formula: 'Specific + quantified if possible' },
      { label: 'Story reuse',        formula: '1 good story can flex across 3–4 question types' },
    ],

    freqTypes: [
      {
        type: '"Tell me about a time you worked under pressure"',
        approach: 'Pick a real deadline or crisis. Focus on what YOU specifically did. Show the result.',
        answers: [
          {
            label: 'Technical Deadline Pressure',
            persona: 'Bug before demo day',
            text: '"Situation: Our final project demo was in 3 hours and our server was throwing 500 errors on all API calls. Task: I was the backend lead — finding and fixing this was on me. Action: I started with the logs. Found a null reference in the authentication middleware being triggered when the session store was empty on cold start. Isolated it with a null check and a graceful fallback in 45 minutes. Ran the full test suite — no regressions. Gave the team a 20-minute warning before the demo. Result: Demo ran flawlessly. The professor asked specifically how we handled the authentication flow — I explained it without mentioning the bug. That hour is why I enjoy backend work."',
            note: 'Specific, technical, shows composure and ownership. Strong for tech roles.',
          },
          {
            label: 'Multiple Deadlines',
            persona: 'Semester crunch time',
            text: '"Situation: In 6th semester I had a DBMS assignment, an OS mid-sem, and a project review all within 3 days. Task: I had to manage all three without dropping quality on any. Action: I laid out everything Sunday night — broke each into sub-tasks, estimated each realistically, and blocked out time specifically. I did the DBMS assignment in 3 focused 2-hour blocks on Monday. Spent Tuesday on OS — did past papers first to identify the likely topics. Wednesday morning was project. Result: Got 82 in OS, submitted a complete DBMS assignment, and the project review went well. What I learned: clarity about what \'done\' looks like for each task matters more than motivation."',
            note: 'Less dramatic but very relatable. Shows planning intelligence.',
          },
          {
            label: 'Client / Presentation Pressure',
            persona: 'External stakeholder situation',
            text: '"Situation: I was presenting our capstone project to a panel of external judges, and one judge asked a technical question about scalability that went beyond our project scope. Task: I had to answer honestly without embarrassing myself or the team. Action: I said directly: \'Our current implementation doesn\'t address that — it\'s designed for our 200-user scale. If we were to scale to 10x, here\'s how I\'d approach it: caching at the API layer, read replicas for the DB, and CDN for static assets.\' I didn\'t know for certain — but I reasoned through it in front of them. Result: The judge followed up with \'That\'s exactly the right instinct.\' We scored highest on the technical evaluation. Pressure forces me to think clearly, not panic."',
            note: 'Handles a tricky live situation with honesty + structured reasoning. Rare and strong.',
          },
        ],
      },
    ],
  },

  company_fit: {
    title: 'Why This Company / Role',
    why: '"Why us?" is the question with the highest signal-to-noise ratio in HR. A researched, specific answer proves genuine interest. A generic answer ("great company, good culture") tells the interviewer you applied to 50 places and have no preference.',

    concepts: [
      {
        name: 'The Research You Must Do Before Every Interview',
        body: `1. Company's core products/services — what do they actually sell?
2. Recent news — last 3 months (funding, product launch, partnership, controversy)
3. Company values — usually on the careers page
4. The specific team or technology mentioned in the job description
5. Glassdoor reviews — real culture, interview process, growth path

Time required: 45 minutes for a solid understanding.
This research should feed directly into your "why this company" answer.`,
      },
      {
        name: 'The 3-Point Connection Formula',
        body: `Strong "why this company" answer connects:
  1. Their specific work → to your specific interest
  2. Their culture/values → to how you actually work
  3. This role's responsibilities → to your specific goal

Weak (generic): "You\'re a great company with a lot of learning opportunities."
Strong: "Your work on [specific product/area] aligns with my interest in [specific domain].
         I read about [recent news/initiative] and found [specific aspect] compelling.
         This role specifically involves [X] — which is the kind of work I want to develop in."`,
      },
    ],

    formulas: [
      { label: 'Research minimum',      formula: '45 minutes before any interview' },
      { label: 'Connection formula',    formula: 'Their work + Their values + This role = your answer' },
      { label: 'Red flag to avoid',     formula: 'Mentioning salary as primary reason' },
      { label: 'Strong closer',         formula: 'Name one specific thing you looked up — shows effort' },
    ],

    freqTypes: [
      {
        type: '"Why do you want to join our company?"',
        approach: 'Connect their specific work to your specific interest. One concrete researched detail.',
        answers: [
          {
            label: 'Product-Aligned Answer',
            persona: 'Candidate who researched the company deeply',
            text: '"I started tracking your company 8 months ago — not because I was job hunting, but because the work you\'re doing on your developer tools platform is directly in the area I care about. I\'ve used your APIs in two of my own projects and hit both the good parts and the rough edges. I have specific opinions about your onboarding flow. That kind of genuine familiarity with a product as a user — combined with wanting to be on the team that builds it — is why I\'m here rather than at a company I just found on a job board."',
            note: 'Rare and powerful — user-to-employee pipeline is exactly what product companies want.',
          },
          {
            label: 'Values-Aligned Answer',
            persona: 'Culture-researched candidate',
            text: '"I spent time reading your engineering blog and a few Glassdoor reviews from current engineers. Two things stood out: the emphasis on code review as a learning tool, not just a gate, and the internal hackathons that ship to production. Those are specific to you — most companies treat code review as bureaucracy and treat hackathons as entertainment. I want to be somewhere that invests in making engineers better, not just faster. This role seems to be inside a team where that\'s the actual culture."',
            note: 'Research beyond the website — Glassdoor, blog, engineering posts. Shows real diligence.',
          },
          {
            label: 'Domain-Fit Answer',
            persona: 'Clear technical direction',
            text: '"I\'ve been focused on data engineering for the last year — pipelines, streaming, warehousing. When I looked at your job description, it mentions Kafka and Spark as core tools, which is exactly what I\'ve been self-studying. More importantly, your data platform team works on problems at a scale that I can\'t simulate in a side project. I want to see what those problems actually look like with production data at your volume — not just solve toy versions of them."',
            note: 'Technology-specific + scale-specific. Shows both direction and self-awareness about learning limits.',
          },
          {
            label: 'Fresher Honest Answer',
            persona: 'No specific product familiarity but genuine interest',
            text: '"Honestly, I applied to several companies at the start. But as I researched more, yours became my first choice for a specific reason: your graduate program structure. Most companies hire freshers into a team and hope for the best. Your program has a structured 6-month rotation and an assigned mentor. For someone starting out, that structure is the difference between learning fast and being thrown into the deep end without a lifeboat. That investment in new hires is what made me put this interview first."',
            note: 'Honest differentiation — speaks directly to program structure. Works if it\'s true.',
          },
        ],
      },
    ],
  },

  career_goals: {
    title: 'Short & Long Term Goals',
    why: '"Where do you see yourself in 5 years?" tests two things: whether you have direction (not just a job need) and whether your direction is compatible with what they can offer. The answer needs to be ambitious but realistic, personal but relevant.',

    concepts: [
      {
        name: 'What Interviewers Are Actually Checking',
        body: `They\'re NOT checking if your prediction is accurate.
They\'re checking:
  1. Do you have direction — or are you just floating?
  2. Is your direction compatible with a long tenure at this company?
  3. Are you self-aware about what it takes to get where you want to go?

The worst answers:
  "In your CEO\'s chair" — joke that always falls flat
  "I want to start my own company in 2 years" — signals you\'re leaving
  "I don\'t know" — signals no direction

The best answers connect your goal to growth THIS company can provide.`,
      },
      {
        name: 'Short vs Long Term Goals',
        body: `Short term (1–2 years):
  - Master the core stack and tools of your role
  - Deliver on real projects, not just support tasks
  - Earn ownership of at least one feature or module
  - Build strong relationships with experienced engineers

Long term (3–5 years):
  - Technical leadership: own a system, review others\' work, mentor juniors
  - Specialization: become the go-to person in a specific domain
  - Broad contribution: cross-team impact, architecture decisions

Frame long-term in terms of WHAT you want to be expert in — not job title.`,
      },
    ],

    formulas: [
      { label: 'Short-term frame',    formula: '1–2 years: deep skills + project ownership + context' },
      { label: 'Long-term frame',     formula: '3–5 years: leadership or specialization in [specific domain]' },
      { label: 'Avoid',               formula: 'Timeline for promotion / "own startup" / "I don\'t know"' },
      { label: 'Best closer',         formula: 'Tie the goal to what THIS company specifically can give you' },
    ],

    freqTypes: [
      {
        type: '"Where do you see yourself in 5 years?"',
        approach: 'Direction + growth + how this role enables it. No titles. No exit plans.',
        answers: [
          {
            label: 'Technical Specialization Path',
            persona: 'Backend / systems engineering focus',
            text: '"In the short term — first 1–2 years — I want to go deep on backend systems. I want to understand not just the what but the why: why certain database designs scale and others don\'t, why certain API patterns hold up under load. In 5 years, I want to be someone who owns a core system — not just contributes to it — and can make architecture decisions with real confidence. I don\'t have a specific title in mind. I care about depth. This role gives me the right starting point for that journey."',
            note: 'Direction-led, depth-focused, no premature title ambition.',
          },
          {
            label: 'Full-Stack to Technical Lead Path',
            persona: 'Product-minded developer',
            text: '"Short term, I want to build real things and own the end-to-end quality — not just the feature, but the test coverage, the documentation, the monitoring. In 5 years, I want to grow into technical leadership — where I\'m not just writing code but helping a small team do better work. I\'ve seen in my own project experience that the biggest leverage isn\'t in writing faster — it\'s in helping the team move in the same direction. I want to develop that instinct in a real environment."',
            note: 'Natural leadership aspiration grounded in a real observation.',
          },
          {
            label: 'Domain Specialization (Data/ML)',
            persona: 'ML or data engineering focus',
            text: '"In the next 2 years, I want to ship production ML models — not just build them in notebooks. I want to understand the full lifecycle: data pipelines, training infrastructure, deployment, monitoring. In 5 years, I want to be someone who can design a data platform from scratch for a product team — not just run experiments. This role gives me exposure to production-scale data infrastructure early, which is exactly what I can\'t get from academic projects."',
            note: 'Clear technical direction with production-awareness — strong for data roles.',
          },
          {
            label: 'Honest Freshman Answer',
            persona: 'Not fully sure but direction-aware',
            text: '"I won\'t pretend I have a precise 5-year roadmap — I think anyone who does is either unusually certain or not being honest. What I know is my direction: I want to get increasingly good at building software systems that work reliably at scale. Whether that looks like technical lead, staff engineer, or a specialist role — I\'d rather let the work guide that than set a title in stone today. What I can say is that I want to still be here in 5 years, having grown in the direction this company can offer."',
            note: 'Honest + direction-clear. The "I want to still be here" close is a strong retention signal.',
          },
        ],
      },
    ],
  },

  relocation_flexibility: {
    title: 'Relocation & Shift Flexibility',
    why: 'Service companies like TCS, Infosys, and Wipro specifically ask about relocation and shift preferences because they have pan-India and global operations. Refusal or hesitation here can be a disqualifier for certain roles.',

    concepts: [
      {
        name: 'What "Flexibility" Questions Are Really Asking',
        body: `They are filtering for:
  1. Geographic flexibility — can we place you in Pune, Hyderabad, or a client site in the US?
  2. Shift flexibility — can you work night shifts for US/UK clients? (common in service companies)
  3. Notice period — if you have another offer, when can you actually start?

If you are flexible: say so clearly, directly, and immediately. No conditions.
If you are genuinely not flexible: be honest but frame it constructively.
Never lie — discovering a lie at the offer stage creates worse problems.`,
      },
    ],

    formulas: [
      { label: 'If flexible',         formula: 'Clear yes + no conditions needed' },
      { label: 'If not fully flexible', formula: 'Honest + reason + forward window ("open in X months")' },
      { label: 'Worst answer',        formula: '"Depends on the salary / location" — negotiating before the offer' },
    ],

    freqTypes: [
      {
        type: '"Are you willing to relocate and work in shifts?"',
        approach: 'Direct, clear, no conditions if flexible.',
        answers: [
          {
            label: 'Fully Flexible',
            persona: 'No constraints, open to everything',
            text: '"Yes, completely flexible. I\'m open to relocating to any of your offices — Chennai, Pune, Bangalore, or overseas if it comes to that. Shift work isn\'t an issue either; I understand that client-facing roles often mean US or UK hours. I\'d rather have interesting work in an inconvenient city than boring work in a convenient one."',
            note: 'Clear, confident, no conditions. The last sentence adds personality.',
          },
          {
            label: 'Mostly Flexible (Family Constraint)',
            persona: 'Can\'t go immediately but will be open later',
            text: '"For the first 6 months, I\'d prefer to stay in Chennai for a family reason I won\'t go into detail on — it\'s temporary. After that, I\'m completely open to relocation anywhere you need me, including international. I wanted to be upfront about that rather than agree now and create a problem later."',
            note: 'Honest, forward-looking, avoids oversharing. Professionals respect this.',
          },
          {
            label: 'Shifts Flexible, Location Preference',
            persona: 'Willing on shifts, mild location preference',
            text: '"Shifts — yes, fully flexible, I\'m a night person anyway. On relocation: I have a slight preference to stay in the south for personal reasons, but I won\'t let that be a constraint if the role requires me somewhere else. If you end up needing to place me elsewhere, I\'d want to know as early as possible so I can plan — that\'s all I\'d ask."',
            note: 'Expresses preference without making it a hard condition. Professional framing.',
          },
        ],
      },
    ],
  },

  salary_closing: {
    title: 'Salary, Notice & Closing',
    why: 'The closing phase of an HR interview — salary, notice period, and your questions for the interviewer — is where many candidates lose offers they\'ve already earned by either being too aggressive, too passive, or asking no questions. This section is also your last chance to leave a strong impression.',

    concepts: [
      {
        name: 'Salary Expectations — The Strategy',
        body: `For freshers: The package is usually fixed (especially in service companies).
  Best answer: "I\'ve researched the market rate for this role in [city] — it\'s around [X].
               I\'m open to what you\'ve budgeted, and I\'d want to understand the full
               compensation including performance review timeline."

For lateral / experienced:
  Never be the first to give a number if possible.
  Ask: "What is the budgeted range for this role?"
  If they insist: give a range (not a point) based on market research.
  The floor of your range should be your actual minimum.

Research sources: Glassdoor, AmbitionBox, LinkedIn Salary, Levels.fyi (for tech).`,
      },
      {
        name: 'Questions to Ask the Interviewer',
        body: `This is your chance to demonstrate intelligence and genuine interest.
Never say "No, I have no questions." — signals low interest.

Excellent questions:
  "What does success look like in this role in the first 6 months?"
  "What does the onboarding process look like for new joiners?"
  "What do you enjoy most about working here?" (for HR interviewer)
  "What are the biggest technical challenges the team is facing right now?"
  "How does the team approach code reviews and technical mentorship?"

Questions to avoid:
  "How many leaves do I get?" (too early)
  "What\'s the promotion timeline?" (too transactional at this stage)
  "Why did the last person in this role leave?" (comes across as suspicious)`,
      },
    ],

    formulas: [
      { label: 'Salary strategy (fresher)',   formula: 'Market range + openness to budget + ask about growth' },
      { label: 'Questions to ask',            formula: 'Success metrics + team culture + growth path' },
      { label: 'Closing sentence',            formula: 'Restate interest + availability + thank them' },
    ],

    freqTypes: [
      {
        type: '"What are your salary expectations?"',
        approach: 'Research-based range. Flexible tone. Always ask about the full package.',
        answers: [
          {
            label: 'Research-Backed Fresher Answer',
            persona: 'Prepared, non-combative',
            text: '"Based on what I\'ve seen on AmbitionBox and Glassdoor for similar roles at your company and others in this space, the range seems to be around 4–6 LPA for freshers in this location. I\'m flexible within that range and more interested in the growth structure than the exact starting number. Can you tell me more about how compensation typically progresses in the first 2 years here?"',
            note: 'Research + flexibility + forward question. Shows market awareness without greed.',
          },
          {
            label: 'Service Company Fixed Package Answer',
            persona: 'TCS / Infosys / Wipro campus hire',
            text: '"I understand that the package for this role is likely standardized — I\'ve seen the CTC mentioned in the pre-placement talk. I\'m comfortable with that. What I\'d like to understand better is the performance review cycle and how variable pay works once I\'m in, if that\'s something you can share."',
            note: 'Smart for service companies — acknowledges the fixed package, pivots to growth discussion.',
          },
          {
            label: 'Negotiating Above Standard',
            persona: 'Candidate with competing offer or strong profile',
            text: '"I have another offer currently at [X] LPA. I\'m genuinely more interested in this role because of [specific reason]. If there\'s room to be competitive with that number, I\'d prefer to be here. If the package is fixed and can\'t be adjusted, I\'d still want to have the rest of this conversation — but I wanted to be transparent about where I stand."',
            note: 'Honest, non-confrontational leverage. Works only if the competing offer is real.',
          },
        ],
      },
      {
        type: '"Do you have any questions for us?"',
        approach: 'Always have 2 questions ready. One about role success, one about growth.',
        answers: [
          {
            label: 'Role-Focused Question',
            persona: 'Outcome-driven candidate',
            text: '"Yes — what does success look like in this role 6 months from now? I want to understand what the most important contribution I could make would be in the first half year — both to calibrate my onboarding and to make sure my priorities are right from day one."',
            note: 'Best question for any role. Shows you\'re already thinking about contributing.',
          },
          {
            label: 'Team Culture Question',
            persona: 'Culture-sensitive candidate',
            text: '"I\'d love to know what you personally enjoy most about working here — not the company line, but what actually makes you glad you\'re on this team day to day. The official narrative is helpful but real opinions are more useful when I\'m making a decision."',
            note: 'Bold but respectful. Most interviewers appreciate the honesty and enjoy answering it.',
          },
          {
            label: 'Learning & Growth Question',
            persona: 'Fresher focused on growth',
            text: '"For someone joining fresh at my level, what\'s the biggest variable in how fast someone grows here — is it who you work with, the projects you get, the effort you put in, or something else? I\'m trying to understand what I can control versus what depends on placement and luck."',
            note: 'Sophisticated and self-aware. Shows you\'ve thought about career seriously.',
          },
        ],
      },
    ],
  },

};