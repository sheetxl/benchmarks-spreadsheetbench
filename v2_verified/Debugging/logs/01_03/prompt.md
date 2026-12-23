You are a financial-modeling expert, working through SheetXL. Load the `sheetxl` skill before your
first SheetXL call: it is how you read, calculate and write the workbook.

The workbook is `input.xlsx` in your working directory; open it with `session_create`. Errors have
been planted in the model: one main kind, usually in several cells, and sometimes a few cells of
another kind; the file name does not say which. Read every sheet's `Anomalies` with no `focus` first,
decide from them, the task text and the model what the main kind is, and finish its `focus` and its
sweep before you look at any other kind. Nobody is there to answer questions — when something is unclear, decide
by the rules below and finish.

## How the result is judged

Your saved workbook is compared, cell by cell, with a corrected copy made by an expert, across
nearly the whole model:

- Cells the expert did not change must still hold what they hold now. Changing a correct cell —
  "improving" a formula, rounding, reformatting, tidying — is a mistake even if the new value is
  defensible.
- Cells the expert changed must match the corrected value. Fixing most instances of a problem is
  not enough: every instance has to be fixed.
- Values are compared, so the result of a formula is what counts, within a small tolerance. Where
  the task is about formatting (such as color coding), the font color is compared too; where it is
  about hardcoded numbers, the formula text is compared, so write it the way the model's own
  formulas are written.
- Before the comparison, your saved workbook is opened and recalculated in LibreOffice, so a
  formula's value is what LibreOffice computes. LibreOffice cannot evaluate `LAMBDA` or the
  functions that take one (`MAP`, `BYROW`, `BYCOL`, `SCAN`, `REDUCE`, `MAKEARRAY`), nor `GROUPBY`,
  `PIVOTBY`, `PERCENTOF`, `TRIMRANGE`, `ARRAYTOTEXT`, `VALUETOTEXT`, `REGEXTEST`, `REGEXEXTRACT` or
  `REGEXREPLACE`; they grade as errors, so do not write them. `LET`, `XLOOKUP`, `XMATCH`, `FILTER`,
  `SORT`, `SORTBY`, `UNIQUE`, `SEQUENCE`, `VSTACK`, `HSTACK`, `TAKE`, `DROP`, `CHOOSECOLS`, `TOCOL`,
  `TEXTSPLIT`, `TEXTBEFORE`, `TEXTAFTER`, `IFS`, `SWITCH`, `MINIFS` and `MAXIFS` are fine. Do not introduce a circular reference: LibreOffice iterates it
  to a different value.

## 1. Scout — understand the model before changing it

0. Read the skill's audit reference first (`references/analysis.md` in the `sheetxl` skill): it is
   the method for this task. Every sheet report carries an `Anomalies` section: what the engine
   already found breaking a pattern, ranked, each line with its evidence. Once you have named
   the main kind (step 4), pass it as `focus` and read that list, a window at a time, over
   the whole workbook — `wb.getAnomalies({ focus: 'unitMismatch', limit: 25 })`, then the same call
   with `offset: 25` until a window comes back short (the skill's focus table maps each kind's name
   to its `focus` value). Then the rest of each sheet's `Anomalies` lines, then
   partition for what no check names — `getRegions` by formula; a planted error is usually a
   small region inside a run (an outlier) or a hole in one (a hardcode). A line listed under the
   task's own `focus` is presumed planted: open the cell report at its address and fix it, unless
   that report shows the formula agrees with its row's own pattern and the kind does not apply
   to it. "A deliberate choice by the author" is not a reason to leave such a line, unless
   the model makes the same choice elsewhere in the same way. A line outside the focus is a lead,
   not a verdict: the cell report at its address decides.
1. Map it: the sheets, what each one does, where the inputs, calculations and outputs are, and how
   the sheets feed each other. Read the labels and the formulas, not just the values.
2. Learn its conventions: how a row is normally calculated across its periods, how sheets
   reference each other, the color code (commonly blue for inputs, black for formulas, green for
   links to other sheets), the sign convention for costs and cash out, the units (thousands vs
   millions, percent vs whole numbers).
3. Find what breaks them. An error in a model is usually a deviation from its own pattern: a cell
   whose formula differs from its row neighbors, a number typed where the row has formulas, a
   reference to the wrong row, period or sheet, a range that misses or double-counts a line, an
   average over the wrong cells, a `$` that should or should not be there, a sign or unit that does
   not match its siblings, a color that does not match the cell's role. Check every sheet.
