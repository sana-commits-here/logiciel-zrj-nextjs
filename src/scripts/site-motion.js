/* "Chaos to clarity" motion for every page except home (home-motion.js).
 *
 * All pages: the page hero resolves from a grid of cells (and breaks back up
 * as you scroll past), labels decode, headings are revealed by a scan line,
 * photos assemble from tiles, and cards show layout guides under the cursor.
 *
 * Per page, groups of items lock into order as you scroll:
 *   About     pillars, mission/vision, values
 *   Services  problem struck out -> solution locks in; approach steps
 *   Projects  feature lists, objectives
 *   FAQ       questions (and a scan line reads each answer as it opens)
 *   Insights  article cards dealt from a stack
 *   Contact   contact lines, office cards
 */
import {
  reduce, scanHeadings, scrambleLabels, guides, snap, mosaic, deal, pageHero, problemSolution, refreshOnLoad,
} from './motion-core.js';

if (!reduce) {
  pageHero();
  scanHeadings('main h2');
  scrambleLabels('main .eyebrow, main .step-num, main .value-num');
  mosaic();
  guides();
  problemSolution();
  snap([
    { parent: '.pillars', items: ':scope > li' },
    { parent: '.mv-grid', items: '.mv-item' },
    { parent: '.values-list', items: ':scope > li' },
    { parent: '.approach', items: '.approach-step' },
    { parent: '.feature-list', items: ':scope > li' },
    { parent: '.faq-list', items: '.faq-item' },
    { parent: '.contact-lines', items: ':scope > li' },
    { parent: '.loc-grid', items: '.loc-card' },
  ]);
  deal('.insight-grid', '.insight-card');
  refreshOnLoad();
}
