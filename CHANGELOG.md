# Changes in this fork

This is a fork of [Everything Metric](https://github.com/m1l/Everything-Metric-Firefox)
by Milos Paripovic. The last release on addons.mozilla.org is 3.4 (October 2019),
and upstream `master` is at 3.5, which was never released. This fork is signed
and installed as its own add-on, `everything-metric@thomas10111` (see
[SIGNING.md](SIGNING.md)).

Every fix comes with a test in `test.mjs`. Quotations of page text below are
verbatim, so they keep their original punctuation.

## 3.5.4 (2026-11-30)

### Fixed

- Cubic yards and cubic miles are converted, to m³ and km³: "332,500,000
  cubic miles" now gets (1,385,920,457 km³) instead of (0 ). A unit that has
  no volume ("cubic pounds") is left as it is instead of getting (0 ).
- A count before a value is no longer joined to it: "2 10-inch pizzas" now
  gets (25 cm) instead of (533 cm), and "3 2-lb bags" gets (910 g) instead
  of (14.51 kg). A space only separates thousands when exactly three digits
  follow it ("10 000 ft"), and not when those digits are joined to a word
  by a hyphen ("2 100-foot towers"). On the test page, "Up to 7 3,5”
  harddrives" no longer becomes 735 inches; the comma decimal "3,5" is
  still read as 35 inches.

## 3.5.3 (2026-11-29)

### Fixed

- Both ends of a range are converted, into the unit of the upper end:
  "2,990 - 14,000 LBS" now gets (1,356.24 to 6,350.29 kg) instead of only
  (6,350.29 kg), and "8 to 18 mph" gets (13 to 29 km/h). This completes
  upstream issue #17. Ranges are recognized with -, –, — and "to"
  ("14 to 16-mile", "14- to 16-mile"), and with "and" after "between"
  ("between 100 and 200 ft"). "and" alone ("1 and 2 ft") is not a range,
  because it can also be a list. The lower end may be a fraction
  ("1 1/2 to 2 cups", "½-1 cup"), negative or use space thousands
  separators. A lower end that is not smaller than the upper end is not a
  range ("Route 66-5 miles"), except a range down to 0 ("70–0 mph").
- A hyphen right after a digit or a fraction is no longer a minus sign, so
  "3-5 lbs" no longer becomes (-2,270 g) and "½-1 cup" no longer becomes
  (-237 mL). This applies to units written as words or abbreviations; values
  with the ' and " symbols, such as 14-16", still have this bug.
- A number joined to letters by a hyphen is a name, not a value, and is no
  longer converted: "the F-16 ft", and "H-7'" on the test page, which used to
  become (-213 cm).

## 3.5.2 (2026-11-29)

### Fixed

- Curly single quotes: a quotation is no longer converted to feet when it
  contains an apostrophe (‘it’s north of 15’) or is a quoted number (‘15’).
  A ‘ that shortens a word (the ‘90s, class of ‘99, ‘til, rock ‘n’ roll) no
  longer hides real feet values later in the text, and a quoted size
  (‘3 x 4’, ‘30 x 40’) is no longer converted as a surface in feet.
- A full stop before a number is no longer read as a decimal point:
  "Elev. 7 ft" is now 2.13 m instead of 21 cm. A sign must now be directly
  followed by a digit, so "2,990 - 14,000 LBS" no longer gives a negative
  weight (upstream issue #17; only the upper value is converted).
- A straight or curly double quotation mark after a number is no longer
  read as inches when it opens a quotation ("1931 "gold medal"",
  "Boeing 747 "Double Decker""), closes one ("the “747” project"), follows a
  model name ("747SP-44"") or follows a number of 1000 or more
  ("NY 10118""). Sizes such as 12", 5' 10", 24"x18" and 12"W x 8"D x 4"H
  are still converted.
- A unit joined by a hyphen to a word that turns it into something else
  is no longer converted: "1:200 stone-to-building", "in-flight",
  "in-depth", "lb-ft" (torque) and "foot-pounds" (energy). Other hyphenated
  forms such as "33-foot-wide", "3 in-diameter" and "10 lb-bag" are still
  converted.
- The Alt+M shortcut ("Force convert all to Metric") failed with a
  ReferenceError because of a misspelled variable name.

## 3.5.1 (2026-11-29)

### Fixed

- The closing ’ of a quotation in curly single quotes is no longer read as
  feet: ‘north of 15’ votes stays as it is instead of getting (4.57 m).

### Changed

- Own add-on ID (`everything-metric@thomas10111`) and name, so the fork can be
  signed as an unlisted add-on and installed permanently.
- Declares that no data is collected, which Mozilla requires for new add-ons.
  This needs Firefox 140 or newer.
- `npm test`, `npm run lint`, `npm run build` and `npm run sign` scripts,
  using Mozilla's web-ext tool.
