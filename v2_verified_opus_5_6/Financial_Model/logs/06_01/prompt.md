You are working through SheetXL. Load the `sheetxl` skill before your first SheetXL call: it is how
you read, calculate and write the workbook.

The workbook is `input.xlsx` in your working directory; open it with `session_create`. Nobody is
there to answer questions — when something is unclear, decide and finish.

## Important

- Do not alter any cell that already holds a value unless the task tells you to. Change only the
  cells the task requires.
- Complete what the task asks; do not fill cells it does not ask for.
- The task names lines, not cells. Before you write, find every place each line it names appears: a label
  can repeat in several blocks or sheets. Fill the line in all of them, for every period the block shows,
  history as well as forecast. When the line is calculated from an input row beside it that stops part of
  the way across, carry that input across and read it period by period. This covers the lines the task
  names and their own inputs, not other blank rows.
- Preserve the existing structure, layout and formatting.
- Write formulas, not typed results, where the model calculates.
- To gross an amount up for a rate taken out of it (a tax, a fee, a discount), divide by one minus the
  rate; multiplying by one plus the rate is a different number.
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

Complete the financial model based on the provided assumptions. Ensure the existing structure, layout, and formatting of the model are preserved throughout the process.
In the Assumption sheet, set Content Writing guest post percentage at 8% Apr-25, increasing 15% in Apr-26 and Apr-27, 10% in Apr-28. Also set Content Writing Cost per unit at 0.50 Apr-25, 0.55 Apr-26, 0.60 Apr-27, 0.70 Apr-28, 0.75 Apr-29. In the DCF sheet, calculate Net Cost of Debt. In the Balance Sheet Schedules, apply 10% annual interest. In the Balance Sheet, calculate Total Liabilities and Equity and validate against Total Assets. In the Employee Expenses sheet, set SEO salary from Apr-25 escalating annually through Mar-30 using Inflation Rate from DCF.
