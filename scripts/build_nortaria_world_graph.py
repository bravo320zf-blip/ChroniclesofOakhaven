"""Build deterministic, bidirectionally symmetric Nortaria World Graph -> data/maps/nortaria_world_graph.js."""

import json
import math
import zlib
from collections import deque
from datetime import datetime, timezone
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
BLUEPRINT_PATH = REPO / "scripts" / "nortaria_world_blueprint.json"
OUT_JS_PATH = REPO / "data" / "maps" / "nortaria_world_graph.js"

CARDINAL_VECS = {
    "east": (1.0, 0.0),
    "west": (-1.0, 0.0),
    "south": (0.0, 1.0),
    "north": (0.0, -1.0),
}
OPP_DIR = {
    "north": "south",
    "south": "north",
    "east": "west",
    "west": "east",
}
DIR_META = {
    "north": ("⬆️", "North"),
    "south": ("⬇️", "South"),
    "east": ("➡️", "East"),
    "west": ("⬅️", "West"),
}

SETTLEMENT_TYPES = {"village", "town", "capital_city", "starter_village"}

NORTARIA_TO_ENCOUNTER_BIOME = {
    "emerald_heartland": "thornwood",
    "sylvan_canopy": "thornwood",
    "shadowfen": "ruins",
    "highland_moors": "ruins",
    "ironreach": "ruins",
    "ashlands": "ruins",
    "mystic_reach": "cliffs",
    "frostbound_marches": "cliffs",
}

POI_ICONS = {
    "starter_village": "🏘️",
    "village": "🏡",
    "town": "🏘️",
    "capital_city": "👑",
    "fortress": "🏰",
    "ruin": "🏚️",
    "dungeon": "🪦",
    "landmark": "🪨",
    "pass": "⛰️",
}

POI_DESCS = {
    "briarwatch": "A thorny frontier border village guarding the western emerald meadows beyond Oakhaven.",
    "riverwood": "A tranquil timber-and-mill village spanning the winding Riverwood fork.",
    "stonebridge": "A Delta village perched between twin arched stone bridges on the border of the Shadowfen.",
    "bramblewood": "A secluded woodland hamlet ringed by thorny bramble thickets and ancient oaks.",
    "millers_crossing": "A busy granary crossing spanning a shallow cobbled river ford northwest of Oakhaven.",
    "whispering_crypts": "Moss-draped barrow hillsides where ancient iron-gated stairways descend beneath the emerald turf.",
    "emberton": "A warm sandstone hearth-square village nestled along the eastern Crown Reach highway.",
    "aethelgard_ruin": "A sunken marble colonnade overgrown with emerald ivy along the approach to Crown Reach.",
    "crown_reach": "The fortified royal capital of Nortaria at the confluence of the emerald riverlands.",
}

POI_SCENES = {
    "poi_whispering_crypts": [
        { "id": "sz_crypts", "sceneId": "scene_whispering_crypts", "icon": "🕯️", "label": "Warden's Barrow Niche", "spotDc": 10, "x1": 8, "y1": 5, "x2": 9, "y2": 5, "walkTo": { "x": 8, "y": 5 } }
    ],
    "poi_aethelgard_ruin": [
        { "id": "sz_aethelgard", "sceneId": "scene_aethelgard_ruin", "icon": "🏛️", "label": "Flooded Mosaic Plinth", "spotDc": 11, "x1": 8, "y1": 5, "x2": 9, "y2": 5, "walkTo": { "x": 8, "y": 5 } }
    ],
    "poi_sunken_keep": [
        { "id": "sz_sunken_keep", "sceneId": "scene_sunken_keep", "icon": "🗝️", "label": "Half-Submerged Postern Lock", "spotDc": 12, "x1": 8, "y1": 5, "x2": 9, "y2": 5, "walkTo": { "x": 8, "y": 5 } }
    ],
    "poi_standing_stones_of_elen": [
        { "id": "sz_elen_stones", "sceneId": "scene_standing_stones", "icon": "✨", "label": "Humming Ley-Obelisk", "spotDc": 11, "x1": 8, "y1": 5, "x2": 9, "y2": 5, "walkTo": { "x": 8, "y": 5 } }
    ],
    "poi_dun_kaelen_ruin": [
        { "id": "sz_dun_kaelen", "sceneId": "scene_dun_kaelen_ruin", "icon": "🔔", "label": "Cracked Highland Watch-Bell", "spotDc": 13, "x1": 8, "y1": 5, "x2": 9, "y2": 5, "walkTo": { "x": 8, "y": 5 } }
    ],
    "poi_misty_loch": [
        { "id": "sz_misty_loch", "sceneId": "scene_misty_loch", "icon": "⚓", "label": "Lochside Driftwood Cache", "spotDc": 12, "x1": 7, "y1": 5, "x2": 8, "y2": 5, "walkTo": { "x": 7, "y": 5 } }
    ],
}

