export const tools = [
  [
    'experience-finder',
    'Playstyle Finder',
    'Play',
    'Choose a game by group size, mood, input device and available time.',
  ],
  [
    'game-comparison',
    'Game Comparison',
    'Play',
    'Compare two games, time a trial and record what worked on your device.',
  ],
  [
    'session-studio',
    'Squad Session Studio',
    'Play',
    'Vote on a shared screen, plan two rounds and run a break timer.',
  ],
  ['robux-budget', 'Robux Spending Planner', 'Play', 'Check your cart against savings and a monthly limit.'],
  [
    'avatar-budget',
    'Avatar Budget Builder',
    'Play',
    'Compare two outfits, reuse owned pieces and price the difference.',
  ],
  [
    'scam-simulator',
    'Scam Simulator',
    'Safety',
    'Make the next move in fifteen fictional situations and see what each choice risks.',
  ],
  [
    'offer-check',
    'Offer Red-Flag Check',
    'Safety',
    'Review warning signs and get a response plan for what you have already done.',
  ],
  [
    'account-recovery-checklist',
    'Roblox Account Recovery Checklist',
    'Safety',
    'Choose steps for a shared code, suspicious session or lost login.',
  ],
  [
    'report-helper',
    'Roblox Report Helper',
    'Safety',
    'Pick a reporting route and outline a factual incident report.',
  ],
  [
    'visibility-planner',
    'Roblox Visibility Planner',
    'Safety',
    'Find the controls for activity, online presence and unwanted contact.',
  ],
  [
    'studio-lab',
    'Studio Learning Lab',
    'Build',
    'Follow a Luau lesson and predict the outcome before checking your work.',
  ],
  [
    'game-idea-generator',
    'Game Idea Generator',
    'Build',
    'Combine a setting, mechanic and constraint into a playable first draft.',
  ],
  [
    'obby-planner',
    'Obby Planner',
    'Build',
    'Edit a 3D course sketch and balance retries, checkpoints and difficulty.',
  ],
  [
    'launch-checklist',
    'Launch Checklist',
    'Build',
    'Check release priorities and export a progress report with open issues.',
  ],
] as const;
export const sections = [
  {
    slug: 'game-reviews',
    title: 'Game Reviews',
    headline: 'What will your group do first?',
    description:
      'Compare the actions described on ten Roblox game pages. Our reviews pair each listing with a small challenge you can try. They are based on published descriptions. We label gameplay measurements separately.',
    categories: ['Reviews'],
    picks: ['game-comparison', 'experience-finder', 'session-studio'],
  },
  {
    slug: 'safety',
    title: 'Safety Center',
    headline: 'Someone sent you an offer.',
    description:
      'Start with what happened. Practice with fictional messages, check a request without pasting it, or secure an account if you have already shared something.',
    categories: ['Safety', 'Families'],
    picks: [
      'offer-check',
      'account-recovery-checklist',
      'scam-simulator',
      'report-helper',
      'visibility-planner',
      'robux-budget',
    ],
  },
  {
    slug: 'academy',
    title: 'Developer Academy',
    headline: 'Build a playable first room.',
    description:
      'Start with a Luau exercise, sketch a route, then check the first minute of play. Use the release checklist when someone else can finish the route without your help.',
    categories: ['Development', 'Design', 'Publishing'],
    picks: ['studio-lab', 'game-idea-generator', 'obby-planner', 'launch-checklist'],
  },
  {
    slug: 'experiments',
    title: 'Experiments & Research',
    headline: 'Change one thing. Measure the result.',
    description:
      'Repeat our simulations, inspect the assumptions and use the worksheets to collect your own observations. A model can narrow down the next test. Only a play session tells you what happened in the game.',
    categories: ['Experiments'],
    picks: ['obby-planner', 'game-comparison', 'robux-budget'],
  },
];
