# Changes in this fork

This is a fork of [Everything Metric](https://github.com/m1l/Everything-Metric-Firefox)
by Milos Paripovic. The last release on addons.mozilla.org is 3.4 (October 2019),
and upstream `master` is at 3.5, which was never released. This fork is signed
and installed as its own add-on, `everything-metric@thomas10111` (see
[SIGNING.md](SIGNING.md)).

Every fix comes with a test in `test.mjs`. Quotations of page text below are
verbatim, so they keep their original punctuation.

## 3.5.2 (not released yet)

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
