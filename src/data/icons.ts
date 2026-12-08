import fs from 'node:fs';
import { siClaude, siPerplexity } from 'simple-icons';

/** Lucide icon (ISC licence), inlined at build time. */
export function lucide(name: string, size = 20) {
  const svg = fs.readFileSync(`node_modules/lucide-static/icons/${name}.svg`, 'utf8');
  return svg.replace(/<!--[\s\S]*?-->/g, '').replace(/width="\d+"/, `width="${size}"`).replace(/height="\d+"/, `height="${size}"`)
    .replace('<svg', '<svg aria-hidden="true" focusable="false"').trim();
}
/** Brand mark from Simple Icons (CC0), drawn in currentColor. */
const brand = (path: string, size: number) =>
  `<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" width="${size}" height="${size}"><path fill="currentColor" d="${path}"/></svg>`;
export const ICONS = {
  claude: (s = 16) => brand(siClaude.path, s),
  perplexity: (s = 16) => brand(siPerplexity.path, s),
  // OpenAI's mark isn't in Simple Icons (removed at OpenAI's request), so ChatGPT gets a neutral chat icon.
  chatgpt: (s = 16) => lucide('message-circle', s),
  copy: (s = 16) => lucide('clipboard-copy', s),
};
