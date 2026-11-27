
## Arcade scores (round 8)
Table `arcade_scores` (migration 0002). Guests submit 3-letter names, members use their username; banned users' scores are hidden from the boards automatically.
Moderation: `bob-admin.py arcade [--game g]` lists recent scores with ids; `arcade-hide ID` / `arcade-hide --name ABC [--game g]` hides, `arcade-unhide`, `arcade-delete ID` removes.
