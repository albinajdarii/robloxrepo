export const checklistGroups = [
  { id: 'first-session', title: 'The first session', items: [
    { id: 'objective', text: 'A new player can tell what the experience is about and what to do first.' },
    { id: 'controls', text: 'Controls and prompts are understandable without a creator explaining them.' },
    { id: 'recovery', text: 'The player has a clear way to recover from the most likely mistake.' },
    { id: 'ending', text: 'The end of the intended first session gives a clear next step.' }
  ]},
  { id: 'gameplay', title: 'The route and systems', items: [
    { id: 'route', text: 'The intended route has been played from its entry point to its finish.' },
    { id: 'checkpoints', text: 'Checkpoint placement and restart behavior have been reviewed.' },
    { id: 'server-rules', text: 'Important shared state is checked on the server, not trusted from the client.' },
    { id: 'errors', text: 'Invalid or repeated requests do not grant unintended currency, items, damage or progress.' }
  ]},
  { id: 'devices', title: 'Devices and presentation', items: [
    { id: 'screen-size', text: 'The experience has been reviewed at more than one screen size.' },
    { id: 'touch', text: 'Touch controls and buttons are usable on the device types you intend to support.' },
    { id: 'contrast', text: 'Important paths, prompts and hazards remain distinguishable from the background.' },
    { id: 'listing', text: 'The title, description, icon and screenshots describe the same experience.' }
  ]},
  { id: 'release', title: 'Safety and follow-up', items: [
    { id: 'credentials', text: 'No screen, reward, or form asks players for passwords or security codes.' },
    { id: 'assets', text: 'Used art, audio and other assets are original or cleared for this use.' },
    { id: 'notes', text: 'The update note describes what actually changed in this build.' },
    { id: 'monitor', text: 'Someone knows what to review after launch and how to respond to a serious issue.' }
  ]}
];