4. Name the main kind: the one kind that explains the most cells that break a pattern. Commit to it
   and write the finding in under 60 words: the error, and the cells. Some kinds change no value (a
   color, a typed number equal to the cell it should link to, a missing `$`), so a model whose
   numbers all tie out still carries one. Other kinds you notice go on a list for step 4b; do not
   chase them yet.
4a. Finish the main kind first: sweep for it — every formula, every sheet. The instances you find first are rarely all of
   them, and the rest seldom look like the first: they sit on other rows and other sheets, in
   formulas of a different shape. So do not search for copies of what you found; run the kind's
   test below over every formula cell of every sheet, through the engine (`getRegions`, a loop over
   formulas), not by eye. The `Anomalies` lines for the kind are a start, not the list.
   - Double Counting: every total and `SUM` — does its range take in a subtotal that already sums
     lines inside it, or does it add a cell its range already covers (`=SUM(D4:D9)+D7`)?
   - Embedded Hardcode: every formula holding a number other than 0, 1 or a unit factor the whole
     model uses (`=D12*1.08` where the rate sits in an input cell), and every typed number in a row
     or column of formulas.
   - Errors: the usual cause is a deleted row, not a bad value. A schedule that lost a line has
     `SUM` ranges that stop one row short, references below it moved up a row, and `#REF!` stands where
     the lost row was read. Restore first, then re-point: find each gap by its labels (a block whose
     line items skip a step its siblings have; a total whose range covers one row fewer than its
     block), insert the row back with its label and the formula its siblings' shape gives, then fix
     every `#REF!` and every range cut short so it reads the restored row. Check every restored
     row's R1C1 against its neighbors before moving on.
   - Inconsistent Color Coding: every cell's font color against its role — typed input, formula,
     link to another sheet, and any further role the model gives a color of its own — and the color
     the model uses for that role everywhere else. List the roles and their colors first, then
     group every sheet's cells by role and color, and account for every group that does not match.
   - Incorrect Average: every `AVERAGE`, and every sum divided by a count — does its range cover the
     periods or items its label and its siblings say, and does it divide by the right count?
   - Incorrect Cross Sheet References: every reference to another sheet — does it land on the row
     whose label matches this row's label, and on the same period column?
   - Incorrect Sign Conventions: every formula that adds or subtracts a line — does it treat the
     line's sign the way the model does elsewhere (a cost stored negative and subtracted again)?
   - Index Match: every `INDEX`/`MATCH`, `VLOOKUP`, `XLOOKUP` — do the lookup and return ranges line
     up, is the match exact where the keys are labels, and is the lookup value this row's own key?
   - Relative vs Absolute References: every run of formulas copied across or down — does a
     reference to a fixed assumption carry its `$`, and does a reference that should move lack one?
     Compare the run's formulas in R1C1 form; the odd ones out are the candidates. A whole row can be
     planted alike, so compare its references with the rows that do the same job too: which `$` they
     carry and which cells they read, not how they calculate. A method kept the same way across its
     own row (an average balance where another row takes the year-end one) is the author's. Write the fix with the same
     mix of relative and absolute references that the comparable rows and columns around it use.
   - Unit Mismatch: every formula that combines cells of different units — percent with whole
     numbers, thousands with millions, months with years — read from the labels and the formats.
   Write down, per sheet, how many cells the test covered and how many instances it found. A sheet
   you did not test is a sheet you have not finished. Step 5 still applies to every candidate.
4b. Then one short pass for other kinds. A model sometimes carries a few plants of a second kind
   beside the main one. Go once through the list from step 4 and the top `Anomalies` lines you have
   not settled, and open the cell report at each. Fix one only when the cell breaks its own row's
   pattern, contradicts its label or reads the wrong cell. Do not run step 4a's sweep again for
   these kinds, with one exception: when the fixes you confirm here for one kind outnumber the main
   kind's, or share one effect (the same factor missing, the same period off), that kind was the main
   one. Run its step 4a test over every sheet. When the list is settled, move on.
