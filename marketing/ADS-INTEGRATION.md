# Ad integration (rewarded ads)

The game calls `ADS.show(placement)` and expects a Promise<boolean> (true = reward earned).
To plug in a real SDK, define this before the game script:

```html
<script>
window.GameAds = {
  rewarded(placement) {            // return Promise<boolean>
    return new Promise(resolve => {
      // call your SDK here, e.g. showRewardedVideo({ onReward: () => resolve(true), onClose: () => resolve(false) })
    });
  }
};
</script>
```

Without `window.GameAds`, a 3-second test ad is shown.
The game pauses and its audio is muted while an ad plays.

| Placement | When it shows | Reward |
|---|---|---|
| booster_clear | Tap Clear after the 3 free uses are spent | Empties the tube once |
| booster_shuffle | Tap Shuffle after the 3 free uses are spent | Repaints the screws once |
| continue | "Tube is full" → Continue | Empties the tube and keeps playing |
| unlock_slot | Tap the locked tube slot, or "Unlock 1 more slot" on the lose screen | Opens the 5th tube slot for this level |
| win_x2 | "Claim x2" on the win screen | +1 extra booster (2 in total) |

## Interstitial ads

Define `window.GameAds.interstitial(placement)` returning a Promise that resolves when the ad closes.
Without it, a 2-second test ad is shown.

**Pacing target: 8 interstitials per 5 minutes** (one every ~37.5 s, counted from the start of the previous ad).
To change it, edit `ADS.GAP` (milliseconds) in the game script. It is set to 33000: a break usually comes a few seconds after the gap ends, so the real average is ~37 s, which is 8 per 5 min. Use 55000 for about 5 per 5 min.

Interstitials only appear at breaks, never in the middle of a tap or a roll:

| Placement | When |
|---|---|
| plate_drop | Right after a plate falls, once every screw has settled. A 1-second "Short break… Ad" notice shows first. This is what keeps the pace inside a long level. |
| next_level | Tapping "Next level" on the win screen |
| replay | Tapping "Replay level" after losing |
| restart | The restart button in the top bar |
| home | Going back to Home from the win screen or Settings |

Rules:
- Level 1 is ad-free (tutorial).
- No interstitial within 33 s of the previous one, or within 33 s after a rewarded ad ends.
- If a break comes up before the gap has passed, it is skipped, not queued. An ad never pops up later at a random moment.
- Counts per placement are kept in `ADS.stats` for debugging.
