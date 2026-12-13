import w1 from './world1.js';
import w2 from './world2.js';
import w3 from './world3.js';
import w4 from './world4.js';
import w5 from './world5.js';
import w6 from './world6.js';
import w7 from './world7.js';
import w8 from './world8.js';
import w9 from './world9.js';
import p1 from './project1.js';
import p2 from './project2.js';
import p3 from './project3.js';
import p4 from './project4.js';
import p5 from './project5.js';
import p6 from './project6.js';
import p7 from './project7.js';
import p8 from './project8.js';
import p9 from './project9.js';
import { TRICKS } from './tricks.js';

export const WORLDS = [w1, w2, w3, w4, w5, w6, w7, w8, w9];
export const PROJECTS = [p1, p2, p3, p4, p5, p6, p7, p8, p9];

// Each world's last lesson ends with a bonus step teaching its new pet trick.
for (const w of WORLDS) {
  const t = TRICKS.find(x => x.world === w.id);
  const last = w.lessons[w.lessons.length - 1];
  if (t && !last.steps.includes(t.step)) last.steps.push(t.step);
  w.trick = t ? t.name : undefined;
}

// Shown on the map as "coming soon" so the path ahead is visible.
export const COMING_SOON = [
  { title: 'Class Castle', emoji: '🏰', blurb: 'Design your own types of things with classes.' },
  { title: 'Automation Alley', emoji: '🤖', blurb: 'Dates, folders and tasks that run themselves.' },
];
