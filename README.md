# Rescue the Princess

A screw-pin puzzle for phones (9:16). A princess, a prince or a royal pet is locked in a tower window behind bolted steel plates.
Tap screws to pull them out. They roll down two roofs into one tube, and **3 of the same colour in a row pop**.
A screw covered by another plate, even partly, is stuck. Drop every plate to set the hero free, before the tube fills up.

- **Art:** 3D characters and window set (Three.js r149, all procedural: no models or textures to download), 2.5D board.
- **Heroes:** levels cycle Princess → Prince → Royal pet (5 princesses, 4 princes, 5 pets).
- **Levels:** generated per level number, always solvable. Plates are layered and crossed over the window, and difficulty rises with the level.
- **Screens:** loading, home, how to play, settings (sound, music, vibration, HD graphics, reset progress), win and lose.
- **Monetisation:** rewarded ads (boosters after 3 free uses, continue, unlock tube slot, win x2) and interstitials paced at 8 per 5 minutes.
  See [marketing/ADS-INTEGRATION.md](marketing/ADS-INTEGRATION.md).

## Run

Open `index.html` in a browser (it loads `vendor/three.min.js`), or serve the folder:

```bash
python3 -m http.server 8000   # then open http://localhost:8000
```

One-file build, which runs offline and can be uploaded anywhere:

```bash
python3 scripts/build-single.py   # writes dist/rescue-the-princess.html
```

## Ad hooks (auto-play)

`index.html?hook=win|lose|near` plays the game by itself: a tapping hand, captions and an end card, for recording video ads.
Optional `&lvl=N` picks the level, and `&k=N` (near only) sets how many screws before the end the play turns careless.

| Hook | Default | What happens |
|---|---|---|
| `win` | level 4 | Clean solve, "Only 1% can save her!", celebration, end card |
| `lose` | level 7 | Careless taps fill the tube, "FAIL!", end card "Can you do better?" |
| `near` | level 3, k=5 | Perfect play until ~89%, then the tube fills: "SO CLOSE!", end card "Can you finish it?" |

Record a video (720x1280, 30 fps, needs Playwright and ffmpeg):

```bash
node scripts/record-hook.js win 40 4
node scripts/record-hook.js lose 30 7
node scripts/record-hook.js near 40 3 5
```

Videos, storyboard, ad script and store art are in [marketing/](marketing/).

## Files

- `index.html`: the whole game (HTML, CSS and JS in one file)
- `vendor/three.min.js`: Three.js r149 (MIT)
- `scripts/build-single.py`: builds the one-file offline version into `dist/`
- `scripts/record-hook.js`: records ad hook videos
- `marketing/`: ad script, storyboard, hook videos, loading and home art, ads integration guide
