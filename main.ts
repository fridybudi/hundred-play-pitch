// hundred-play-pitch: a four-line pitch for an original game built to be replayed.
import { mkdirSync, writeFileSync } from 'node:fs';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const pitch = [
  'Name: Last Lighthouse Shift',
  'Hook: You keep a lighthouse lit by rearranging the coastline, and every ship you save comes back as a rock.',
  "Core loop: In 30 seconds, drag three breakwaters to bend the current, flash the lamp to steer one ship home, then watch its wake redraw tomorrow's shore.",
  'Why replay: Each rescued ship becomes a permanent obstacle and a new shortcut, so your best routes slowly build the maze that beats you; daily tides and cargo change which sacrifices pay.',
].join('\n');

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, `${pitch}\n`, 'utf8');
console.log(`hundred-play-pitch: entry.txt written (${pitch.length}/800 characters)`);
