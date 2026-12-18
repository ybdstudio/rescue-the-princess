# HS dashboard config: Royal Screw Rescue

For the HS SDK dashboard. Keep these files out of the game folder when packing for TikTok (`hs-web pack` refuses a dashboard JSON inside the game folder).

- `royal-screw-rescue.hs-dashboard.json`: everything (`iaa_config` + `products`).
- `iaa_config.json`: paste into Ads Config → Edit raw JSON.
- `products.json`: Products → Import JSON.

Before pasting:
1. Replace every `ad_TODO_<label>` with the real TikTok ad unit id (`ad…`).
2. Confirm the Beans prices in `products.json` (draft: No Ads 99, Booster Pack S 10, Booster Pack L 30).

| Label | Type | Cooldown | Reward |
|---|---|---|---|
| rw_continue | rewarded | 30 s | effect: continue after losing |
| rw_unlock_slot | rewarded | 30 s | effect: one more tube slot |
| rw_win_x2 | rewarded | 30 s | effect: win bonus x2 |
| rw_get_clear | rewarded | 30 s | 1 Clear |
| rw_get_shuffle | rewarded | 30 s | 1 Shuffle |
| in_next_level, in_retry_level, in_restart, in_home, in_mid_break | interstitial | 33 s | none (level 1 ad-free in code) |

Other rewards: `share` 1 Clear per day; `tiktok_profile` and `tiktok_shortcut` 2 Clear + 2 Shuffle once each.
A 33 s interstitial cooldown keeps about 8 interstitials per 5 minutes (tested on the web build).
