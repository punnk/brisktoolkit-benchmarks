# BriskToolkit Open Reproducible Benchmarks

Public, reproducible verification vectors for the 20 client-side browser micro-tools hosted at [BriskToolkit](https://brisktoolkit.com/) ([live benchmarks page](https://brisktoolkit.com/benchmarks)).

This repository contains **only** the public benchmark datasets (`benchmarks/*.json`), the schema specification (`SPEC.md`), and a standalone zero-dependency validator (`scripts/validate.mjs`).

## Summary

- **Schema:** `brisktoolkit-benchmark-suite-v1`
- **Tool suites:** 20
- **Total deterministic vectors:** 121
- **Dataset license:** CC0-1.0 (Public Domain Dedication)
- **Validator script license:** MIT

## Suites

| ID | Tool | Suite File | Vectors | License |
|---|---|---|---|---|
| `2-01` | [Siding Story-Pole & Window Alignment Calculator](https://storypole.brisktoolkit.com/) | `benchmarks/storypole.json` | 6 | `CC0-1.0` |
| `2-02` | [Conduit Knockout Locknut-Clearance & 1:1 Punch Template](https://knockout.brisktoolkit.com/) | `benchmarks/knockout.json` | 6 | `CC0-1.0` |
| `2-03` | [ADA Restroom Rough-In & Grab-Bar Blocking Sheet](https://adaplumbing.brisktoolkit.com/) | `benchmarks/adaplumbing.json` | 6 | `CC0-1.0` |
| `2-04` | [Clamshell & Drop-Spine Bookbinding Box Calculator](https://clamshell.brisktoolkit.com/) | `benchmarks/clamshell.json` | 6 | `CC0-1.0` |
| `2-05` | [Stage Manager Calling Script Margin-Expander & Prompt Book](https://promptbook.brisktoolkit.com/) | `benchmarks/promptbook.json` | 6 | `CC0-1.0` |
| `2-06` | [LCC & Dewey Call Number Sorter & Shelf-Reading Audit](https://callnumbers.brisktoolkit.com/) | `benchmarks/callnumbers.json` | 6 | `CC0-1.0` |
| `2-07` | [Syllabus Schedule Shifter & MWF-TTh Snow-Day Repacker](https://syllabusshift.brisktoolkit.com/) | `benchmarks/syllabusshift.json` | 6 | `CC0-1.0` |
| `2-08` | [K-12 Testing Accommodations Room & Proctor Planner](https://testingrooms.brisktoolkit.com/) | `benchmarks/testingrooms.json` | 6 | `CC0-1.0` |
| `2-09` | [Batch CBP MID Code Generator & 19 CFR 102 Validator](https://cbpmid.brisktoolkit.com/) | `benchmarks/cbpmid.json` | 7 | `CC0-1.0` |
| `2-10` | [Natasha's Law & EU 1169 Batch Allergen CSV Label Generator](https://allergen-labels.brisktoolkit.com/) | `benchmarks/allergen-labels.json` | 6 | `CC0-1.0` |
| `2-11` | [Multi-Vendor & Consignment POS CSV Commission Splitter](https://vendor-payouts.brisktoolkit.com/) | `benchmarks/vendor-payouts.json` | 6 | `CC0-1.0` |
| `2-12` | [Nursing Unit Break-Relief & Buddy Ratio Stagger Planner](https://nurse-breaks.brisktoolkit.com/) | `benchmarks/nurse-breaks.json` | 6 | `CC0-1.0` |
| `2-13` | [Pharmacy Hourly Station Rotation & Meal-Break Sign Maker](https://pharmacy-rotation.brisktoolkit.com/) | `benchmarks/pharmacy-rotation.json` | 6 | `CC0-1.0` |
| `2-14` | [Nonprofit Form 990 Schedule B Threshold & Rollup Screener](https://schedule-b.brisktoolkit.com/) | `benchmarks/schedule-b.json` | 6 | `CC0-1.0` |
| `2-15` | [HOA Weighted Ownership Quorum & Directed-Proxy Live Tally](https://hoa-quorum.brisktoolkit.com/) | `benchmarks/hoa-quorum.json` | 6 | `CC0-1.0` |
| `2-16` | [Flight Plan Converter (.PLN / .FMS / .FPL / .GPX / .KML)](https://flightplan-convert.brisktoolkit.com/) | `benchmarks/flightplan-convert.json` | 6 | `CC0-1.0` |
| `2-17` | [Ham Radio Satellite Doppler-Stepped CHIRP CSV Generator](https://sat-chirp.brisktoolkit.com/) | `benchmarks/sat-chirp.json` | 6 | `CC0-1.0` |
| `2-18` | [Knitting Chart Flat-to-Round & Top-Down CYC Symbol Inverter](https://knit-invert.brisktoolkit.com/) | `benchmarks/knit-invert.json` | 6 | `CC0-1.0` |
| `2-19` | [iPhone DCIM IMG_E, .AAE & Live Photo .MOV Local Cleaner](https://dcim-cleaner.brisktoolkit.com/) | `benchmarks/dcim-cleaner.json` | 6 | `CC0-1.0` |
| `2-20` | [Expat BSF186 / CBP 3299 / ToR1 Customs Packing & Valuation PDF](https://customs-packing.brisktoolkit.com/) | `benchmarks/customs-packing.json` | 6 | `CC0-1.0` |

## Run Standalone Validation

Requires Node.js 20+ with zero external npm dependencies:

```bash
node scripts/validate.mjs
```

## Live Reference

- Hub: https://brisktoolkit.com/
- Benchmarks overview: https://brisktoolkit.com/benchmarks
- Machine-readable summary: https://brisktoolkit.com/benchmarks.json
