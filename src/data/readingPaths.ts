import type { tools } from './catalog';

type ReadingPath = [tool: (typeof tools)[number][0], firstGuide: string, secondGuide: string];

// Keep the suggested tool and reading pair tied to the next decision in each article.
export const readingPaths: Record<string, ReadingPath> = {
  'a-publishing-review-before-launch': [
    'launch-checklist',
    'playtests-that-give-useful-notes',
    'write-update-notes-players-can-use',
  ],
  'avatar-tradeoffs': ['avatar-budget', 'two-budget-limits', 'pause-before-buying-a-roblox-item'],
  'check-a-roblox-account-security-message': ['offer-check', 'quick-login-decision', 'common-roblox-scams'],
  'choose-a-roblox-experience-for-your-group': [
    'experience-finder',
    'plan-a-roblox-session-with-friends',
    'roblox-play-styles',
  ],
  'clicked-a-suspicious-roblox-link': [
    'account-recovery-checklist',
    'quick-login-decision',
    'report-or-block-someone-on-roblox',
  ],
  'common-roblox-scams': ['scam-simulator', 'spot-a-fake-free-robux-offer', 'fifteen-message-drills'],
  'design-an-obby-difficulty-curve': ['obby-planner', 'five-obby-curves', 'one-day-obby'],
  'fifteen-message-drills': [
    'scam-simulator',
    'common-roblox-scams',
    'when-a-friend-sends-a-strange-roblox-message',
  ],
  'finder-audit': ['experience-finder', 'roblox-play-styles', 'mobile-versus-pc'],
  'five-obby-curves': ['obby-planner', 'design-an-obby-difficulty-curve', 'playtests-that-give-useful-notes'],
  'hide-or-deliver': ['game-comparison', 'roblox-games-when-bored', 'plan-a-roblox-session-with-friends'],
  'keep-server-decisions-on-the-server': ['studio-lab', 'luau-gate', 'two-client-test'],
  'luau-gate': ['studio-lab', 'two-client-test', 'keep-server-decisions-on-the-server'],
  'mobile-versus-pc': ['game-comparison', 'ten-game-laptop-test', 'read-the-hazard'],
  'one-day-obby': [
    'game-idea-generator',
    'design-an-obby-difficulty-curve',
    'a-publishing-review-before-launch',
  ],
  'park-or-boat': ['game-comparison', 'hide-or-deliver', 'roblox-play-styles'],
  'pause-before-buying-a-roblox-item': [
    'robux-budget',
    'two-budget-limits',
    'set-up-roblox-parental-controls-together',
  ],
  'plan-a-roblox-session-with-friends': [
    'session-studio',
    'choose-a-roblox-experience-for-your-group',
    'tower-or-minigames',
  ],
  'playtests-that-give-useful-notes': [
    'launch-checklist',
    'mobile-versus-pc',
    'write-update-notes-players-can-use',
  ],
  'quick-login-decision': [
    'account-recovery-checklist',
    'check-a-roblox-account-security-message',
    'clicked-a-suspicious-roblox-link',
  ],
  'read-the-hazard': ['game-comparison', 'mobile-versus-pc', 'ten-game-laptop-test'],
  'report-or-block-someone-on-roblox': [
    'report-helper',
    'when-a-friend-sends-a-strange-roblox-message',
    'set-up-roblox-parental-controls-together',
  ],
  'roblox-games-when-bored': ['experience-finder', 'tower-or-minigames', 'park-or-boat'],
  'roblox-play-styles': ['experience-finder', 'finder-audit', 'roblox-games-when-bored'],
  'set-up-roblox-parental-controls-together': [
    'visibility-planner',
    'understand-roblox-content-maturity-labels',
    'fifteen-message-drills',
  ],
  'spot-a-fake-free-robux-offer': ['offer-check', 'common-roblox-scams', 'clicked-a-suspicious-roblox-link'],
  'ten-game-laptop-test': ['game-comparison', 'mobile-versus-pc', 'tower-or-minigames'],
  'tower-or-minigames': ['game-comparison', 'read-the-hazard', 'roblox-games-when-bored'],
  'two-budget-limits': ['robux-budget', 'avatar-tradeoffs', 'pause-before-buying-a-roblox-item'],
  'two-client-test': [
    'studio-lab',
    'keep-server-decisions-on-the-server',
    'playtests-that-give-useful-notes',
  ],
  'two-player-puzzles': ['game-comparison', 'choose-a-roblox-experience-for-your-group', 'hide-or-deliver'],
  'understand-roblox-content-maturity-labels': [
    'visibility-planner',
    'set-up-roblox-parental-controls-together',
    'choose-a-roblox-experience-for-your-group',
  ],
  'when-a-friend-sends-a-strange-roblox-message': [
    'report-helper',
    'check-a-roblox-account-security-message',
    'report-or-block-someone-on-roblox',
  ],
  'write-update-notes-players-can-use': [
    'launch-checklist',
    'a-publishing-review-before-launch',
    'playtests-that-give-useful-notes',
  ],
};
