# Random encounter scene composition

All 63 encounter IDs have authored scene profiles in `data/maps/outskirts_encounters.js`. The 76 prop scales in `js/living_encounters.js` are relative to a map tile (hero diameter ~0.88). Static scenes choose a rotated composition based on reachable grid cells, exit/landmark clearance, road geometry, party spawn clearance and a cached conservative visual suitability sample of the current painted frame. This is a placement heuristic, not a semantic terrain mask. Invalid layouts are skipped rather than overlapping scenery. Moving merchant events retain their validated road routes; carts have larger footprints and follow farther behind. Original assets are unchanged. No encounter story, loot, difficulty or combat rules were edited.

Caged owlbear: a heavy cage and a small nearby trap, not a full-size den. Actor-only patrols no longer spawn an unrelated glowing cairn. Mundane props no longer emit a generic enchantment glow when not hovered.

Visual QA: verify across forest, swamp, snow, coastal and volcanic road variants. Heuristic placement may still need hand-authored exclusions for unusual painted landmarks; preserve the full scene footprint when adding such exclusions.
