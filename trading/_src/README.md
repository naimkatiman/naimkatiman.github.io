# The trading pages

`/trading/` is one instrument with five modules, one for each tool, and a readout that shows what is left of a posted $100.
Folders that start with `_` are not published by GitHub Pages, so this folder is source only.

## See it

Any static server works for looking at it, from the root of the repo:

```
npx http-server -p 8080 -c-1
```

Then open `http://localhost:8080/trading/`. Opening the file directly does not work: browsers block modules there, and the page falls back to the list.

## Change it

| To change | Edit | Then run |
|---|---|---|
| Words, commands and links of the tools | `tools.mjs` | `node trading/_src/build.mjs` |
| The landing page around the instrument | `home.mjs`, `app/app.css` | `node trading/_src/bundle.mjs && node trading/_src/build.mjs` |
| The tool pages | `build.mjs`, `../assets/tool.css` | `node trading/_src/build.mjs` |
| A hand-drawn tool page (Mini Hedge Fund) | `pages/<slug>.html`, plus the page's own CSS and JS beside its index.html | `node trading/_src/build.mjs` |
| The instrument | `app/` | `node trading/_src/bundle.mjs` |
| Colours and typeface of every page | `../assets/type.css` | nothing |

`bundle.mjs` needs three.js and esbuild in the versions that `package.json` in this folder names. `npm install` here gets them. Without that it looks in the folder that `LAB_TOOLS` names, or in `_tools` beside this repo. `check.mjs` and `pictures.mjs` use Playwright from this folder too. Run `npx playwright install chromium` here once for its browser. Without `npm install` they look in the folder that `LAB_PLAYWRIGHT` names, or in `~/.100x`.

After a change to how the instrument looks, draw its pictures again (first view, tool pages, share cards) while a server runs:

```
node trading/_src/pictures.mjs http://localhost:8080/trading/
```

## Where things are

- `app/core/` holds every rule and number, without any drawing. `statement.js` is the sum behind the big readout.
- `app/modules/` holds the six modules: three by two on a wide window, two by three on a tall one, one column on a phone. `kit.js` has the parts they share: plate, readout, keys and faders.
- `app/studio.js` is the light: two soft lamps measured on the graphics chip, a light studio and a dark one.
- `app/hands.js` decides who gets a press: a control, the camera or the page. `app/probe.js` answers the checks.
- `app/camera.js` turns, zooms and moves the view. `app/page.js` is everything in HTML.
- State goes one way: a hand or a key changes it in `main.js`, and every module and line of text reads it.

Red means money taken and nothing else.

## Check it

```
node verify/every.mjs                                             every value of the sums
node verify/statement.mjs                                         every reachable state
node trading/_src/build.mjs --check                               pages up to date, no missing file
node trading/_src/check.mjs http://localhost:8080/trading/        real mouse, touch and keyboard, about three minutes
node trading/_src/check.mjs http://localhost:8080/trading/ phone  one part: sums hands camera start phone plain tools sizes low fit
node trading/_src/check.mjs http://localhost:8080/trading/ speed  frame time, on a quiet machine
```

Run the checks against `npx http-server`. The one-line Python server turns requests away when two browsers load at once, and the checks count that as an error.

The island that was here before is in the tag `trading-v21`.

## Prompt vs Market

`prompt-vs-market/` is a copy of another project's finished page, and `VERSION.txt` in it names the commit. Don't edit it here. In a checkout of `naimkatiman/prompt-vs-market`, run `npm run build`, copy `dist/` over the folder, then run `node trading/_src/build.mjs --check`.

## Thesis Loop

`thesis-loop/` is a built copy of another project's page, replay only, and `VERSION.txt` in it names the commit. Don't edit it here. Run `node trading/_src/thesis-loop.mjs path/to/thesis-loop` with a checkout of `naimkatiman/thesis-loop`, then `node trading/_src/build.mjs --check`.

## Licence

The trading pages (`trading/`) and their checks (`verify/`) are [MIT licensed](../LICENSE). These parts keep the terms of their own authors:

- The Barlow typeface in `assets/fonts/`: SIL Open Font License 1.1, in `assets/fonts/OFL.txt`.
- three.js, inside `app/app.js` and the Mini Bloomberg demo: MIT, by the three.js authors.
- `thesis-loop/`: MIT, except its recorded prices, which are Coin Metrics data under CC BY-NC 4.0 (**no commercial use**), and its typeface. See its `licences.txt`.
- `prompt-vs-market/`: MIT, with the licences of three.js and its typefaces in `licences.txt`.
- The two copies of tools in `mini-bloomberg/demo/` and `mini-hedge-fund/demo/`: the licence of their own repositories, both MIT. The typefaces inside them (Inter, JetBrains Mono and Barlow) are under the SIL Open Font License 1.1.
