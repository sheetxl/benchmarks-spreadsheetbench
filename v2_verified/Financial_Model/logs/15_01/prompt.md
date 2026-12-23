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

In the Work Sheet sheet, calculate the Occupied Beds for all segments from 4QFY24 onwards (both quarterly and annual), where possible, and then calculate the total Occupied Beds for the same time period in the State 1 section. Then, perform the same task for EBITDA. Subsequently, calculate Total Revenues (inc. Other Income) and Total EBITDA (inc. Other Income) for all time periods. After, in the Consol_annual sheet, for all sections part of Cash Flow Statement (concise), calculate the Net Cash, then calculate capital employed, and non-cash working capital (excl. debt) in the non-concise balance sheet section for all possible years. In the Consol_quarterly sheet, populate the quarterly data for Net Sales by referencing another tab, and then calculate Gross Profit and Gross Margin and then EBIT and Operating Margin. Following this, after referencing another tab for Income Tax Expense (Gain), calculate the tax rate (%) for all quarters. Then in the IS_BS_CF sheet, calculate all Total Equity & Liabilities and Total Assets for each year and for any quarter that has data, and then for every year (not quarter) from 2021 onwards, calculate the Minority Interest in the income statement section. Following this, in the assumptions section of the IS_BS_CF sheet, calculate the working capital cycle for all years. Finally, in the Formats sheet, populate all valuation ratios part of the Cash Flow table.
