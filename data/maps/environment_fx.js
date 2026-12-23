/* Default environmental effects by biome; battle_map_manifest.js may override per map. */
(function(g){"use strict";const O=g.OAKHAVEN ||= {};
  const BIOME_FALLBACK_FX = {
    volcano:  { effects: ["lava", "embers", "torches"], tint: "#f97316" },
    forest:   { effects: ["canopy", "birds", "leaves", "fireflies"], tint: "#84cc16" },
    plains:   { effects: ["canopy", "birds", "leaves", "dust"], tint: "#a3e635" },
    fey:      { effects: ["canopy", "fireflies", "leaves", "crystals"], tint: "#a78bfa" },
    coast:    { effects: ["water", "birds"], tint: "#38bdf8" },
    harbor:   { effects: ["water", "birds", "torches"], tint: "#38bdf8" },
    swamp:    { effects: ["water", "fireflies", "mist", "spores"], tint: "#4ade80" },
    cavern:   { effects: ["crystals", "spores", "mist"], tint: "#c084fc" },
    arctic:   { effects: ["snow", "aurora", "crystals"], tint: "#7dd3fc" },
    desert:   { effects: ["sand", "dust", "torches"], tint: "#fbbf24" },
    crypt:    { effects: ["mist", "torches", "dust"], tint: "#94a3b8" },
    dungeon:  { effects: ["torches", "mist", "dust"], tint: "#fb923c" },
    ruins:    { effects: ["birds", "leaves", "dust"], tint: "#fcd34d" },
    tower:    { effects: ["arcane", "crystals", "torches", "dust"], tint: "#818cf8" },
    city:     { effects: ["birds", "dust", "torches"], tint: "#fde047" },
    rooftops: { effects: ["birds", "mist", "embers"], tint: "#f59e0b" },
    tavern:   { effects: ["torches", "embers", "dust"], tint: "#fb923c" }
  };


O.EnvironmentFX={BIOME_FALLBACK_FX};
})(window);
