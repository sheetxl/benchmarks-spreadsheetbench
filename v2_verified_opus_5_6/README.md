# SheetXL + Claude Opus 5.6 — SpreadsheetBench 2 Verified

**199/247 = 80.57%**, at $3.12 a task (list-price equivalent; the run used a Claude Max plan).

| Category | Tasks | SheetXL + Opus 5.6 | Rate | SheetXL + Opus 5.5 (our 2026-12-23 run) | Fable 5.2, mini-swe-agent (leaderboard) |
| --- | --- | --- | --- | --- | --- |
| Debugging | 99 | 89 | 89.9% | 72 | 76 |
| Financial_Model | 67 | 51 | 76.1% | 47 | 49 |
| Template | 81 | 59 | 72.8% | 59 | 48 |
| **Overall** | **247** | **199** | **80.57%** | 178 (72.06%) | 173 (70.04%) |

The middle column is our previous run, with the same SheetXL build, skill and prompts: 21 fewer tasks. The model changed, and so did the Claude Code version (2.1.345 then).

## The run

| | |
| --- | --- |
| Date (UTC) | 2026-12-24 to 2026-12-25 |
| Model | Claude Opus 5.6 (`claude-opus-5-6`), effort max |
| Agent | Claude Code 2.1.352, headless (`claude -p`) |
| Spreadsheet engine | SheetXL, through its MCP server and the `sheetxl` skill, in place of Python and openpyxl |
| Tools | SheetXL's MCP tools, and Claude Code's Read, Glob, Grep, Skill and ToolSearch. No shell |
| Attempts | One per task, one turn, no verify pass |
| The agent sees | The task's instruction and its input workbook, as `input.xlsx` |
| The agent never sees | The answer range, the task's error type, any expected answer |
| SheetXL build | `477d0c5bd1` |
| Grader | The authors' verifier (`harbor/verifier/test.sh`), unmodified, in their pinned image: the output is recalculated in LibreOffice, then compared. A pass is modification 100% and regression 99.8% or more |
| Dataset | SpreadsheetBench 2 Verified, the Hugging Face release of 2026-12-07 |

Per task: 5.1 minutes median, 43.2 tool calls mean, $770 in all at list price.

## What is here

```text
results.json                          one row per task: pass, regression, modification, cost, minutes, tool calls
<Category>/outputs/<id>_output.xlsx   the graded workbook, as the agent saved it
<Category>/logs/<id>/prompt.md        the prompt exactly as sent
<Category>/logs/<id>/RULES.md         the rules the prompt points to (Debugging)
<Category>/logs/<id>/transcript.jsonl the model's outputs and every tool call and result
<Category>/logs/<id>/sheetxl-log/     every SheetXL call: full source, status, duration
<Category>/logs/<id>/grade/           the verifier's result.json, reward.json and test.log
<Category>/harness/                   the prompt template, and skill/, the sheetxl skill the agent loads
```

The logs are as recorded, except that the operator's name and email address, which the agent quoted in 22 logs (Debugging/logs/01_01, Debugging/logs/01_04, Debugging/logs/01_06, Debugging/logs/01_07, Debugging/logs/01_09, Debugging/logs/03_04, Debugging/logs/03_10, Debugging/logs/06_02, Debugging/logs/06_03, Debugging/logs/06_04, Debugging/logs/06_05, Debugging/logs/06_06, Debugging/logs/06_09, Debugging/logs/06_10, Debugging/logs/07_02, Debugging/logs/07_03, Debugging/logs/08_02, Debugging/logs/08_05, Debugging/logs/09_04, Debugging/logs/10_02, Debugging/logs/10_03, Debugging/logs/10_05), are replaced by `[redacted]`. Local paths are shortened to `<bench>`, `<sheetxl>` and `<home>`, and Claude Code's plan-usage events are left out.

## Re-grading

Put each `<Category>/outputs/` where the authors' `evaluation/run.sh` expects outputs (`--outputs-dir`, files named `<id>_output.xlsx`) and run it over the Verified dataset, or run `harbor/verifier/test.sh` per task as Harbor does. Either recalculates the output in LibreOffice first.
