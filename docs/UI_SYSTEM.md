# Oakhaven Unified UI System v2

The UI Forge is the visual reference: [open it](../ui-library.html). The game continues to use its existing UI, layout, and game logic. The unified stylesheet is now loaded by the live game, with compatibility aliases in the legacy CSS; new screens should use the opt-in `oh-ui-*` classes. Migrate existing screens individually, retaining all IDs, data attributes, event handlers, and state.

## Files
- `css/oakhaven_components.css` — canonical colors, art URLs, typography, spacing, responsive components.
- `assets/ui/asset-index.json` — 73 dedicated UI originals, 30 atlas cell coordinates, and 3470 visual file paths in total; refreshed from the repository plus new utility icons. 4962 voice assets are counted, not duplicated or loaded.
- `ui-library.html` — interactive component gallery and searchable paginated asset vault.
- `css/oakhaven_ui_library.css`, `js/oakhaven_ui_library.js` — isolated gallery presentation and behavior.

## Component contract
| Component | Class |
|---|---|
| Resizable carved wood panel | `oh-ui-panel`, `oh-ui-panel--compact` |
| Recessed card / parchment | `oh-ui-card`, `oh-ui-parchment` |
| Title / layout | `oh-ui-heading`, `oh-ui-stack`, `oh-ui-row`, `oh-ui-grid` |
| Button | `oh-ui-button` + `--primary`, `--secondary`, `--gold`, `--danger`, `--small` |
| Icon and equipment slot | `oh-ui-icon`, `oh-ui-icon--large`, `oh-ui-slot`, `oh-ui-crest` |
| Field / select | `oh-ui-label`, `oh-ui-field`, `oh-ui-select` |
| Rarity | `oh-ui-rarity` + `data-rarity="common|uncommon|rare|epic|very rare|legendary"`, `oh-ui-badge` |
| HUD / progress | `oh-ui-pill` + color modifier, `oh-ui-meter` + `--mana` or `--xp` |
| Tabs | `oh-ui-tabs`, `oh-ui-tab` with `aria-selected` |
| Inventory | `oh-ui-item`, `oh-ui-item-info`, `oh-ui-item-thumb`, `oh-ui-item-title`, `oh-ui-item-actions`, `oh-ui-transfer` |
| Notice / dialog | `oh-ui-notice` + `--success`, `--info`, `--danger`; native `dialog.oh-ui-dialog` |
| Inspect text / divider | `oh-ui-tooltip-text`, `oh-ui-divider` |
| Heroic atlas sprite | `oh-ui-heroic-icon` with percentage position vars |

Modifiers are complete class names, e.g. `oh-ui-button oh-ui-button--primary`. Components are presentation only; game actions are still bound by the game engine. The gallery demonstrates keyboard-operable tabs, native modal, transfer picker, and resizable panel.

## Artwork rules
- The 360×360 wooden panel uses a 100px source slice, with 28px desktop and 22px phone rendered edges. Repeat the 256×256 wood texture, not the whole panel. Individual corners, edges, rivet, moss and nameplate are cataloged for custom construction.
- The existing button slices use 20 / 42 / 20 / 42 source pixels; parchment plaques use 22 / 30 / 22 / 30; pills use 14 / 26 / 14 / 26.
- Crest original is 294×163. Use height:auto/object-fit:contain; the Heroic Souls emblem uses the square atlas cell. Never stretch either.
- The Heroic atlas is 1374×1145. See the manifest for exact 216×216 source rectangles. Do not divide it into equal fractional cells.
- Never duplicate item portraits, token art, maps, or UI art. Reference paths relative to the page (CSS art paths are relative to CSS).
- Keep dark wood/metal controls legible against their background. Rarity must include text; icon-only interactive controls require accessible names.
- Use 44px touch targets, `min-width:0`, wrapping labels, and `minmax(0,1fr)` for flexible grid tracks. Avoid fixed-height item cards and horizontal scrolling on phones. Honor reduced motion.
- No new equipment slots or rarities are introduced into gameplay by this library.

## Migration and validation
1. Use the existing legacy UI as the baseline; add the new components to one screen at a time.
2. Retain responsive CSS, engine hooks, keyboard bindings, saves, and accessibility semantics.
3. Check 320/375/414/768/1280px widths, text scale and keyboard focus, then real devices.
4. When artwork changes, refresh the asset index and bump stylesheet/script cache versions as appropriate.

The library has no dependency on Tailwind or game state. The font families are the same as the live game, with system/serif fallbacks. The visual reference can be served through GitHub Pages; a raw file:// page cannot reliably fetch its JSON manifest.

## Live-game integration (v2)
The game body opts into the Forge with `data-oh-ui="forge"`. The shared stylesheet now owns panel, recessed card, button, tab, meter, field, focus and notification visual recipes. Legacy classes and generated templates receive these recipes through tokens and visual-only compatibility selectors. Explicit `oh-ui-*` classes remain preferred for new screens. No global layout reset is used.

- `js/oakhaven_ui_assets.js` is a synchronous lookup of UI filenames and Heroic atlas coordinates derived from the catalog. HUD, equipment, and Heroic node rendering consume it.
- `assets/ui/icons/` contains ten bronze utility SVGs (save, folder, transfer, add, lock, unlock, search, filter, trash, check). They are functional vector artwork, not new painted illustrations. Pair icons with visible labels or accessible names.
- The existing Owl token is indexed. No original art is duplicated.
- Skin coverage includes creation/launch, character sheets, inventory, shops, vault, crafting, guild, inn, temple, recruitment, adventure choices, combat controls, party HUD, journal/map, Heroic Souls, Wild Shape/summons, rest controls, notifications, help/manual, settings, save/import/export and dialogs. Canvas terrain, combat VFX, portrait art, action semantics, and game mechanics retain their specialized implementation.
- Not every old template is rewritten to explicit component markup; compatibility is intentional to preserve dynamic controls and responsive geometry. Browser/device QA remains required.
