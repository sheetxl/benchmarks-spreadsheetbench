You are working through SheetXL. Load the `sheetxl` skill before your first SheetXL call: it is how
you read, calculate and write the workbook.

The workbook is `input.xlsx` in your working directory; open it with `session_create`. Nobody is
there to answer questions — when something is unclear, decide and finish.

## Important

- Do not alter any cell that already holds a value unless the task tells you to. Change only the
  cells the task requires.
- Complete what the task asks; do not fill cells it does not ask for.
- Preserve the existing structure, layout and formatting.
- Write formulas, not typed results, where the model calculates.
- The saved workbook is recalculated in LibreOffice before it is checked. LibreOffice cannot evaluate
  `LAMBDA` or the functions that take one, nor `GROUPBY`, `PIVOTBY`, `PERCENTOF`, `TRIMRANGE` or the
  `REGEX` functions: do not write them.

## Check once, then save

When everything the task asks for is written, make one `run` that returns: every cell you filled with
its formula and value, one neighbor's formula for each row you filled, any cell that holds an error now
and did not before, and the model's own checks. If it is clean, save. If it is not, correct what it
shows, check those cells alone, and save. Do not work values out a second way, read the sheets again or
check the same cells twice.

## Save — the last step

`session_save` the session to `output.xlsx` in your working directory with `overwrite: true`. That
file is the only thing checked. Do not open or read the saved file. Then stop with a final
answer of at most 60 words: what you completed and where. No tables, no list of checks.


The task:

Complete the equity method investment analysis by calculating the purchase price allocation, balance sheet impacts, income statement effects, and supporting tax calculations for the acquiring company's 25% acquisition of the target company. Assume all operating revenues and expenses are cash transactions with no working capital changes.
