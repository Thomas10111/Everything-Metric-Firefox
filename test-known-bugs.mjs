// Known bugs: each case is the correct output, so every case here fails until
// its bug is fixed. When a fix makes a case pass, move it to test.mjs.
//
// This file is not part of `npm test` (which `npm run sign` runs first), so a
// known bug does not block signing a release. Run it with:
//     npm run test:known-bugs
//
// Most cases come from a check of real web pages (Wikipedia, USGS, gov.uk,
// Car and Driver, recipe sites); the page is noted where it matters.
// Values are not rounded (useRounding false), as in test.mjs.

import { processTextBlock, replaceAll, resetBlockProcessing, setIncludeImproperSymbols } from './lib.js';

const NBSP = ' ';

/** Convert like the add-on with its default options, but without rounding
 *  @param {string} text - The text of one text node
 *  @return {string} - The converted text
 */
function convert(text) {
    // convertBracketed, includeImproperSymbols and includeQuotes on, as in the defaults
    return replaceAll(text, false, false, true, false, true, false, true, false, false, false, false, false, false, false);
}

/** Convert several text nodes in a row, as the content script does for one block
 *  @param {string[]} nodes - The text of each node
 *  @return {string} - The converted nodes, joined
 */
function convertNodes(nodes) {
    resetBlockProcessing();
    return nodes.map(n => processTextBlock(n, false, false, true, false, true, false, true, false, false, false, false, false, false, false)).join('');
}

