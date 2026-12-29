# Factor Lattice Atelier

A fictional graphic-arts studio and original educational portfolio template, built as static HTML, CSS, JavaScript and SVG. Three abstract plates explore the visual metaphor of prime factors, while the real interactive lab compares bounded prime-power exponents for two symbolic integers and evaluates greatest common divisor, least common multiple or product exactly. No client claims, physical model, practical security, financial or operational use.

![Original factor grain illustration](site/art/cover.svg)

[Home](https://brajesh31-dev.github.io/factor-lattice-atelier/) · [Plates](https://brajesh31-dev.github.io/factor-lattice-atelier/work.html) · [Interactive lab](https://brajesh31-dev.github.io/factor-lattice-atelier/bench.html) · [Notes](https://brajesh31-dev.github.io/factor-lattice-atelier/notes.html)

## Studio structure

Home opens on a dark-green oversized studio masthead with a tall original geometric cover; the plate index pairs a wide study and two smaller studies, each linked to its full interpretation. Plates presents three fictional design studies, Shared, Envelope and Accumulation, with explanatory text and links to the lab. Notes describes the mathematical model, independent Framer-inspired design hierarchy and local-memory privacy. Lab supplies actual stateful prime-exponent diagrams and exact numerical receipts.

The visual system uses warm neutral paper, ink green and saffron accents, large compressed system typography, original SVG marks and responsive layouts. No external fonts, photographs, animation or source from a marketplace. The public [Kern Framer listing](https://www.framer.com/marketplace/templates/kern/) informed only broad ordered portfolio hierarchy and restrained typography; not a remix, downloaded template or copy.

## Real factor lab

Declare integers A and B, each1..60. Choose greatest common divisor (minimum exponent), least common multiple (maximum exponent), or product (exponent sum). The draft updates immediately, including exact input/output factor powers. Apply a valid changed draft, Undo restores prior applied snapshot, Reset returns to12 and18 with gcd. Invalid drafts cannot apply and do not affect applied state. History cap32, held in page memory only.

| A | B | Rule | Result |
|---:|---:|---|---:|
| 12 | 18 | Minimum | 6 |
| 12 | 18 | Maximum | 36 |
| 12 | 18 | Sum | 216 |
| 1 | 1 | Minimum | 1 |
| 59 | 53 | Minimum | 1 |
| 32 | 32 | Sum | 1024 |

The initial input factorizations are 12=2²×3 and18=2×3². Their common divisor uses one 2 and one3. Their least common multiple uses two of each, while multiplication uses three of each. Number1 has no prime factors and the empty product equals1. The coprime example 59 and53 has input factor rows but no output marks under the minimum rule. Multiplying32 by32 yields exponent10 for prime2.

## Exact bounded model

All primes up to60 are predefined and complete for the input interval. For each input, repeatedly divide by each prime while divisible to count the exponent. For every prime, output exponent is min(a,b), max(a,b), or a+b depending on rule. Reconstruct the output by multiplying prime powers. Omit diagram rows where neither input has a prime factor, and report exact input/output factorizations in text. Each SVG square mark represents one exponent unit. Coordinates x=64+104(column)+8(unit index), y=25+29(prime row index). The fixed 400×180 diagram handles all bounded rows and the largest ten-unit output stack.

An independent oracle enumerates primes by trial divisibility, obtains exponents from divisibility by successive prime powers (without repeated input division), computes gcd by divisor enumeration, lcm by first common multiple search, and product directly. All60²×3 states checked for full row arrays, exact numerical result, reconstruction and plot bounds.

## Run and verify

Serve site directory over HTTP; runtime has no dependencies. Node24 npm test verifies all10,800 bounded states with independent arithmetic oracle, coordinate bounds, exact examples, invalid input and snapshots. Hosted browser fixture follows actual home link to the lab, verifies rendered exponent rectangles, table, operation changes and native keyboard/touch, draft/apply/undo/reset, unit and coprime and maximum stack, invalid values, all four canonical routes, strict viewport overflow/local table scroll, custom404 and no errors in four width × two motion journeys. Hosted evidence is recorded below.

Primary mathematical source: MIT mathematics [beginning number theory notes](https://math.mit.edu/~dav/euclidC.pdf) for unique prime factorization and greatest common divisor definitions; original independently derived examples and interface. No outside source code or art. This is symbolic arithmetic education, not a practical system or decision tool. No user accounts, tracking, uploads, private data or persistence.

[Model](docs/MODEL.md) · [Design](docs/DESIGN.md) · [Accessibility](docs/ACCESSIBILITY.md) · [Testing](docs/TESTING.md) · [Security](SECURITY.md) · [Contribution](CONTRIBUTING.md) · [Notice](NOTICE.md). Public source availability does not grant a distribution license.

## Verified live checkpoint — 2026-12-29

[Source commit 6e09603](https://github.com/brajesh31-dev/factor-lattice-atelier/commit/6e0960302297f28a5f179b9c8ae03ef410e771fe) matched all 33 frozen files (51,014 bytes). [Pages verify and deploy](https://github.com/brajesh31-dev/factor-lattice-atelier/actions/runs/52582106984) and [CodeQL](https://github.com/brajesh31-dev/factor-lattice-atelier/actions/runs/52582106865) succeeded. The hosted Node job passed all three tests, including the exhaustive 10,800-state independent oracle; the hosted Chromium job exited successfully after the eight width/motion journeys. CodeQL reported scans of 4/4 HTML files, 4/4 JavaScript files, and 2/2 Actions files; both analysis jobs uploaded results. An independent check of the actual uploaded model passed another 133,809 assertions across 10,800 combinations, using a sieve, successive prime powers, Euclidean GCD and direct arithmetic, chart marker coordinates, invalid input and bounded history.

Directly on the live lab: GCD(12,18)=6; drafting LCM displays 36 without changing the applied proof. Apply yields LCM=36 with two output exponent marks for each prime; product=216 with three each. Undo restored 36. Unit inputs 1/1 produced result 1 with no rows; coprime 59/53 produced GCD 1; product(32,32)=1024 with exponent ten and ten actual output rectangles at x272 through x344. Zero was rejected, leaving the applied proof intact; Reset restored GCD(12,18)=6. Four canonical pages and the custom 404 rendered. The four displayed original artwork images loaded, with no horizontal overflow or page-origin console errors during the checked live flow. About/homepage, 16 topics, Discussions and main-only were verified; code, dependency, malware and secret alert lists displayed zero open entries, and no open PRs or issues were reported. These checks describe the observed checkpoint, not a guarantee of security or fitness for any external use.
