# Wrap-up, 26 December 2026

The trading page works. Checked on `main` at `b022680`. No page or code was changed.

## Works

The path: a visitor opens `/trading/`, sets the three costs and a late entry, reads what is left of $100, opens a tool page and runs its demo.

Run it from the root of the repo, then open `http://localhost:8080/trading/`:

```
npx http-server -p 8080 -c-1
```

Evidence from tonight:

- The path ran in a real browser: $12 spread, $7 slippage, $11 fees and 30 minutes late leave $38. Both demos opened with their data. Pictures are in `wrapup/`.
- A fresh checkout installed, built and started. The build gave exactly the committed files, and the path ran there with the same result (`wrapup/path-output.txt`; its one FAIL is the tab icon below).
- Every value of the sums and every reachable state passed (`verify/every.mjs`, `verify/statement.mjs`), and the pages match their source (`build.mjs --check`).
- All ten browser parts of `check.mjs` passed, 146 checks with real mouse, touch and keyboard. The part `start` needed more time than its limit, see below.
- All 29 outside links on the pages answered.

## Cut

Nothing. No feature was found half done, and no button or link leads to a dead end. The "brief on your phone" button in the Mini Bloomberg demo cannot send from a hosted copy, and it says so and gives the start command.

## Known problems

- The part `start` of `check.mjs` ran out of its 75 seconds twice on this busy computer. With 200 seconds and nothing else changed, all 14 of its checks passed. The page itself is fine.
- The Mini Hedge Fund demo has no tab icon, so the browser logs one missing file (`/favicon.ico`). Nothing visible breaks.
- The Mini Hedge Fund demo is a saved copy from 24 December and does not update. It says so at the top.
- Not tested: real phones, Safari, Firefox, sound, and the frame rate check (`speed`), which needs a quiet computer.

## Left to do

1. Give the Mini Hedge Fund demo a tab icon, in its own repo, then renew the copy with `trading/_src/demos.mjs`.
2. Raise the 75 second limit of a single part in `trading/_src/check.mjs`, or split `start` in two.
3. Try the page on a real iPhone and a real Android phone.

## Time

No deadline was given, so it was 60 minutes, until 01:00. Finished at 00:51, 9 minutes spare.
