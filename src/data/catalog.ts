export const tools = [
  [
    'experience-finder',
    'Playstyle Quiz',
    'Play',
    'Choose a game by group size, mood, input device and available time.',
  ],
  [
    'game-comparison',
    'Compare Roblox Games',
    'Play',
    'Compare two games, time a trial and record what worked on your device.',
  ],
  [
    'session-studio',
    'Game Night Planner',
    'Play',
    'Vote on a shared screen, plan two rounds and run a break timer.',
  ],
  ['robux-budget', 'Robux Budget Calculator', 'Play', 'Check your cart against savings and a monthly limit.'],
  [
    'avatar-budget',
    'Avatar Cost Calculator',
    'Play',
    'Compare two outfits, reuse owned pieces and price the difference.',
  ],
  [
    'scam-simulator',
    'Roblox Scam Quiz',
    'Safety',
    'Make the next move in fifteen fictional situations and see what each choice risks.',
  ],
  [
    'offer-check',
    'Roblox Scam Checklist',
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
    'Luau Practice Quiz',
    'Build',
    'Follow a Luau lesson and predict the outcome before checking your work.',
  ],
  [
    'game-idea-generator',
    'Roblox Game Idea Generator',
    'Build',
    'Combine a setting, mechanic and constraint into a playable first draft.',
  ],
  [
    'obby-planner',
    '3D Obby Planner',
    'Build',
    'Edit a 3D course sketch and balance retries, checkpoints and difficulty.',
  ],
  [
    'launch-checklist',
    'Game Launch Checklist',
    'Build',
    'Check release priorities and export a progress report with open issues.',
  ],
] as const;
export const sections = [
  {
    slug: 'game-reviews',
    title: 'Game Reviews',
    headline: 'Roblox Game Reviews and Comparisons',
    description:
      'Compare ten Roblox games by their first challenge, group activity and controls. Our picks use creators’ descriptions and include a task you can try.',
    categories: ['Reviews'],
    picks: ['game-comparison', 'experience-finder', 'session-studio'],
  },
  {
    slug: 'safety',
    title: 'Safety Center',
    headline: 'Roblox Safety and Account Help',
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
    headline: 'Roblox Studio Tutorials and Tools',
    description:
      'Start with a Luau exercise, sketch a route, then check the first minute of play. Use the release checklist when someone else can finish the route without your help.',
    categories: ['Development', 'Design', 'Publishing'],
    picks: ['studio-lab', 'game-idea-generator', 'obby-planner', 'launch-checklist'],
  },
  {
    slug: 'experiments',
    title: 'Experiments & Research',
    headline: 'Roblox Experiments and Playtests',
    description:
      'Explore Roblox checkpoint layouts and game recommendations. Repeat our calculations or use a worksheet to record your own playtests.',
    categories: ['Experiments'],
    picks: ['obby-planner', 'game-comparison', 'robux-budget'],
  },
];
