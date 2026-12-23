# Central bestiary

The canonical creature combat data is in `data/maps/summon_bestiary.js` (the original filename is retained for existing tooling). It is loaded immediately after the registry and before any content pack.

- `OAKHAVEN.Bestiary.enemies`: named hostile creature profiles. Edit their base HP, AC, attack, damage, resistances, vulnerabilities, undead flags and abilities here. The generated IDs are permanent: **do not change the key when rebalancing a creature**. Distinct encounter variants retain their original values and keys.
- `OAKHAVEN.Bestiary.summons`: named summon templates. The legacy `OAKHAVEN.summonBestiary` remains an alias for compatibility.
- `OAKHAVEN.Bestiary.customSummons`: item-specific creature definitions with existing stable `custom:<name>` save keys.
- `OAKHAVEN.Bestiary.ambushes` and `scaleRoadStats`: procedural road encounter identities and shared scaling.
- `Bestiary.getEnemy(id)` returns a fresh copy for encounter use. Encounter narrative, rewards, loot rolls, positioning, difficulty scaling, and dynamic modifiers stay with the encounter rather than the base creature.
- `Bestiary.getSummon(key)` and `Bestiary.resolve(ability, options)` supply summon profiles and caster-adjusted stats to VTT combat and previews. Set `summonKey` on a spell, ability, or item instead of embedding a second creature definition. A legacy embedded summon is accepted for older content.
- `Bestiary.previewHtml(ability, options)` renders the shared responsive stat card with art, HP, AC, movement, attack, damage, range, duration and special effects. Before character creation it displays base stats and scaling notes; on the sheet it uses the selected character's current derived stats and bonuses.

Wild Shape forms use percentage-based player transformation modifiers in `data/classes/wild_shape_forms.js`, not hostile or summon stat blocks. Art and footprint manifests remain separate from balance stats. Runtime-spawned variants and procedural encounters retain contextual scaling rather than being flattened to fixed HP.

Validation: run `node scripts/check_bestiary.cjs`, `node scripts/check_subclasses.cjs`, `node scripts/check_persistent_magic.cjs`, `node scripts/check_creature_art.cjs`, `node scripts/check_encounter_scenes.cjs` and browser test character creation, mobile sheets, actual summoned ally combat, and loading old saves.
