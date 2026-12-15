/* Problems I've solved — the one list the home page row and its story pop-up read.
   To add a problem, add one object. Cards are shown in `order`. Clicking a card opens
   its full story in a pop-up; index.html#problem-<slug> links straight to it.
   Text fields take a string, or a list of strings for several paragraphs.
   options: [{ label, note, chosen }] — note is optional, chosen marks the one picked.
   links (optional): { caseStudy, github } — shown at the foot of the pop-up.
   Any field left as '' or [] is simply not shown. */
const PROBLEMS = [
  {
    order: 1,
    slug: 'safe-approval-summaries',
    title: 'Safe Action Summaries Without Exposing Data',
    tags: ['Security', 'AI'],
    oneLineProblem: "Approvers need to know what a workflow action will do, but the payload holds private data that company policy doesn't allow sending to an AI.",
    oneLineSolution: 'A rule-based engine that reads the payload locally and writes a safe summary from its shape (counts, attachments, inside or outside the company), using one sentence template per action type.',
    problem: 'In a workflow automation platform, actions like "send an email" or "post to Slack" carry private data. On the Approvals page, a user needs to understand what an action will do before reading the data, but the payload cannot be sent to an AI model because of company policy.',
    options: [
      { label: 'AI-generated summary', note: 'Easy, but exposes raw data to a model.' },
      { label: 'Show nothing', note: 'Safe, but the approver is left guessing.' },
      { label: 'Rule-based summary engine', note: 'Safe and still informative.', chosen: true }
    ],
    whyIChoseThis: '',
    solution: [
      'The engine reads the payload and only extracts its shape, never its content: how many recipients, whether there are attachments, and whether the recipients are inside or outside the company domain.',
      'Each action type (for example Gmail send, Slack message) has its own sentence template, and the engine fills in the slots.',
      'Example (made-up): Gmail, 12 recipients inside the company, 2 attachments → "Send email to 10+ with 2 attachments" with tag "bulk email". Gmail, 1 recipient outside the company → tags "outside company".'
    ],
    impact: 'Private data never reaches an AI. The same input always gives the same summary. No model call is needed per summary. Tags like "bulk email" and "outside company" show risk at a glance.',
    whatILearned: 'Not every problem needs AI. When the data is private, simple rules that read only the shape of a payload can be safer, faster and more predictable than a model, and they never expose anything.'
  },
  {
    order: 2,
    slug: 'oauth-redis-multi-pod',
    title: 'Fixing Login Failures Across Multiple Servers',
    tags: ['Backend', 'Distributed Systems', 'Security'],
    oneLineProblem: 'OAuth login kept failing because each server kept the login state in its own memory, but the callback could land on any server.',
    oneLineSolution: 'Moved the OAuth state into Redis so every server reads the same shared state.',
    problem: 'Login (OAuth) was failing in a way that looked random. In the logs I saw the callback request coming back, but it reached a different pod than the one that started the login. That pod had no copy of the state, so the request was dropped with an error.',
    options: [
      { label: 'Store the state on every pod, so whichever pod gets the callback can resolve it.', note: '' },
      { label: 'Change the load balancer so the callback goes back to the same pod that started the login.', note: '' },
      { label: 'Keep the state in one shared store that all pods use.', note: '', chosen: true }
    ],
    whyIChoseThis: 'Redis provides shared storage, so it becomes the single source of truth. It connects all the pods, and it does not matter which one receives the callback.',
    solution: "State moved from a single server's memory to Redis. Every pod reads the same state, so a callback resolves correctly wherever it lands.",
    impact: 'OAuth authentication works across load-balanced replicas.',
    whatILearned: "In a distributed environment, things don't follow one normal path like on a single machine. There are multiple copies, and a callback can land anywhere, so anything that must be remembered needs a shared path that every copy can use. When there are several ways to fix it, I now compare them by asking where the single source of truth should live."
  },
  {
    order: 3,
    slug: 'tulip-erp-bulk-dispatch',
    title: 'Making Bulk Dispatch Fast and All-or-Nothing',
    tags: ['Backend', 'Database', 'UX'],
    oneLineProblem: 'A small water plant with about 60 account-based customers prepared its daily dispatch entry by entry (~20 minutes), and a batch saved only halfway could leave the data wrong.',
    oneLineSolution: 'A register-style dispatch screen that lists the regular customers with pricing and bottle counts already filled in, where each can be added or dropped, and the whole batch is saved all-or-nothing.',
    problem: "The plant is a small shop with around 60 account-based customers, and most of them have regular entries every day. Preparing dispatch meant creating those entries by hand, which took about 20 minutes. If a bulk save stopped halfway, some entries existed and some didn't, so the data became inconsistent, and preparing the next batch on top of it made it worse.",
    options: [
      { label: 'Create each entry one by one (the old way).', note: '' },
      { label: 'A register-like list of regular customers, each added or dropped, then submitted together.', note: '', chosen: true }
    ],
    whyIChoseThis: 'The customers are regular and their pricing and quantity are already stored, so the system can prepare the list itself. A register-like view was the easiest way for the plant to write things down, and the fastest to skim. The batch also had to be saved completely or not at all, because a half-saved batch corrupts the data.',
    solution: 'A daily dispatch module that shows the regular customers as a register-style list with pricing and bottle counts filled in. The user adds or drops each entry, then submits everything in one go. Saving uses PostgreSQL stored procedures and atomic transactions, so the batch is either fully saved or fully rejected.',
    impact: 'Dispatch preparation went from about 20 minutes to under 5 minutes, and partially saved batches no longer corrupt the data. The system is used daily by the plant.',
    whatILearned: [
      'Sometimes the best fix is in how the person works, not just in the code. A register-style list matched how the plant already wrote things down, so it was both the easiest way to enter data and the fastest to skim.',
      'I also learned that bulk work needs to be all-or-nothing: a half-saved batch is worse than a failed one, because the next batch builds on top of wrong data.'
    ],
    links: {
      caseStudy: 'tulip-erp.html',
      github: 'https://github.com/M-uzamilAli/WATER_PLANT_FULL_STACK_APP'
    }
  },
  {
    order: 4,
    slug: 'document-triage',
    title: 'From 45 Minutes to 30 Seconds: Document Triage',
    tags: ['AI', 'Automation'],
    oneLineProblem: 'Reading long documents to find tasks and deadlines took about 45 minutes.',
    oneLineSolution: 'A pipeline where long documents go in and a structured summary with tasks and deadlines goes out to Sheets, Discord or email.',
    problem: '',
    options: [],
    whyIChoseThis: '',
    solution: 'A Python backend using the OpenAI API with structured JSON output, and n8n webhooks to deliver the results to Sheets, Discord or email. This was a team project and I built the backend.',
    impact: 'Document triage went from about 45 minutes to under 30 seconds.',
    whatILearned: 'Asking the model for structured output instead of free text turns an AI answer into something other tools can use directly, like Sheets, Discord or email.',
    links: {
      github: 'https://github.com/M-uzamilAli/AI-Smart-Distiller'
    }
  },
  {
    order: 5,
    slug: 'skimpeek',
    title: 'One Glance, Not Ten Tabs: Building SkimPeek',
    tags: ['Desktop', 'Productivity'],
    oneLineProblem: 'My daily tasks lived in scattered places (a messy sticky note, ClickUp, GitHub pull requests), and checking them meant opening tabs and losing focus.',
    oneLineSolution: 'A small always-on-top desktop widget that shows what is overdue, what is due today, and who is waiting on me, in one window.',
    problem: [
      'Every morning I wrote what I needed to chase on a desktop sticky note, and within a day it became an unreadable pile with no order or deadlines.',
      'The things that really drove my day lived in ClickUp and in pull requests and review comments on GitHub, so checking them meant opening tabs and losing focus.'
    ],
    options: [
      { label: 'Full task manager', note: "Built for planning sprints, but I didn't want to manage tasks, I wanted to glance and know what's next." },
      { label: 'Plain sticky note', note: 'Simple, but it turned into a pile with no deadlines.' },
      { label: 'A small widget that pulls everything into one view', note: '', chosen: true }
    ],
    whyIChoseThis: 'I wanted one look to tell me what is overdue, what is due today, and whether anyone is waiting on me, so the app stays small on purpose.',
    solution: [
      'Tasks sort themselves into Overdue, Today, This week and Later. Quick add takes two seconds with a real deadline. Pull requests are grouped by who acts next (Needs you, Ready to merge, Waiting on others). ClickUp and Google Classroom are optional connections. Focus mode shows one task at a time.',
      "Tasks and settings stay only on the user's PC, tokens are encrypted with Windows' own protection, and the only thing it ever changes in other services is marking a GitHub comment as read."
    ],
    impact: 'One window instead of switching between tabs, using about 130 MB of memory. Shipped as a free Windows installer.',
    whatILearned: [
      'A small tool is a set of decisions about what to leave out. I did not want to manage tasks, I wanted to glance and know what\'s next, so every feature had to serve that one look.',
      "Keeping data on the user's own PC and encrypting tokens also taught me to treat privacy as a design choice from the start, not an add-on."
    ],
    links: {
      github: 'https://github.com/M-uzamilAli/SkimPeek'
    }
  }
];
