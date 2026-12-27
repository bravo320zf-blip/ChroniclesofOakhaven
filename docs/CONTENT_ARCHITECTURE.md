# Content architecture

Use the registry and existing content packs for authored items, abilities, spells, classes, subclasses, quests, NPCs, skills and recipes. This change moves additional editable data out of the renderer/engine:

| Content | Canonical source |
| --- | --- |
| Difficulty modes, challenge modifiers, guild/progression costs, shared equipment slots, party and skill-check limits | data/rules/game_rules.js |
| Companion class stat profiles, preferred builds, names, personalities and recruitment dialogue | data/classes/companion_profiles.js |
| Authored collision masks, per-art water centerlines/exclusions, water mode defaults | data/maps/terrain_profiles.js |
| Default map FX by biome | data/maps/environment_fx.js |
| Per-battle-map collision and FX | data/maps/battle_map_manifest.js |
| Rarity ranks and loot weights | js/registry.js (forge now consumes the shared rank) |

Data modules load after the registry and before their consumers. Keep encounter-specific narrative, runtime state, rendering and procedural algorithms in their owning systems. Add content by extending the relevant data pack rather than copying the engine's formulas. Do not change saved identifiers when editing records.

## Character progression

`data/rules/progression.js` centralizes the XP curve, progression modes and source-specific reward multipliers. Standard requires `150 * level + 15 * level * (level - 1)` XP to advance. Fast, Standard, Epic and Legendary multiply requirements by 0.5, 1, 2 and 4 respectively (rounded per level). Hero and companions use the same selected mode and the existing level-20 cap from GameRules. Random events, wilderness discoveries, and roadside finds retain their current XP and loot. Authored quest combat and skill/choice XP receive 1.5x, boss and completion XP 2x; existing reward modifiers remain in place. Temporary encounters and quest-discovery wrappers are excluded. Creation and the in-game menu select the pace; changing modes preserves current levels and approximately the same fraction of XP progress. Old saves default to Standard with current levels and XP intact; completed max-level heroes are not de-leveled. No mandatory quest gates. The balance targets are provisional until playtested.