CUSTOM_POI_LANDMARKS = {
    "poi_whispering_crypts": { "type": "waystone", "name": "Barrow Boundary Stone", "icon": "🏛️", "desc": "Channel carried gold safely back to your Oakhaven Vault through ancient protective wards." },
    "poi_aethelgard_ruin": { "type": "waystone", "name": "Aethelgard Ley-Conduit", "icon": "🏛️", "desc": "Ancient capital-era ley runes that safely transmit carried coin into your Oakhaven Vault." },
    "poi_standing_stones_of_elen": { "type": "waystone", "name": "Elen Star-Obelisk", "icon": "🏛️", "desc": "A singing highland monolith attuned to send carried gold safely to your Oakhaven Vault." },
    "poi_starfall": { "type": "waystone", "name": "Starfall Arcane Focus", "icon": "🏛️", "desc": "An astrally anchored prism that vaults your carried gold safely back to Oakhaven." },
    "poi_aetheris": { "type": "waystone", "name": "Aetheris Ley-Spire", "icon": "🏛️", "desc": "A high-order spire conduit capable of banking your gold straight to your Oakhaven Vault." },
    "poi_glaciers_vault": { "type": "waystone", "name": "Glacier's Sealed Obelisk", "icon": "🏛️", "desc": "An ancient northern vault seal that safely forwards coin to your Oakhaven Vault." },
}


ALL_DIRS = {"north", "south", "east", "west"}

# Ground truth from visual audit of each generated Ring 1 POI battlemap: only these edges have a painted road/bridge.
POI_ALLOWED_EXITS = {
    "poi_stonebridge": {"west", "south"},
    "poi_bramblewood": {"south", "west", "east"},
    "poi_millers_crossing": {"west", "east", "south"},
    "poi_whispering_crypts": {"west", "south", "east"},
    "poi_crown_reach_02": {"north", "west", "east"},
}

# Painted road mouths that are NOT in the default centered band (grid is 18x12).
POI_EXIT_SPOTS = {
    "poi_riverwood": {
        "west": {"x1": 0, "y1": 5, "x2": 1, "y2": 7, "walkTo": {"x": 0, "y": 6}, "spawn": {"x": 2, "y": 6}},
        "east": {"x1": 16, "y1": 4, "x2": 17, "y2": 6, "walkTo": {"x": 17, "y": 5}, "spawn": {"x": 15, "y": 5}},
        "north": {"x1": 1, "y1": 0, "x2": 3, "y2": 1, "walkTo": {"x": 2, "y": 0}, "spawn": {"x": 2, "y": 2}},
        "south": {"x1": 14, "y1": 10, "x2": 17, "y2": 11, "walkTo": {"x": 16, "y": 11}, "spawn": {"x": 15, "y": 9}},
    },
    "poi_millers_crossing": {
        "south": {"x1": 10, "y1": 10, "x2": 12, "y2": 11, "walkTo": {"x": 11, "y": 11}, "spawn": {"x": 11, "y": 9}},
    },
    "poi_crown_reach_02": {
        "west": {"x1": 0, "y1": 2, "x2": 1, "y2": 4, "walkTo": {"x": 0, "y": 3}, "spawn": {"x": 2, "y": 3}},
        "east": {"x1": 16, "y1": 2, "x2": 17, "y2": 4, "walkTo": {"x": 17, "y": 3}, "spawn": {"x": 15, "y": 3}},
    },
}


def supported_exits(node: dict) -> set[str]:
    """Exits actually painted on the image the node displays."""
    img = node.get("img", "")
    if "straight_ew" in img:
        return {"west", "east"}
    if "straight_ns" in img:
        return {"north", "south"}
    for branch, main in {"n": {"east", "west"}, "s": {"east", "west"},
                         "e": {"north", "south"}, "w": {"north", "south"}}.items():
        if f"_fork_{branch}_" in img:
            return main | {d for d in ALL_DIRS if d.startswith(branch)}
    if "fork_t" in img:
        return {"west", "east", "north"}
    if "crossroads_4way" in img:
        return set(ALL_DIRS)
    return set(POI_ALLOWED_EXITS.get(node["id"], ALL_DIRS))


def deterministic_variant(node_id: str, forbidden: set[int]) -> int:
    """Pick 1..5 deterministically while avoiding adjacent collisions."""
    base = (zlib.crc32(node_id.encode("utf-8")) % 5) + 1
    for offset in range(5):
        cand = ((base - 1 + offset) % 5) + 1
        if cand not in forbidden:
            return cand
    return base


def choose_template(exit_dirs: set[str]) -> str:
    """Select the exact painted trail template matching a node's active cardinal exits."""
    if exit_dirs == {"west", "east"}:
        return "straight_ew"
    if exit_dirs == {"north", "south"}:
        return "straight_ns"
    if exit_dirs == {"west", "east", "north"}:
        return "fork_t"
    return "crossroads_4way"


# The variant number selects the landmark when multiple sites share a junction shape.
LANDMARKS = {
    "poi_standing_stones_of_elen": 2, "poi_greyhaven_port": 3,
    "poi_shrouded_lochs": 4, "poi_highpass_keep": 2, "poi_icewind_vale": 2,
}


