import w1 from './world1.js';
import w2 from './world2.js';
import w3 from './world3.js';
import w4 from './world4.js';
import w5 from './world5.js';

export const WORLDS = [w1, w2, w3, w4, w5];

// Shown on the map as "coming soon" so the path ahead is visible.
export const COMING_SOON = [
  { title: 'Function Forest', emoji: '🌳', blurb: 'Make your own commands with def.' },
  { title: 'Dictionary Docks', emoji: '⚓', blurb: 'Look things up by name, like a contacts list.' },
  { title: 'File Factory', emoji: '🏭', blurb: 'Read and write files, CSVs and reports.' },
  { title: 'Data Dunes', emoji: '📊', blurb: 'Crunch numbers and find patterns in data.' },
];
