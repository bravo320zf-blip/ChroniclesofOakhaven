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
