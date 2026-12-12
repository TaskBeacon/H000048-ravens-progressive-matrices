# Raven's Progressive Matrices

![Maturity: draft](https://img.shields.io/badge/Maturity-draft-64748b?style=flat-square&labelColor=111827)

| Field | Value |
|---|---|
| Name | Raven's Progressive Matrices |
| Version | html (v0.1.0-dev) |
| URL / Repository | https://github.com/TaskBeacon/H000048-ravens-progressive-matrices |
| Short Description | Browser companion for the experimental matrix task. |
| Created By | TaskBeacon psyflow-web py2js port |
| Modality | Behavior |
| Language | English |

## Task Overview

This HTML companion mirrors `T000048-ravens-progressive-matrices`. Participants view a 3x3 matrix with one missing cell and select one of four generated options.

## Alignment Notes

| Area | Web Alignment |
|---|---|
| Item bank | Preserves the canonical default practice/easy/medium/hard generated item definitions. |
| Trial flow | Fixation, blank, response-open window, warning window if unanswered, practice feedback, and ITI. |
| Timing | Both configurations specify response windows of 25 and 5 seconds. |
| Response semantics | Keys `1-4` map to option positions; warning responses include open-window duration in RT. |
| Data | Reduced output is one logical item per row with category, template, correct key/position, selected option, response phase, RT, correctness, and timeout. |

## Browser Notes

Matrix and option stimuli are drawn using shape primitives. Fullscreen, preflight, force quit, and export controls are handled by the shared `psyflow-web` runner. The notification workflow is included and expects `TASKBEACON_ORG_DISPATCH_TOKEN` with access to `TaskBeacon/psyflow-web` and `Contents: Read and write`.

## Run

Open through the shared runner with:

`?task=H000048-ravens-progressive-matrices`

## Interpretation and data

This experimental task uses original geometric items. It has no standardized Raven scores, published item calibration or IQ norms. The easy, medium and hard labels identify rule families. They have no demonstrated difficulty ranking. T000048 and T000049 once shared an item bank. Store the task ID, revision and configuration with each dataset.

The default seed 2026 yields a block seed of 15613. Within each four-item scored family, each answer position is correct once. Number keys 1 through 4 correspond to top left, top right, bottom left and bottom right. Read the ordered shape, count, angle and arrangement from `options_json`. A diamond is a square rotated by 45 degrees. Item rules and answer positions remain fixed when the warning appears.

All 15 rows are retained. Filter on `practice == false` to recover the 12 scored rows. Accuracy uses all scored items, including omissions. The mean uses only correct scored RTs, in seconds in the export and milliseconds on the final screen. Missing means display as a dash. A final timeout has an empty key and missing RT. Only the final window can emit code 45. Warning RT adds the configured 25 seconds to the second-window RT. This is a nominal timing reconstruction, subject to display and keyboard latency.
