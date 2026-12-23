# Persistent magic

Summons have a stable ID, owner, current/max HP, and absolute expiration minute in the hero save. On combat exit HP is synchronized; next combat restores living summons if there is room. Away or downed owners' summons do not follow until the owner is available. Removed/dead owners, defeated creatures and expired creatures lose their summons. The party HUD's Summons & Forms button displays time remaining and allows dismissal/reversion (during the hero turn in combat).

Limits: minimum 1, one per five points of derived Arcana or Spirit, at most 4 per caster across types and 8 across the party. Strong summons have tighter type caps. See js/persistent_magic.js for all 13 bestiary rules and fallback for custom item summons. Wraiths, skeletons, ghouls and shadow mastiffs: 2 days. Wolves/fey hounds: 3 days. Forest defenders and eldritch servitors: 2 days, max 2 of that type. Giants, fiends, nightmares and celestial avatars: 1 day, max 1. Swarms/custom: 1 day. The cap does not renew at dawn and summons do not heal just because another battle begins. Existing temporary rage, shield and attack buffs remain combat effects.

Wild Shape persists 1 day at levels 1–4, 2 at 5–9, 4 at 10–14, 7 at 15+. Re-entering combat restores the form without another activation heal or another daily charge. Reversion restores original weapon/movement and ends form combat bonuses. Time is measured from activation, not midnight. Save/load preserves remaining time. Normal daily-use rules remain.

Run scripts/check_persistent_magic.cjs for state and lifetime regression tests. Browser testing should cover multiple encounters, town and wilderness travel, camp rest, save/load and manual dismissal.