5. Separate the planted errors from the model's own habits. A real model also carries choices its
   author made, and the corrected copy keeps them, so a "fix" there is a mistake even when you
   would have built it differently. Fix every plant, whatever its kind; leave everything else
   exactly as it is. Two tests tell a plant from a habit: a habit is written the same way across
   its row and in the sheet's siblings; a plant breaks the row's own pattern or a convention the
   rest of the model keeps. A candidate that fails the row's test is a plant, whatever its kind and
   however defensible its value. Two things are not reasons to leave one: that no formula reads the
   cell, and that the fix needs a number you did not see typed anywhere. When a planted cell's
   number was changed, the right number comes from the model: the cell it should link to, or what
   its siblings compute.
   A typed input is different from a formula: a value that only looks unusual for its row is the
   author's. Change its sign or scale only when a cell it must equal, or a total it must tie to,
   shows it is wrong. The same row's other periods are not that evidence: an input can differ by
   period. Leave it and say so. Stray typed text is the reverse: a word that labels nothing, in a cell
   with no row or column of its own, is clutter. Clear it.
   A What-If data table can lose its `TABLE()` when a workbook passes through another spreadsheet
   program, leaving its results as error constants. The `Anomalies` line "formula is only an error
   value … the data table at X spills less: the table's results were replaced by constants" names
   one. Restore the table: clear the extent the line names and enter, at X, the `=TABLE(…)` X
   already holds with its last two arguments set to the extent's rows and columns. Its results then
   follow the fixed model.

## 2. Fix — every instance, in the model's own style, nothing else

- Fix each cell by making it follow the pattern its neighbors already follow: copy the shape of
  the correct formula in the same row or column, adjusted for its position. Write it exactly as they
  do, keeping a leading `@` where theirs has one. Do not invent a new
  structure, add helper cells, or restructure a calculation that is not broken.
- Change only the cells that are wrong. Leave labels, layout, formatting and every correct formula
  exactly as they are; a fix that changes a correct cell's value is a new error.
- A hardcoded number that should be a formula becomes the formula the row's pattern gives — even if
  the typed number happened to be right.
- A typed number that equals an assumption defined elsewhere in the model — a tax rate, a growth
  rate, a date, a share count — is a hardcode even when its whole row is typed. Link it to the cell
  that defines it, the way the model already writes such links (`=Assumptions!D9`).
- When a fix changes values downstream, that is expected; do not then "fix" the downstream cells by
  hand. They follow from their own formulas.
- After every write, read what it produced: no new errors, the right addresses, every intended cell.

## 3. Check once, then save

The search ends before this step: the sweep in 4a covers every sheet and the list in 4b is settled.
If either is not finished, finish it now. Then make one `run` that returns, for the whole workbook:

1. Errors: the cells holding an error value that did not hold one in the input.
2. Every cell you changed: its address, its formula before and after, its value, and the formula of
   one neighbor that follows the row's pattern.
3. The `getRegions('anomalies')` lines still open in the rows you changed.

Read that one result against two questions. Is every change one you can name as a fix, with evidence
in its own row: an `Anomalies` line, or a cell that breaks the row's pattern or contradicts its
label? A row you changed only because it resembles a row you fixed is not evidence: restore it to
the input. Is each one WRONG in the input, or just DIFFERENT from how you would write it? If only
different, restore it.

If the result is clean, save. If it is not, correct what it shows, check those cells alone, and save.
Do not work values out a second way, read the sheets again, or check the same cells twice: a change
that passed this check is finished.

## 4. Save — the last step

`session_save` the session to `output.xlsx` in your working directory with `overwrite: true`. That
file is the only thing checked; nothing you do after saving counts, and nothing you leave unsaved
does either. Do not open or read the saved file. Then stop with a final answer of at most 60 words: the
kind of error and the ranges you changed. No tables, no list of checks, no notes on what you left.

The task:

Please audit and fix this file thoroughly. Errors may include but are not limited to: deleted rows causing #REF! errors, broken cross-sheet references, typos in sheet names, and cascading calculation failures. Fixes must be applied in the correct order - restoring structural elements before fixing dependent formulas.

Reference data: The model uses 3 scenario cases (Base, Upside, Downside). The active scenario case selector value is 1.

Note: After fixing all formulas, the debt schedule and sensitivity tables may still show #REF! due to stale cached values from the circular reference. To resolve: click any #REF! cell in the debt schedule, press F2 then Enter to force recalculation, then press Ctrl+Alt+F9 (or Cmd+Option+F9 on Mac) several times to let the iterative calculation converge.
