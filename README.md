# Aurora Courier: Night Mail Run

[![make.fun](https://make.fun/badge/best-flight-game-20261220-1200.svg)](https://make.fun/bounty/best-flight-game-20261220-1200) [![rank](https://make.fun/badge/best-flight-game-20261220-1200/newmrd0003-create/best-flight-game-20261220-1200/rank.svg)](https://make.fun/bounty/best-flight-game-20261220-1200/leaderboard) [![reward](https://make.fun/badge/best-flight-game-20261220-1200/newmrd0003-create/best-flight-game-20261220-1200/reward.svg)](https://make.fun/bounty/best-flight-game-20261220-1200)

You are the night-mail pilot for three snowbound villages, flying a little red
ski-plane under the aurora borealis. Chase-view pseudo-3D flight over a frozen
fjord, lantern-lit villages, pine forest and a frozen lake — then a blizzard
pass with real crosswind gusts, then a dawn run over the high peaks as the
aurora fades. Thread the glowing light gates in order, drop your parcels onto
the pink village targets, and bring her home to the mail depot before first
light.

One static file (`game/index.html`), canvas 2D, inline CSS/JS, no libraries,
no network requests — it plays fully offline in desktop Chrome. Sound is
synthesised live with WebAudio: an engine note that follows the throttle,
gate chimes that rise with your combo, a parcel-drop whistle, collision
thuds, a stall warning beeper and a finish fanfare.

## How to play

- Fly through the highlighted golden light gate; the arrow, distance readout
  and route map (top right) point to it. Gates must be taken in order —
  clipping the frame costs hull, missing one breaks your combo.
- Dead-centre hits pay a PERFECT bonus, and gates taken in quick succession
  build a combo multiplier up to ×8.
- Press **X** (or **B**) over a village to drop a parcel under a little
  parachute. It drifts with your speed and the wind, so lead the target:
  bullseyes pay 650, the outer ring 260. You carry two spares per route.
- Mind the instruments: too slow and you stall (nose drops, warning sounds —
  dive and add power). Fuel drains with throttle and boost; green fuel cans
  top up fuel and boost. Run dry and you glide.
- Snow, mountainsides and gate frames damage the hull. In the blizzard,
  crosswind gusts shove you sideways — crab into them and watch the WIND
  readout under the compass.
- Three routes — Fjord of Lanterns (8 gates, 2 parcels), Blizzard Pass
  (10 gates, 3 parcels, crosswind), Dawn over the Peaks (12 gates,
  3 parcels) — with a timer and par time, score, star rating per route
  (9 stars total) and a persistent best-night score.

## Controls

| Input | Action |
|---|---|
| ← → or A / D | Bank left / right |
| ↑ ↓ or W / S | Climb / dive |
| Mouse drag | Steer (optional) |
| Shift / Ctrl (or + / −) | Throttle up / down |
| Space (hold) | Boost (limited meter) |
| X or B | Drop parcel |
| Enter | Take off / next route |
| P or Esc | Pause |
| R | Restart route |
| M | Mute |
| H | Help overlay |

The HUD shows score, combo, gates, parcels and timer, a compass strip with
heading and wind, a route minimap, and a lit instrument panel: attitude
indicator, airspeed and altimeter dials, ALT / SPD / HDG / V/S readouts with
a vertical-speed tape, and throttle / fuel / hull / boost bars.

## Run it

Play locally (Node 22, no dependencies):

```sh
node serve.ts
# open http://localhost:8080
```

Build the make.fun dossier locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Screenshots are staged deterministically through the game's own renderer:
`game/index.html?shot=title|play|gate|end&seed=7` (see `shots.json`).

## License

MIT — see [LICENSE](LICENSE).