def biome_road(node: dict) -> str | None:
    biome = node["biome"]
    if biome in ("emerald_heartland", "shadowfen"):
        return None
    dirs = set(node["exits"])
    variant = LANDMARKS.get(node["id"], node.get("variant", 1))
    if len(dirs) == 4:
        shape = "crossroads_4way"
    elif len(dirs) == 3:
        branch = next(d for d in dirs if OPP_DIR[d] not in dirs)
        shape = "fork_" + branch[0]
    elif len(dirs) == 2 and dirs in ({"north", "south"}, {"west", "east"}):
        shape = choose_template(dirs)
    else:
        return None  # Bends and dead ends use full paintings in nortaria_layouts.js.
    return f"images/interiors/nortaria/trails/{biome}_{shape}_v{variant}.webp"


def resolve_existing_art(target_rel: str, biome: str, template: str, variant: int) -> tuple[str, bool]:
    """Return (existing_img_path, has_final_art) guaranteeing zero missing files on disk."""
    target_path = REPO / target_rel
    if target_path.exists():
        return target_rel, True

    # Never substitute a straight road for a node that needs perpendicular exits.
    candidates = [
        f"images/interiors/nortaria/trails/{biome}_{template}_v{variant}.jpg",
        f"images/interiors/nortaria/trails/emerald_heartland_{template}_v{variant}.jpg",
    ]
    if template in ("straight_ew", "straight_ns", "fork_t"):
        candidates.append(f"images/interiors/nortaria/trails/emerald_heartland_{template}_v1.jpg")
    else:
        candidates += [
            f"images/interiors/nortaria/trails/{biome}_crossroads_4way_v{variant}.jpg",
            f"images/interiors/nortaria/trails/emerald_heartland_crossroads_4way_v{variant}.jpg",
            "images/interiors/nortaria/trails/emerald_heartland_crossroads_4way_v1.jpg",
        ]
    for cand in candidates:
        if (REPO / cand).exists():
            return cand, False
    raise FileNotFoundError(f"No fallback art found on disk for {target_rel}")


def best_exit_dirs(dx: float, dy: float) -> list[str]:
    """Order cardinal directions by alignment with vector (dx, dy)."""
    scored = []
    for d, (vx, vy) in CARDINAL_VECS.items():
        scored.append((dx * vx + dy * vy, d))
    scored.sort(key=lambda item: (-item[0], item[1]))
    return [d for _, d in scored]


