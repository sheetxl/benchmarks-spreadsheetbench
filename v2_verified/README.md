# SheetXL + Claude Opus 5.5 — SpreadsheetBench 2 Verified

**178/247 = 72.06%**, at $2.72 a task (list-price equivalent; the run used a Claude Max plan).

| Category | Tasks | SheetXL + Opus 5.5 | Rate | Opus 5.5, Claude Code (leaderboard) | Fable 5.2, mini-swe-agent (leaderboard) |
| --- | --- | --- | --- | --- | --- |
| Debugging | 99 | 72 | 72.7% | 60 | 76 |
| Financial_Model | 67 | 47 | 70.1% | 48 | 49 |
| Template | 81 | 59 | 72.8% | 51 | 48 |
| **Overall** | **247** | **178** | **72.06%** | 159 (64.37%) | 173 (70.04%) |

The middle column is the benchmark authors' own run of the same model in the same agent, Claude Code, without SheetXL: 19 fewer tasks.

## The run

| | |
| --- | --- |
| Date (UTC) | 2026-12-23 |
| Model | Claude Opus 5.5 (`claude-opus-5-5`), effort max |
| Agent | Claude Code 2.1.345, headless (`claude -p`) |
| Spreadsheet engine | SheetXL, through its MCP server and the `sheetxl` skill, in place of Python and openpyxl |
| Tools | SheetXL's MCP tools, and Claude Code's Read, Glob, Grep, Skill and ToolSearch. No shell |
| Attempts | One per task, one turn, no verify pass |
| The agent sees | The task's instruction and its input workbook, as `input.xlsx` |
| The agent never sees | The answer range, the task's error type, any expected answer |
| SheetXL build | `477d0c5bd1` |
| Grader | The authors' verifier (`harbor/verifier/test.sh`), unmodified, in their pinned image: the output is recalculated in LibreOffice, then compared. A pass is modification 100% and regression 99.8% or more |
| Dataset | SpreadsheetBench 2 Verified, the Hugging Face release of 2026-12-07 |

Per task: 7.4 minutes median, 34.3 tool calls mean, $672 in all at list price.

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

The logs are as recorded, except that the operator's email address, which the agent quoted in 8 logs (Debugging/logs/06_02, Debugging/logs/07_03, Debugging/logs/10_02, Debugging/logs/10_04, Debugging/logs/10_05, Debugging/logs/10_06, Debugging/logs/10_08, Debugging/logs/10_10), is replaced by `[redacted]`. Local paths are shortened to `<bench>`, `<sheetxl>` and `<home>`, and Claude Code's plan-usage events are left out.

## Re-grading

Put each `<Category>/outputs/` where the authors' `evaluation/run.sh` expects outputs (`--outputs-dir`, files named `<id>_output.xlsx`) and run it over the Verified dataset, or run `harbor/verifier/test.sh` per task as Harbor does. Either recalculates the output in LibreOffice first.
