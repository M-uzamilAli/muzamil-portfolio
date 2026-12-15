/* Problems I've solved — the one list both the home page row and problem.html read.
   Order matters: first entry = first problem in the journey, last = latest.
   To add a problem, add one object at the end. Its detail page is problem.html?id=<id>.
   Any detail field left out shows as a TODO placeholder on the detail page. */
const PROBLEMS = [
  {
    id: 'safe-action-summaries',
    title: 'Safe Action Summaries Without Exposing Data',
    problem: "Approvers need to know what a workflow action will do, but the payload holds private data that policy doesn't allow sending to an AI.",
    solution: 'A rule-based engine that reads the payload locally and writes a safe summary from its shape (counts, attachments, inside/outside company) using a template per action type.',
    tags: ['Security', 'AI'],
    detail: {
      problem: [
        'Some workflow actions, like sending an email or posting a message, wait for a person to approve them before they run. That person needs to understand what the action will do before saying yes.',
        "The details live in the action's payload, and the payload holds private data. Policy doesn't allow sending that data to an AI, so an AI-written summary was off the table."
      ],
      options: [
        { name: 'AI summary', note: 'Easy, but exposes raw data.' },
        { name: 'Show nothing', note: 'Safe, but the approver has to guess.' },
        { name: 'Rule-based engine', note: 'Safe and still informative.', chosen: true }
      ],
      why: [
        'The AI summary broke the one rule that could not bend: private data must not be sent to an AI. Showing nothing kept the data safe, but an approver who has to guess is not really approving anything.',
        "The rule-based engine meets both needs. It describes the payload's shape, not its content, so the approver gets enough to decide and the data stays where it is."
      ],
      solution: [
        "The engine reads the payload locally and looks only at its shape: how many recipients, how many attachments, and whether anyone is outside the company.",
        'Each action type (Gmail send, Slack post, and so on) has its own sentence template. Risk tags sit next to the sentence. An action type with no template gets a safe fallback sentence.'
      ],
      examples: [
        { input: 'Gmail send · 12 internal recipients · 2 attachments', output: 'Send email to 10+ with 2 attachments', flags: ['bulk email'] },
        { input: 'Gmail send · 1 external recipient', output: 'Send email to 1', flags: ['outside company'] },
        { input: 'An action type with no template', output: 'TODO: the exact fallback sentence', flags: [] }
      ],
      impact: [
        'Private data never reaches an AI.',
        'The same input always gives the same summary.',
        'Fast and free.',
        'Tags show the risk at a glance.'
      ],
      learned: [
        'Not every problem needs AI. Simple rules can be the safer choice.'
      ]
    }
  }
];