def main() -> None:
    bp = json.loads(BLUEPRINT_PATH.read_text(encoding="utf-8"))
    biomes = bp["biomes"]
    biome_by_id = {b["id"]: b for b in biomes}
    locations = bp["locations"]
    loc_by_id = {l["id"]: l for l in locations}
    routes = list(bp["routes"])

    # Ensure painted north road from Oakhaven -> Whispering Crypts exists in routes
    has_oak_crypt = any(
        {r["from"], r["to"]} == {"oakhaven_village", "whispering_crypts"}
        for r in routes
    )
    if not has_oak_crypt:
        routes.insert(2, {
            "from": "oakhaven_village",
            "to": "whispering_crypts",
            "biome": "emerald_heartland",
            "travelType": "road",
            "distanceMaps": 2,
        })

    nodes: dict[str, dict] = {}

    # 1. Create home town + trailhead nodes
    oak_loc = loc_by_id["oakhaven_village"]
    nodes["oakhaven"] = {
        "id": "oakhaven",
        "nodeType": "town",
        "parentLocId": "oakhaven_village",
        "name": "Oakhaven Village",
        "icon": "🏘️",
        "biome": "emerald_heartland",
        "legacyEncounterBiome": "thornwood",
        "ring": 0,
        "mapPos": dict(oak_loc["mapPos"]),
        "isSettlement": True,
        "desc": "Your frontier home base in Nortaria's Emerald Heartland — Inn, Market, Forge, Vault, Guildhall, and Temple of the Dawn.",
        "exits": {
            "north": { "targetId": "outskirts", "destLocId": "outskirts", "destLabel": "Outskirts Trailhead" },
        },
        "targetImg": "images/interiors/town_square.jpg",
        "img": "images/interiors/town_square.jpg",
        "hasFinalArt": True,
    }

    nodes["outskirts"] = {
        "id": "outskirts",
        "nodeType": "trailhead",
        "parentLocId": "oakhaven_village",
        "name": "Oakhaven Outskirts Trailhead",
        "icon": "🧭",
        "biome": "emerald_heartland",
        "legacyEncounterBiome": "thornwood",
        "template": "crossroads_4way",
        "variant": 1,
        "ring": 0,
        "mapPos": { "xPct": oak_loc["mapPos"]["xPct"], "yPct": round(oak_loc["mapPos"]["yPct"] - 1.6, 2) },
        "desc": "Three frontier roads branch from Oakhaven's north gate: Briarwatch & Stonebridge (West), Whispering Crypts (North), and Emberton (East).",
        "exits": {
            "south": { "targetId": "oakhaven", "destLocId": "oakhaven_village", "destLabel": "Oakhaven Gate" },
        },
        "targetImg": "images/interiors/nortaria/trails/emerald_heartland_crossroads_4way_v1.jpg",
        "img": "images/interiors/nortaria/trails/emerald_heartland_crossroads_4way_v1.jpg",
        "hasFinalArt": True,
    }

    # 2. Create POI nodes for all 43 non-Oakhaven locations (+ Crown Reach Districts 2-4)
    def make_poi_node(loc: dict, node_id: str, name: str, sub_idx: int = 0) -> dict:
        b_id = loc["biome"]
        b_name = biome_by_id[b_id]["name"]
        submaps = loc.get("submaps") or []
        sub = submaps[sub_idx] if sub_idx < len(submaps) else None
        target_img = sub["imgPath"] if sub else f"images/interiors/nortaria/pois/{loc['id']}.jpg"
        is_settle = loc["type"] in SETTLEMENT_TYPES
        if node_id in CUSTOM_POI_LANDMARKS:
            landmark = dict(CUSTOM_POI_LANDMARKS[node_id])
        elif is_settle:
            landmark = {
                "type": "camp",
                "name": f"{name} Gate Camp",
                "icon": "🔥",
                "desc": "Rest at the settlement gate campfire (+35% HP & MP once per trip). Indoor buildings coming in a future update.",
            }
        else:
            landmark = {
                "type": "camp",
                "name": f"{name} Bivouac",
                "icon": "🔥",
                "desc": "An overlook campsite near the ruins — recover +35% HP & MP once per expedition.",
            }

        desc = POI_DESCS.get(loc["id"]) or f"{name} in {b_name} ({loc['type'].replace('_', ' ').title()})."
        if sub and sub["name"] != name:
            desc = f"{sub['name']} — {desc}"

        return {
            "id": node_id,
            "nodeType": "poi",
            "parentLocId": loc["id"],
            "locType": loc["type"],
            "name": name,
            "icon": POI_ICONS.get(loc["type"], "📍"),
            "biome": b_id,
            "legacyEncounterBiome": NORTARIA_TO_ENCOUNTER_BIOME.get(b_id, "thornwood"),
            "template": "poi",
            "variant": 1,
            "ring": loc.get("ring", 1),
            "mapPos": dict(loc["mapPos"]),
            "isSettlement": is_settle,
            "landmark": landmark,
            "sceneZones": POI_SCENES.get(node_id, []),
            "desc": desc,
            "exits": {},
            "targetImg": target_img,
        }

    loc_primary_node: dict[str, str] = {"oakhaven_village": "outskirts"}
    for loc in locations:
        if loc["id"] == "oakhaven_village":
            continue
        pid = f"poi_{loc['id']}"
        loc_primary_node[loc["id"]] = pid
        submaps = loc.get("submaps") or []
        label = submaps[0]["name"] if (loc["id"] == "crown_reach" and submaps) else loc["name"]
        nodes[pid] = make_poi_node(loc, pid, label, 0)

    # Wire Crown Reach District Hub (crown_reach_01 -> _02 -> _03 -> _04)
    cr_loc = loc_by_id["crown_reach"]
    cr_subs = cr_loc["submaps"]
    cr_nodes = ["poi_crown_reach"]
    for idx in (1, 2, 3):
        did = f"poi_crown_reach_0{idx + 1}"
        d_node = make_poi_node(cr_loc, did, f"Crown Reach — {cr_subs[idx]['name']}", idx)
        # Slight mapPos offset northward so district progress looks crisp on inspection
        d_node["mapPos"] = {
            "xPct": cr_loc["mapPos"]["xPct"],
            "yPct": round(cr_loc["mapPos"]["yPct"] - idx * 0.35, 2),
        }
        nodes[did] = d_node
        cr_nodes.append(did)

    def link_nodes(u_id: str, u_dir: str, v_id: str, dest_u_loc: str, dest_v_loc: str, label_u_to_v: str, label_v_to_u: str, v_dir: str | None = None) -> None:
        v_dir = v_dir or OPP_DIR[u_dir]
        assert u_dir not in nodes[u_id]["exits"], f"{u_id} already has {u_dir}"
        assert v_dir not in nodes[v_id]["exits"], f"{v_id} already has {v_dir}"
        nodes[u_id]["exits"][u_dir] = { "targetId": v_id, "destLocId": dest_v_loc, "destLabel": label_u_to_v }
        nodes[v_id]["exits"][v_dir] = { "targetId": u_id, "destLocId": dest_u_loc, "destLabel": label_v_to_u }
        if v_dir != OPP_DIR[u_dir]:
            nodes[u_id]["exits"][u_dir]["toDir"] = v_dir
            nodes[v_id]["exits"][v_dir]["toDir"] = u_dir

    def cr_label(nid: str) -> str:
        return nodes[nid]["name"].replace("Crown Reach — ", "")

    # Crown Reach districts, wired to match painted roads (Docks has open river to the south).
    link_nodes(cr_nodes[0], "north", cr_nodes[2], "crown_reach", "crown_reach", cr_label(cr_nodes[2]), cr_label(cr_nodes[0]))
    link_nodes(cr_nodes[0], "west", cr_nodes[1], "crown_reach", "crown_reach", cr_label(cr_nodes[1]), cr_label(cr_nodes[0]))
    link_nodes(cr_nodes[2], "north", cr_nodes[3], "crown_reach", "crown_reach", cr_label(cr_nodes[3]), cr_label(cr_nodes[2]))

    def allowed(nid: str) -> set[str]:
        return POI_ALLOWED_EXITS.get(nid, ALL_DIRS)

    def is_free(nid: str, d: str) -> bool:
        return d in allowed(nid) and d not in nodes[nid]["exits"]

    # 3. Special Oakhaven West Fork so Briarwatch (W) & Stonebridge (S) are each 1 trail map away in true directions
    bw_loc = loc_by_id["briarwatch"]
    sb_loc = loc_by_id["stonebridge"]
    fork_id = "nt_oakhaven_west_fork"
    nodes[fork_id] = {
        "id": fork_id,
        "nodeType": "trail",
        "parentLocId": None,
        "routeKey": "oakhaven_west_fork",
        "name": "Emerald Heartland — Briarwatch & Stonebridge Fork",
        "icon": "🌿",
        "biome": "emerald_heartland",
        "legacyEncounterBiome": "thornwood",
        "template": "crossroads_4way",
        "variant": 2,
        "ring": 1,
        "mapPos": {
            "xPct": round((oak_loc["mapPos"]["xPct"] + bw_loc["mapPos"]["xPct"]) * 0.5, 2),
            "yPct": round((bw_loc["mapPos"]["yPct"] + sb_loc["mapPos"]["yPct"]) * 0.5, 2),
        },
        "desc": "A grassy wayside fork where the road splits toward Briarwatch in the west, Stonebridge to the south, and Oakhaven to the east.",
        "exits": {},
        "targetImg": "images/interiors/nortaria/trails/emerald_heartland_crossroads_4way_v2.jpg",
    }
    link_nodes("outskirts", "west", fork_id, "oakhaven_village", "briarwatch", "Briarwatch / Stonebridge (1 map)", "Oakhaven Trailhead")
    link_nodes(fork_id, "west", "poi_briarwatch", "oakhaven_village", "briarwatch", "Briarwatch", "Oakhaven Fork")
    # Stonebridge only has painted bridges on its WEST and SOUTH edges: arrive over the west bridge.
    link_nodes(fork_id, "south", "poi_stonebridge", "oakhaven_village", "stonebridge", "Stonebridge", "Briarwatch / Oakhaven", v_dir="west")

    # Southern delta junction below Stonebridge's south bridge: Bramblewood (W) and Sunken Keep (E).
    sj_id = "nt_stonebridge_south_fork"
    bb_loc = loc_by_id["bramblewood"]
    sk_loc = loc_by_id["sunken_keep"]
    nodes[sj_id] = {
        "id": sj_id, "nodeType": "trail", "parentLocId": None, "routeKey": "stonebridge_south_fork",
        "name": "Emerald Heartland — Stonebridge Delta Fork", "icon": "🌿",
        "biome": "emerald_heartland", "legacyEncounterBiome": "thornwood",
        "template": "crossroads_4way", "variant": 3, "ring": 1,
        "mapPos": { "xPct": round((sb_loc["mapPos"]["xPct"] + sk_loc["mapPos"]["xPct"]) * 0.5, 2), "yPct": round((sb_loc["mapPos"]["yPct"] + sk_loc["mapPos"]["yPct"]) * 0.5 + 1.0, 2) },
        "desc": "A muddy delta crossroads south of Stonebridge: Bramblewood lies west, the Sunken Keep causeway east.",
        "exits": {},
        "targetImg": "images/interiors/nortaria/trails/emerald_heartland_crossroads_4way_v3.jpg",
    }
    link_nodes("poi_stonebridge", "south", sj_id, "stonebridge", "stonebridge", "Bramblewood / Sunken Keep (1 map)", "Stonebridge")
    link_nodes(sj_id, "west", "poi_bramblewood", "stonebridge", "bramblewood", "Bramblewood", "Stonebridge Delta", v_dir="east")
    link_nodes(sj_id, "east", "poi_sunken_keep", "stonebridge", "sunken_keep", "Sunken Keep", "Stonebridge Delta")

    # Whispering Crypts has only W/S/E roads: east road meets a fork to Emberton (S) and Crown Reach (E).
    cf_id = "nt_crypts_east_fork"
    nodes[cf_id] = {
        "id": cf_id, "nodeType": "trail", "parentLocId": None, "routeKey": "crypts_east_fork",
        "name": "Emerald Heartland — Barrow Road Fork", "icon": "🌿",
        "biome": "emerald_heartland", "legacyEncounterBiome": "thornwood",
        "template": "crossroads_4way", "variant": 4, "ring": 1,
        "mapPos": { "xPct": round((loc_by_id["whispering_crypts"]["mapPos"]["xPct"] + loc_by_id["emberton"]["mapPos"]["xPct"]) * 0.5, 2), "yPct": round((loc_by_id["whispering_crypts"]["mapPos"]["yPct"] + loc_by_id["emberton"]["mapPos"]["yPct"]) * 0.5, 2) },
        "desc": "A mossy fork east of the barrows: Emberton lies south, the Crown Reach highway runs east.",
        "exits": {},
        "targetImg": "images/interiors/nortaria/trails/emerald_heartland_crossroads_4way_v4.jpg",
    }
    link_nodes("poi_whispering_crypts", "east", cf_id, "whispering_crypts", "whispering_crypts", "Emberton / Crown Reach (1 map)", "Whispering Crypts", v_dir="west")
    link_nodes(cf_id, "south", "poi_emberton", "whispering_crypts", "emberton", "Emberton", "Barrow Road Fork")
    crown_chain_start = (cf_id, "east")

    # 4. Build all remaining routes with exact distanceMaps intermediate trail nodes
    for r_idx, route in enumerate(routes):
        from_loc_id = route["from"]
        to_loc_id = route["to"]
        pair = {from_loc_id, to_loc_id}
        if pair in ({"oakhaven_village", "briarwatch"}, {"oakhaven_village", "stonebridge"}, {"briarwatch", "stonebridge"},
                    {"stonebridge", "bramblewood"}, {"stonebridge", "sunken_keep"}, {"whispering_crypts", "emberton"}):
            continue  # Handled by the hand-wired forks above!

        dist = max(1, int(route.get("distanceMaps", 1)))
        b_id = route["biome"]
        b_obj = biome_by_id[b_id]
        b_short = b_obj["name"][4:] if b_obj["name"].startswith("The ") else b_obj["name"]
        travel_type = route.get("travelType", "road")

        from_pos = loc_by_id[from_loc_id]["mapPos"]
        to_pos = loc_by_id[to_loc_id]["mapPos"]
        dx = to_pos["xPct"] - from_pos["xPct"]
        dy = to_pos["yPct"] - from_pos["yPct"]

        # Pick best available node on each endpoint (supports Crown Reach 4-district hub)
        def pick_endpoint_node_and_dir(loc_id: str, vx: float, vy: float) -> tuple[str, str]:
            prefs = best_exit_dirs(vx, vy)
            candidates = cr_nodes if loc_id == "crown_reach" else [loc_primary_node[loc_id]]
            # Wait: for Crown Reach, prefer _04 for northern routes (dy < 0) and _01 for southern routes
            if loc_id == "crown_reach":
                ordered_cr = [cr_nodes[3], cr_nodes[0], cr_nodes[1], cr_nodes[2]] if vy < -2 else [cr_nodes[0], cr_nodes[3], cr_nodes[2], cr_nodes[1]]
                candidates = ordered_cr
            for d in prefs:
                for nid in candidates:
                    if is_free(nid, d):
                        return nid, d
            for nid in candidates:
                for d in prefs:
                    if is_free(nid, d):
                        return nid, d
            raise RuntimeError(f"No free exit left for location {loc_id} (route {from_loc_id} <-> {to_loc_id})")

        # Respect forced directions out of Oakhaven Trailhead: Whispering Crypts = North, Emberton = East
        if from_loc_id == "oakhaven_village" and to_loc_id == "whispering_crypts":
            u_node, u_dir = "outskirts", "north"
            v_node, v_dir = pick_endpoint_node_and_dir(to_loc_id, -dx, -dy)
        elif from_loc_id == "oakhaven_village" and to_loc_id == "emberton":
            u_node, u_dir = "outskirts", "east"
            v_node, v_dir = pick_endpoint_node_and_dir(to_loc_id, -dx, -dy)
        elif pair == {"whispering_crypts", "crown_reach"}:
            u_node, u_dir = crown_chain_start
            from_loc_id, to_loc_id = "whispering_crypts", "crown_reach"
            from_pos = loc_by_id[from_loc_id]["mapPos"]
            to_pos = loc_by_id[to_loc_id]["mapPos"]
            dx = to_pos["xPct"] - from_pos["xPct"]
            dy = to_pos["yPct"] - from_pos["yPct"]
            dist = 1
            v_node, v_dir = pick_endpoint_node_and_dir(to_loc_id, -dx, -dy)
        else:
            u_node, u_dir = pick_endpoint_node_and_dir(from_loc_id, dx, dy)
            v_node, v_dir = pick_endpoint_node_and_dir(to_loc_id, -dx, -dy)
            # If distanceMaps == 1 and both endpoints picked the identical direction, rotate one so chain[0] has 2 distinct ports
            if dist == 1 and u_dir == v_dir:
                alt_v = next((d for d in best_exit_dirs(-dx, -dy) if d != u_dir and is_free(v_node, d)), None)
                if alt_v:
                    v_dir = alt_v
                else:
                    alt_u = next((d for d in best_exit_dirs(dx, dy) if d != v_dir and d not in nodes[u_node]["exits"]), None)
                    if alt_u:
                        u_dir = alt_u

        # Build chain: u_node --(u_dir)--> t_1 -> ... -> t_dist --(OPP[v_dir])--> v_node
        from_name = loc_by_id[from_loc_id]["name"]
        to_name = loc_by_id[to_loc_id]["name"]
        dist_tag = f"{dist} map" if dist == 1 else f"{dist} maps"

        chain_ids = []
        for step in range(1, dist + 1):
            frac = step / float(dist + 1)
            tid = f"nt_{from_loc_id}_to_{to_loc_id}_{step}"
            t_pos = {
                "xPct": round(from_pos["xPct"] + dx * frac, 2),
                "yPct": round(from_pos["yPct"] + dy * frac, 2),
            }
            road_word = "Coastal Crossing" if travel_type == "sea_lane" else "Road"
            nodes[tid] = {
                "id": tid,
                "nodeType": "trail",
                "parentLocId": None,
                "routeKey": f"{from_loc_id}__{to_loc_id}",
                "routeBiome": b_id,
                "travelType": travel_type,
                "name": f"{b_short} — {road_word} ({from_name} → {to_name} {step}/{dist})",
                "icon": b_obj["icon"],
                "biome": b_id,
                "legacyEncounterBiome": NORTARIA_TO_ENCOUNTER_BIOME.get(b_id, "thornwood"),
                "ring": max(loc_by_id[from_loc_id].get("ring", 1), loc_by_id[to_loc_id].get("ring", 1)),
                "mapPos": t_pos,
                "desc": f"Part {step} of {dist} along the {b_short} route linking {from_name} and {to_name}.",
                "exits": {},
            }
            chain_ids.append(tid)

        # Wire u_node -> chain[0]
        nodes[u_node]["exits"][u_dir] = {
            "targetId": chain_ids[0],
            "destLocId": to_loc_id,
            "destLabel": f"{to_name} ({dist_tag})",
        }
        nodes[chain_ids[0]]["exits"][OPP_DIR[u_dir]] = {
            "targetId": u_node,
            "destLocId": from_loc_id,
            "destLabel": "Oakhaven Trailhead" if u_node == "outskirts" else from_name,
        }

        # Wire intermediate chain steps, turning before the final step if needed so chain[-1] keeps OPP[v_dir] free
        for idx in range(len(chain_ids) - 1):
            a = chain_ids[idx]
            b = chain_ids[idx + 1]
            prev_enter = next(iter(nodes[a]["exits"].keys()))
            fwd = OPP_DIR[prev_enter]
            # Next node b will receive from OPP_DIR[fwd]. If b is the last node and OPP_DIR[fwd] == OPP_DIR[v_dir] (i.e. fwd == v_dir), bend!
            if idx == len(chain_ids) - 2 and fwd == v_dir:
                fwd = next(d for d in best_exit_dirs(dx, dy) if d not in nodes[a]["exits"] and d != v_dir)
            nodes[a]["exits"][fwd] = {
                "targetId": b,
                "destLocId": to_loc_id,
                "destLabel": to_name,
            }
            nodes[b]["exits"][OPP_DIR[fwd]] = {
                "targetId": a,
                "destLocId": from_loc_id,
                "destLabel": "Oakhaven Trailhead" if u_node == "outskirts" else from_name,
            }

        # Wire chain[-1] -> v_node using OPP_DIR[v_dir]
        last_t = chain_ids[-1]
        enter_v_from_last = OPP_DIR[v_dir]
        if enter_v_from_last in nodes[last_t]["exits"]:
            free_on_last = [d for d in CARDINAL_VECS if d not in nodes[last_t]["exits"]]
            chosen_d = next((d for d in free_on_last if is_free(v_node, OPP_DIR[d])), None)
            if chosen_d is None:
                raise RuntimeError(f"Exit axis clash at {last_t} -> {v_node}")
            v_dir = OPP_DIR[chosen_d]
            enter_v_from_last = chosen_d

        nodes[last_t]["exits"][enter_v_from_last] = {
            "targetId": v_node,
            "destLocId": to_loc_id,
            "destLabel": to_name,
        }
        nodes[v_node]["exits"][v_dir] = {
            "targetId": last_t,
            "destLocId": from_loc_id,
            "destLabel": f"{from_name} ({dist_tag})",
        }

    # 5. Assign deterministic templates, collision-free variants, and valid art paths
    for nid, node in nodes.items():
        if node["nodeType"] == "town":
            continue
        exit_dirs = set(node["exits"].keys())
        if node["nodeType"] == "trail":
            tmpl = choose_template(exit_dirs)
            node["template"] = tmpl
            if nid in POI_EXIT_SPOTS:
                node["exitSpots"] = POI_EXIT_SPOTS[nid]
            if "variant" not in node:
                forbidden = set()
                for ex in node["exits"].values():
                    nb = nodes.get(ex["targetId"])
                    if nb and nb.get("biome") == node["biome"] and nb.get("template") == tmpl and nb.get("variant"):
                        forbidden.add(nb["variant"])
                node["variant"] = deterministic_variant(nid, forbidden)
            node["targetImg"] = f"images/interiors/nortaria/trails/{node['biome']}_{tmpl}_v{node['variant']}.jpg"

        if node["nodeType"] == "poi" and nid in POI_EXIT_SPOTS:
            node["exitSpots"] = POI_EXIT_SPOTS[nid]
        road = biome_road(node)
        if road:
            assert (REPO / road).is_file(), road
            node["targetImg"] = road
        if "img" not in node:
            img_path, has_final = resolve_existing_art(
                node["targetImg"],
                node["biome"],
                node.get("template", "crossroads_4way"),
                node.get("variant", 1),
            )
            node["img"] = img_path
            node["fallbackImg"] = img_path
            node["hasFinalArt"] = has_final

    # 6. Strict Graph Integrity Verification
    # A. Bidirectional symmetry
    for u_id, u in nodes.items():
        for d, edge in u["exits"].items():
            v_id = edge["targetId"]
            assert v_id in nodes, f"Missing target node {v_id} from {u_id}"
            if v_id == "oakhaven":
                assert nodes["oakhaven"]["exits"]["north"]["targetId"] == u_id
                continue
            opp = edge.get("toDir") or OPP_DIR[d]
            v_ex = nodes[v_id]["exits"].get(opp)
            assert v_ex and v_ex["targetId"] == u_id, f"Asymmetric edge: {u_id}.{d}->{v_id}, {v_id}.{opp}={v_ex}"

    # B. BFS reachability from "outskirts" covers 100% of POIs and trails
    seen = {"outskirts"}
    q = deque(["outskirts"])
    while q:
        cur = q.popleft()
        for edge in nodes[cur]["exits"].values():
            nxt = edge["targetId"]
            if nxt not in seen:
                seen.add(nxt)
                q.append(nxt)
    assert len(seen) == len(nodes), f"Unreachable nodes: {set(nodes.keys()) - seen}"

    # C. Every POI location in blueprint is reachable
    for loc in locations:
        if loc["id"] == "oakhaven_village":
            continue
        assert loc_primary_node[loc["id"]] in seen, f"Unreachable POI: {loc['id']}"

    # D. Every image exists on disk
    for nid, node in nodes.items():
        assert (REPO / node["img"]).exists(), f"Missing disk image for {nid}: {node['img']}"

    # F. Exit-vs-Art audit: every active exit must be painted on the displayed image
    mismatches = []
    for nid, node in nodes.items():
        if node["nodeType"] == "town":
            continue
        extra = set(node["exits"].keys()) - supported_exits(node)
        if extra:
            mismatches.append((nid, sorted(extra), node["img"]))
    assert not mismatches, f"Exit-vs-art mismatches: {mismatches}"

    # E. Zero adjacent same-biome/same-template variant collisions
    for nid, node in nodes.items():
        if node["nodeType"] != "trail":
            continue
        for ex in node["exits"].values():
            nb = nodes[ex["targetId"]]
            if nb["nodeType"] == "trail" and nb["biome"] == node["biome"] and nb["template"] == node["template"]:
                assert nb["variant"] != node["variant"], f"Variant collision {nid} <-> {nb['id']}"

    payload = {
        "worldName": bp["worldName"],
        "sourceMap": bp["sourceMap"],
        "generatedAt": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "biomes": biomes,
        "locations": locations,
        "routes": routes,
        "nodes": nodes,
    }

    js_text = (
        "// Auto-generated by scripts/build_nortaria_world_graph.py — DO NOT EDIT BY HAND\n"
        "// Persistent, deterministic Nortaria world graph linking Oakhaven, 43 POIs, and exact distance trail maps.\n"
        "(function (global) {\n"
        "  \"use strict\";\n"
        "  global.OAKHAVEN = global.OAKHAVEN || {};\n"
        f"  global.OAKHAVEN.NORTARIA_WORLD_GRAPH = {json.dumps(payload, indent=2, ensure_ascii=False)};\n"
        "})(window);\n"
    )
    OUT_JS_PATH.write_text(js_text, encoding="utf-8")

    poi_count = sum(1 for n in nodes.values() if n["nodeType"] == "poi")
    trail_count = sum(1 for n in nodes.values() if n["nodeType"] == "trail")
    final_art_count = sum(1 for n in nodes.values() if n.get("hasFinalArt"))
    print(json.dumps({
        "nodesTotal": len(nodes),
        "poisIncludingDistricts": poi_count,
        "trailNodes": trail_count,
        "nodesWithFinalArtOnDisk": final_art_count,
        "routesCount": len(routes),
        "reachableNodes": len(seen),
    }, indent=2))


if __name__ == "__main__":
    main()
