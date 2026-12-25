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

In the ‘Work Sheet’ sheet, calculate for all years and quarters the % of total revenue mix, then for all quarters and years from 4QFY24 onwards, calculate all totals from bed capacity to EBITDA % (where ARPOB stands for ‘average revenue per occupied bed’). From 1QFY22 to 3QFY24, inclusive of the yearly breakdown, fill in, or calculate totals where needed for each, the List of Hospitals & Capacity Beds numbers – For State 1: City 1 has 1000 for each quarter and FY, and City 2 has 200; for State 2: City 3 has 250 for each quarter and FY, and City 4 has 180 for the first 3 quarters and 195 for each subsequent quarter and year, and City 5 has 200; for State 3: City 6 has 350 for each quarter and FY, and City 7 has 434 but has 469 for the last 3 quarters, and City 8 has 250 and City 9 has 200; for State 4: City 10 has 290 for each quarter and FY besides the first quarter, and City 11 has 237 for all but the first quarter and City 12 has 75 but just for from 4QFY22 to 3QFY23, inclusive of FY22; for State 5: it’s 334 from 2QFY23 to 3QFY24 inclusive of FY23). EBITDA (calc) needs to be calculated from 4QFY23 onwards and then EBITDAM (calc) from FY23 onwards, using revenue excluding Other Income.