/** @type {{ bug: string, text?: string, nodes?: string[], expected: string }[]} */
const cases = [
    // Temperature differences are converted as temperatures (weather.gov heat index, Serious Eats)
    { bug: 'temperature difference', text: 'by up to 15°F.', expected: `by up to 15°F (8${NBSP}°C)˜.` },
    { bug: 'temperature difference', text: 'in 25°F increments', expected: `in 25°F (14${NBSP}°C)˜ increments` },

    // Wrong numbers
    { bug: 'slash list read as a fraction', text: 'Passenger Volume, F/R: 53/46 ft³', expected: `Passenger Volume, F/R: 53/46 ft³ (1,500.8/1,302.58${NBSP}L)˜` },
    { bug: 'negative value in grams', text: 'a -5 lb change', expected: `a -5 lb (-2.27${NBSP}kg)˜ change` },
    { bug: 'comma decimal', text: 'Up to 7 3,5” harddrives', expected: `Up to 7 3,5” (8.89${NBSP}cm)˜ harddrives` },
    { bug: 'hyphen read as minus sign with \' and "', text: 'D-5\'.5"', expected: 'D-5\'.5"' },
    { bug: 'hyphen read as minus sign with \' and "', text: '14-16" wide', expected: `14-16" (35.56 to 40.64${NBSP}cm)˜ wide` },
    { bug: 'range from larger to smaller', text: 'into 1/2- to 1/4-inch chunks', expected: `into 1/2- to 1/4-inch (12.7 to 6.35${NBSP}mm)˜ chunks` },

    // Cubic miles written as mi with a superscript 3 in its own element (USGS)
    { bug: 'mi<sup>3</sup> read as miles', nodes: ['a total volume of about 4 mi', '3', ' of water'], expected: `a total volume of about 4 mi3 (16.67${NBSP}km³)˜ of water` },
    { bug: 'mi<sup>3</sup> read as miles', nodes: ['About 3,100 mi', '3', ' (12,900 km', '3', ') of water'], expected: 'About 3,100 mi3 (12,900 km3) of water' },

    // False positives: not a length
    { bug: 'arcminute sign read as feet', text: 'parallel 54°40′ north', expected: 'parallel 54°40′ north' },
    { bug: 'price per front foot', text: 'Indicates $3,750 Foot Top Rental', expected: 'Indicates $3,750 Foot Top Rental' },
    { bug: 'website name', text: 'according to 6sqft', expected: 'according to 6sqft' },

    // Compound units
    { bug: 'per hour', text: '30 miles per hour', expected: `30 miles per hour (48.28${NBSP}km/h)˜` },
    { bug: 'per hour', text: '45-mile-per-hour speed', expected: `45-mile-per-hour (72.42${NBSP}km/h)˜ speed` },
    { bug: 'per minute', text: '1,200 feet per minute', expected: `1,200 feet per minute (365.76${NBSP}m/min)˜` },
    { bug: 'pressure', text: '42 pounds per square foot', expected: `42 pounds per square foot (2.01${NBSP}kPa)˜` },
    { bug: 'pressure', text: '18,000 pounds per square inch', expected: `18,000 pounds per square inch (124.11${NBSP}MPa)˜` },

    // Placement: the value goes after the whole expression
    // (test.mjs asserts the current placement for “a 33-foot-wide road”; change it there when fixed)
    { bug: 'placement inside a hyphenated word', text: 'a 33-foot-wide road', expected: `a 33-foot-wide (10.06${NBSP}m)˜ road` },
    { bug: 'placement after a colon', text: '60 mph: 6.8 sec', expected: `60 mph (97${NBSP}km/h)˜: 6.8 sec` },
    { bug: 'placement after a closing parenthesis', text: '(Elev. 7 ft)', expected: `(Elev. 7 ft (2.13${NBSP}m)˜)` },
    { bug: 'placement after a closing parenthesis', text: 'two (1-pound) balls', expected: `two (1-pound (450${NBSP}g)˜) balls` },
    { bug: 'placement after a closing quotation mark', text: 'measures up: 14,411 feet"', expected: `measures up: 14,411 feet (4,392.47${NBSP}m)˜"` },

    // Ranges and lists with the unit on every value
    { bug: 'range with the unit twice', text: 'range from 20 feet to 35 feet', expected: `range from 20 feet to 35 feet (6.1 to 10.67${NBSP}m)˜` },
    { bug: 'range with the unit twice', text: 'warm water (105°F-115°F)', expected: `warm water (105°F-115°F (41 to 46${NBSP}°C)˜)` },
    { bug: 'list of values', text: 'Combined/City/Highway: 44/44/43 mpg', expected: `Combined/City/Highway: 44/44/43 mpg (5.35/5.35/5.47${NBSP}L/100${NBSP}km)˜` },

    // Duplicates: the page already gives the metric value
    { bug: 'metric value already given', text: '(300 m/984 ft and taller)', expected: '(300 m/984 ft and taller)' },
    { bug: 'metric value already given', text: '2 ft 7 in (0.79 m)', expected: '2 ft 7 in (0.79 m)' },
    { bug: 'metric value already given', text: '860 miles (about 1,385 kilometers)', expected: '860 miles (about 1,385 kilometers)' },

    // Misses: not converted at all
    { bug: 'number with “million”', text: 'about 332.5 million cubic miles', expected: `about 332.5 million cubic miles (1,385,920,456.96${NBSP}km³)˜` },
    { bug: 'number written as a word', text: 'widened by two feet', expected: `widened by two feet (0.61${NBSP}m)˜` },
    { bug: 'number written as a word', text: 'most within one-half mile of the surface', expected: `most within one-half mile (804.67${NBSP}m)˜ of the surface` },
    { bug: 'number written as a word', text: 'between a half and three quarters of an inch', expected: `between a half and three quarters of an inch (1.27 to 1.91${NBSP}cm)˜` },
];

setIncludeImproperSymbols(true);
let failed = 0;
for (const c of cases) {
    const actual = c.nodes ? convertNodes(c.nodes) : convert(/** @type {string} */ (c.text));
    if (actual === c.expected) {
        console.log(`PASS  [${c.bug}] ${JSON.stringify(c.text ?? c.nodes)}  (fixed: move it to test.mjs)`);
    } else {
        failed++;
        console.log(`FAIL  [${c.bug}] ${JSON.stringify(c.text ?? c.nodes)}`);
        console.log(`        expected: ${JSON.stringify(c.expected)}`);
        console.log(`        actual:   ${JSON.stringify(actual)}`);
    }
}
console.log(`\n${failed} of ${cases.length} known bugs still fail`);
process.exitCode = failed > 0 ? 1 : 0;
