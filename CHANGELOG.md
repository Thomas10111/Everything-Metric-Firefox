# Changes in this fork

This is a fork of [Everything Metric](https://github.com/m1l/Everything-Metric-Firefox)
by Milos Paripovic. The last release on addons.mozilla.org is 3.4 (October 2019),
and upstream `master` is at 3.5, which was never released. This fork is signed
and installed as its own add-on, `everything-metric@thomas10111` (see
[SIGNING.md](SIGNING.md)).

Every fix comes with a test in `test.mjs`. Quotations of page text below are
verbatim, so they keep their original punctuation.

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
