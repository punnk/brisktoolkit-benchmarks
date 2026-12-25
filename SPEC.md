# BriskToolkit Benchmark Suite Specification (`brisktoolkit-benchmark-suite-v1`)

## Overview

Each JSON file in `benchmarks/<slug>.json` defines deterministic input/output reference vectors for one BriskToolkit tool. All solvers execute locally in the user's browser with zero file uploads; these suites allow independent auditing of rounding, regulatory rules, unit quantization, and boundary conditions.

## Top-Level Suite Fields

| Field | Type | Description |
|---|---|---|
| `schema` | string | Must equal `"brisktoolkit-benchmark-suite-v1"`. |
| `tool` / `slug` | string | Lowercase subdomain slug matching `https://<slug>.brisktoolkit.com/`. |
| `toolId` | string | Internal catalog identifier (`2-01` through `2-20`). |
| `name` | string | Official tool display name. |
| `entrypoint` | string | Deterministic solver function identifier. |
| `methodology` | string | Exact algorithm, quantization, or regulatory formula notes. |
| `limitations` | string | Explicit modeling boundaries and non-scope conditions. |
| `disclaimer` | string | Domain safety or compliance disclaimer. |
| `license` | string | SPDX identifier (`CC0-1.0`). |
| `dateModified` | string | ISO 8601 date (`YYYY-MM-DD`). |
| `citations` | array | Authoritative standards, regulations, or vendor specs (`{ label, url }`). |
| `vectors` | array | One or more deterministic test vectors. |

## Vector Schema

Each entry in `vectors[]` contains:

- `id` (string): Stable unique vector identifier.
- `label` (string): Human-readable scenario summary.
- `notes` (string): Rationale or regulatory/edge-case context.
- `fn` (string, optional): Solver entrypoint override when a tool exposes multiple pure functions.
- `input` (object), `args` (array), or `setup` (object): Deterministic input payload passed to the solver.
- `expected` (object, optional): Partial deep-equality object expected in the solver result.
- `assertions` (array, optional): Structured assertions with `{ path, op, value }` where `op` is one of `eq`, `equals`, `gt`, `gte`, `lt`, `lte`, `length`, `includes`, or `truthy`.
