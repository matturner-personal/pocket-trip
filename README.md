# Pocket Trip

A whole trip in your pocket, on a hand-drawn map that works with no signal. The example is three winter days in Paris with a pushchair.

**[Open the demo](https://matturner-personal.github.io/demo/pocket-trip/)** · [Read how it was made](https://matturner-personal.github.io/#pocket-trip)

<p>
  <img src="docs/screens/1.webp" alt="Day one" width="240">
  <img src="docs/screens/2.webp" alt="Day two" width="240">
  <img src="docs/screens/3.webp" alt="Day three" width="240">
</p>

## What it does

- A map you can drag and pinch, with each day's route drawn on it
- Timings that allow for a nap, and a line that shows where you are in the day
- Food stops, snack ideas and directions
- How to pay for every bus, metro and funicular ride
- Works offline once opened

## In the demo

Add your own dates and hotel under **Ideas**. They stay on your phone, and the tabs, directions and timings follow them.

## Run it

There is nothing to install or build. Serve the folder and open it in a browser:

```bash
python3 -m http.server
```

## How it's built

One HTML file, with the map drawn as SVG. No libraries and no map service.

| Where | What |
|---|---|
| `index.html` | The whole app. `FOOD` holds the places to eat and `DAYS` holds the stops |
| `sw.js` | Keeps the trip on the phone. Change its `VERSION` after an edit so installed copies update |

## Another city

Paris is the example. A different city needs its own stops, places to eat and tickets in `index.html`, and its own map drawing. The timings, days and layout stay the same.

## Good to know

Prices and opening hours were checked in November 2026. Look again before you go.

---

Part of [Made by Mat](https://matturner-personal.github.io), nine small apps made at home.
