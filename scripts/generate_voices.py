#!/usr/bin/env python3
"""
Chronicles of Oakhaven — Local Kokoro-82M Pre-Recorded Voice Generator
Generates instant-play 48kbps mono MP3 voice lines using the EXACT same
Kokoro-82M voices (Lewis, Daniel, Emma, Isabella, George, Michael, Heart)
used in the game, and writes `data/audio/voice_manifest.js`.

Usage:
  python scripts/generate_voices.py --town
  python scripts/generate_voices.py --quests saltfang,thornwood_part1
  python scripts/generate_voices.py --enriched
  python scripts/generate_voices.py --town --enriched
"""

import argparse
import html
import json
import os
import re
import subprocess
import sys
import urllib.request
from concurrent.futures import ProcessPoolExecutor, as_completed
from pathlib import Path

import lameenc
import numpy as np
import onnxruntime as rt
from kokoro_onnx import Kokoro

ROOT = Path(__file__).resolve().parent.parent
MODEL_DIR = Path(
    r"C:\Users\Zachary\.gemini\antigravity\brain\772b80ac-8c1f-42f8-9be2-3574c02c525f\scratch\kokoro_models"
)
MODEL_ONNX = MODEL_DIR / "kokoro-v1.0.int8.onnx"
VOICES_BIN = MODEL_DIR / "voices-v1.0.bin"

MODEL_URLS = {
    MODEL_ONNX: "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.int8.onnx",
    VOICES_BIN: "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin",
}

MANIFEST_JS = ROOT / "data" / "audio" / "voice_manifest.js"
TOWN_OUT = ROOT / "audio" / "voices" / "town"
QUEST_OUT = ROOT / "audio" / "voices" / "quests"

# Exact same character casting as js/narrator.js!
NAMED_TOWN_VOICES = {
    "bram": ("bm_lewis", 0.95),
    "armory": ("bm_lewis", 0.92),
    "borin": ("bm_lewis", 0.92),
    "apothecary": ("bf_emma", 1.04),
    "miri": ("bf_emma", 1.04),
    "curios": ("bm_daniel", 0.97),
    "orin": ("bm_daniel", 0.97),
    "temple": ("bf_isabella", 0.91),
    "selene": ("bf_isabella", 0.91),
    "tavern_bark": ("am_michael", 1.00),
    "envoy_trade": ("bf_emma", 1.01),
    "envoy_watch": ("bm_george", 0.95),
    "envoy_hand": ("af_heart", 1.03),
    "envoy_green": ("bm_daniel", 0.96),
    "envoy_star": ("bm_lewis", 0.98),
    "envoy_ash": ("bf_isabella", 0.90),
    "envoy_blade": ("bf_emma", 0.96),
    "passing_hearth": ("bm_lewis", 1.01),
    "passing_liars": ("bm_daniel", 1.05),
    "passing_poem": ("bm_daniel", 0.93),
    "passing_bread": ("bf_isabella", 0.97),
    "passing_names": ("bf_emma", 0.93),
    "passing_sleep": ("bf_emma", 1.05),
    "passing_thread": ("af_heart", 0.93),
    "passing_toll": ("bf_isabella", 0.97),
    "passing_salve": ("bf_emma", 0.97),
    "passing_bees": ("bf_emma", 0.97),
    "passing_bridge": ("bf_emma", 1.05),
    "passing_scent": ("bf_isabella", 1.05),
    "passing_ink": ("af_heart", 1.05),
    "passing_shoes": ("bf_emma", 0.97),
    "passing_umbrellas": ("af_heart", 0.97),
    "passing_cheese": ("bf_emma", 0.97),
    "passing_stairs": ("af_heart", 0.93),
    "passing_mail": ("bf_emma", 0.97),
    "passing_moth": ("af_heart", 0.93),
    "passing_snow": ("bf_emma", 0.93),
    "passing_lanterns": ("bf_isabella", 1.05),
    "passing_weights": ("bf_emma", 1.01),
    "passing_clock": ("bf_emma", 1.05),
    "passing_boat": ("bf_emma", 0.97),
}

QUEST_NARRATOR_VOICE = "bm_lewis"
QUEST_NARRATOR_SPEED = 1.00

EMOJI_RE = re.compile(
    "[\U0001F300-\U0001FAFF\u2600-\u27BF\uFE00-\uFE0F]", flags=re.UNICODE
)


def fnv1a_32(s: str) -> str:
    """Exact same FNV-1a 32-bit hash as js/narrator.js hashString()."""
    h = 2166136261
    for ch in s:
        h ^= ord(ch)
        h = (h * 16777619) & 0xFFFFFFFF
    return f"{h:08x}"


def clean_text(raw) -> str:
    arr = raw if isinstance(raw, list) else [raw or ""]
    parts = []
    for p in arr:
        if not p:
            continue
        s = re.sub(r"<br\s*/?>", ". ", str(p), flags=re.IGNORECASE)
        s = re.sub(r"<[^>]+>", "", s)
        s = html.unescape(s)
        s = EMOJI_RE.sub(" ", s)
        s = re.sub(r"\s+", " ", s).strip()
        if s:
            parts.append(s)
    joined = ". ".join(parts)
    joined = re.sub(r"\.\s*\.", ".", joined)
    joined = joined.replace("!.", "!").replace("?.", "?")
    joined = joined.strip().strip('"\'“”')
    return joined.strip()


def infer_gender(name: str = "", role: str = "") -> str:
    blob = f"{name} {role}".lower()
    if re.search(
        r"\b(lady|dame|sister|mistress|dockmistress|saintmistress|priestess|witch|queen|princess|duchess|maiden|milkmaid|midwife|seamstress|washerwoman|fishwife|widow|mother|herbalist|sorceress|baroness|countess|matron|abbess|augur|shepherdess|canoness|huntress|enchantress|watchwoman|fisherwoman|barmaid|waitress|woman|girl|bride|wife|she|her)\b",
        blob,
    ):
        return "female"
    first_word = (str(name or "").strip().lower().split() or [""])[0]
    if first_word in ("wren", "may"):
        return "female"
    if re.search(
        r"\b(elara|lyra|mira|miri|sera|selene|nadia|freya|kira|astrid|rowena|talia|sylvia|helena|morgana|evelyn|isolde|maeve|clara|maren|yara|nora|anya|zara|fiona|gwen|lila|tess|aria|elena|iris|vera|cora|vesper|vespera|lydia|nadya|sasha|sonya|katya|olga|veyra|seraphina|lyanna|sigrid|tamsin|sabine|brielle|nyx|talla|hedd|silk-of-salt|mara|lin|kes|eda|marta|aurelia|nell|ada|mireille|kaelis|ingrid|bess|daria|etta|fern|greta|hanna|helga|jori|kora|lena|ilyra|neris|vessa|liora|sela|polla|jenny|treniece|spinel|galena|karima|sara|pritha|urshaka|vivi|terelsa|tallenya|dinah|grutilda|brildwyn|solly|lesharrkk|brynn|solenne|katrine|bridget|elodie|maud|birgit|celeste|beatrice|judith|martha|claire|rosalind|beatrix|sybil|agnes|edith|phoebe|linnea|imogen|mirabel|matilda)\b",
        blob,
    ):
        return "female"
    return "male"


def get_town_voice(char_key: str, name: str = "", role: str = "", gender: str = ""):
    k = (char_key or "").lower()
    if k in NAMED_TOWN_VOICES:
        return NAMED_TOWN_VOICES[k]
    h = int(fnv1a_32(k or name or "npc"), 16)
    g = gender if gender in ("female", "male") else infer_gender(name, role)
    pool = (
        ["bf_emma", "bf_isabella", "af_heart"]
        if g == "female"
        else ["bm_george", "bm_lewis", "bm_daniel"]
    )
    voice = pool[h % len(pool)]
    rate_steps = [0.93, 0.97, 1.01, 1.05]
    speed = rate_steps[(h >> 6) % len(rate_steps)]
    return (voice, speed)


def ensure_models():
    MODEL_DIR.mkdir(parents=True, exist_ok=True)
    for path, url in MODEL_URLS.items():
        if path.exists() and path.stat().st_size > 1_000_000:
            continue
        print(f"Downloading {path.name} ...", flush=True)
        urllib.request.urlretrieve(url, path)
        print(f"Saved {path.name} ({path.stat().st_size / 1e6:.1f} MB)", flush=True)


def split_for_kokoro(text: str, max_len: int = 260):
    """Split long pages into sentence chunks for Kokoro's 510-phoneme limit, then stitch cleanly."""
    sents = re.findall(r"[^.!?]+(?:[.!?]+[\"\u201d\u2019)]*|$)", text) or [text]
    chunks = []
    cur = ""
    for s in sents:
        s = s.strip()
        if not s:
            continue
        if len(cur) + len(s) + 1 <= max_len:
            cur = (cur + " " + s).strip()
        else:
            if cur:
                chunks.append(cur)
            if len(s) <= max_len:
                cur = s
            else:
                # Split very long sentence at commas/dashes
                for part in re.split(r"(?<=[,;:\u2014—])\s+", s):
                    part = part.strip()
                    if not part:
                        continue
                    if len(cur) + len(part) + 1 <= max_len:
                        cur = (cur + " " + part).strip()
                    else:
                        if cur:
                            chunks.append(cur)
                        cur = part
    if cur:
        chunks.append(cur)
    return chunks


def synth_to_mp3(kokoro: Kokoro, text: str, voice: str, speed: float, out_path: Path, bitrate: int = 48):
    chunks = split_for_kokoro(text, 260)
    if not chunks:
        return False
    lang = "en-gb" if voice.startswith("b") else "en-us"
    audio_parts = []
    sr = 24000
    pause_samples = np.zeros(int(sr * 0.18), dtype=np.float32)
    for idx, ch in enumerate(chunks):
        samples, sr = kokoro.create(ch, voice=voice, speed=speed, lang=lang)
        audio_parts.append(samples.astype(np.float32))
        if idx < len(chunks) - 1:
            audio_parts.append(pause_samples)
    full = np.concatenate(audio_parts)
    # Normalize softly and convert to 16-bit PCM
    peak = float(np.max(np.abs(full))) if len(full) else 0.0
    if peak > 0.98:
        full = full * (0.98 / peak)
    pcm = np.clip(full * 32767.0, -32768, 32767).astype(np.int16)

    encoder = lameenc.Encoder()
    encoder.set_bit_rate(bitrate)
    encoder.set_in_sample_rate(sr)
    encoder.set_channels(1)
    encoder.set_quality(4)
    mp3_bytes = encoder.encode(pcm.tobytes()) + encoder.flush()

    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_bytes(mp3_bytes)
    return True


def extract_game_data():
    node_code = r"""
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const root = process.cwd();
const npcs = [];
const shops = {};
const adventures = {};
const sandbox = {
  window: null,
  rollRandomLoot: () => [],
  OAKHAVEN: {
    registerItems: () => {},
    registerShops: (s) => Object.assign(shops, s),
    registerNpcs: (arr) => { for (const n of arr) npcs.push(n); },
    registerQuests: (obj) => Object.assign(adventures, obj),
    registerAdventures: (obj) => Object.assign(adventures, obj),
    registerSpells: () => {},
    registerSkills: () => {},
    registerRecipes: () => {},
    registerClasses: () => {},
    registerRaces: () => {},
    registerSubclasses: () => {}
  }
};
sandbox.window = sandbox;
function loadFile(rel) {
  const code = fs.readFileSync(path.join(root, rel), 'utf8');
  vm.runInNewContext(code, sandbox);
}
loadFile('data/items/core_items.js');
for (const f of fs.readdirSync(path.join(root, 'data/npcs')).filter(x => x.endsWith('.js')).sort()) {
  loadFile('data/npcs/' + f);
}
for (const f of fs.readdirSync(path.join(root, 'data/quests')).filter(x => x.endsWith('.js')).sort()) {
  loadFile('data/quests/' + f);
}
for (const f of [
  'data/maps/nortaria_world_graph.js',
  'data/maps/settlements.js',
  'data/maps/world_expansion.js',
  'data/maps/quest_entrances.js',
  'data/maps/quest_clues.js'
]) {
  loadFile(f);
}
const eng = fs.readFileSync(path.join(root, 'js/engine.js'), 'utf8');
const fnM = eng.match(/function cleanQuestSubtitle\(raw\) \{[\s\S]*?\n  \}/);
const cleanQuestSubtitle = fnM ? vm.runInNewContext('(' + fnM[0] + ')', {}) : (s) => String(s || '').trim();
const claimedQuests = new Set(['thornwood', 'saltfang', 'st_jude', 'karak_zul', 'crimson_spire']);
npcs.forEach(npc => {
  if (npc.discoverQuest) claimedQuests.add(npc.discoverQuest);
  if (Array.isArray(npc.options)) npc.options.forEach(opt => { if (opt.unlock) claimedQuests.add(opt.unlock); });
});
const rumorNpcs = [];
Object.values(adventures).forEach(adv => {
  if (!adv || adv.reqQuest || claimedQuests.has(adv.id)) return;
  claimedQuests.add(adv.id);
  const rawSrc = (adv.discoverySource || 'Frontier Traveler').replace(/\s*\([^)]*\)\s*/g, '').trim();
  const patronName = rawSrc || 'Frontier Traveler';
  const lvlTag = adv.recommendedLevel ? `Lv. ${adv.recommendedLevel}+` : 'Frontier';
  const cleanSub = cleanQuestSubtitle(adv.subtitle);
  const qLoc = sandbox.OAKHAVEN?.QUEST_LOCATIONS?.getLocationForQuest?.(adv.id, adventures);
  const clueReply = qLoc?.clue
    ? `"I've marked ${adv.title} in your Hero Journal. ${qLoc.clue}"`
    : `"I've jotted the rumor for ${adv.title} into your Hero Journal. Explore the matching Outskirts paths to find it—${cleanSub || 'danger awaits'}!"`;
  rumorNpcs.push({
    id: `inn_rumor_${adv.id}`,
    name: patronName,
    role: `Tavern Rumor • ${adv.difficulty || 'Adventure'} (${lvlTag})`,
    greeting: `"You look handy with steel and spell, friend. Have you heard the talk about ${adv.title}? ${adv.summary}"`,
    options: [
      { label: `Ask for the trail to ${adv.title}`, reply: clueReply },
      { label: 'Buy them a mug and listen to local gossip', reply: `"Much obliged! If you decide to take on ${adv.title}, stop back by and I'll point you straight to the trail."` }
    ]
  });
});
console.log(JSON.stringify({ npcs, rumorNpcs, shops, adventures }));
"""
    res = subprocess.run(
        ["node", "-e", node_code],
        cwd=str(ROOT),
        capture_output=True,
        text=True,
        encoding="utf-8",
        check=True,
    )
    return json.loads(res.stdout)


def load_existing_manifest():
    if not MANIFEST_JS.exists():
        return {}
    txt = MANIFEST_JS.read_text(encoding="utf-8")
    m = re.search(r"window\.OAKHAVEN_VOICE_MANIFEST\s*=\s*(\{[\s\S]*\})\s*;", txt)
    if not m:
        return {}
    try:
        return json.loads(m.group(1))
    except Exception:
        return {}


def save_manifest(manifest: dict):
    MANIFEST_JS.parent.mkdir(parents=True, exist_ok=True)
    header = (
        "/* ============================================================\n"
        "   PRE-RECORDED KOKORO-82M STUDIO VOICE MANIFEST\n"
        "   Auto-generated by scripts/generate_voices.py\n"
        "   Key format: \"<voiceId>|<fnv1a32(cleanText)>\" -> \"audio/voices/...mp3\"\n"
        "   ============================================================ */\n"
    )
    body = json.dumps(dict(sorted(manifest.items())), indent=2, ensure_ascii=False)
    MANIFEST_JS.write_text(
        f"{header}window.OAKHAVEN_VOICE_MANIFEST = {body};\n", encoding="utf-8"
    )


def collect_town_jobs(data):
    jobs = []

    def add(char_key, slug, raw_text, name="", role="", gender=""):
        txt = clean_text(raw_text)
        if not txt:
            return
        voice, speed = get_town_voice(char_key, name, role, gender)
        h = fnv1a_32(txt)
        key = f"{voice}|{h}"
        rel = f"audio/voices/town/{slug}_{h}.mp3"
        jobs.append((key, rel, txt, voice, speed))

    # Static shop quotes & Temple quote
    for shop_key, shop in data["shops"].items():
        add(shop_key, f"shop_{shop_key}", shop.get("quote", ""), shop.get("npc", ""), shop.get("name", ""))

    # Reactive shopkeeper greetings from js/engine.js (static ones without hero name)
    reactive_shop_lines = [
        ("armory", "shop_armory_hc", "No second chances beyond the gates, iron-nerve. Let me check every strap and edge before you head back out."),
        ("armory", "shop_armory_diff", "Walking the frontier on Tactician or Nightmare steel, eh? Step close—I'll hone that edge twice and check every buckle!"),
        ("armory", "shop_armory_karak", "That dwarven ore from Karak-Zul still sings on my anvil — you've earned a smith's respect, friend!"),
        ("armory", "shop_armory_brass", "Pip sent over a whole crate of salvaged Brasshaven springs—fine temper, too! Need anything reinforced before you head out?"),
        ("armory", "shop_armory_ashen", "Word of Ashen Keep's fall has every young sellsword asking for crimson-enameled pauldrons! Take first pick of my finest blades."),
        ("armory", "shop_armory_raven", "Since you cleared Ravencrest Citadel, fresh iron bars are rolling into Oakhaven again—pick yourself a proper edge!"),
        ("armory", "shop_armory_vet", "You've got the stance of a seasoned frontier veteran now. Time to trade up to heavier steel!"),
        ("armory", "shop_armory_wyrm", "Cinder-drake scales from Wyrm Ridge? Bring me any scraps you've spared—nothing tempers frontier steel like volcanic ash!"),
        ("apothecary", "shop_apoth_iron", "Swore an Iron Will oath against combat tonics, did you? Smart to still carry salves for the road between fights!"),
        ("apothecary", "shop_apoth_hurt", "Mercy, you've got fresh road-scrapes on you! Stock up on tonics before those bruises stiffen up."),
        ("apothecary", "shop_apoth_gloom", "Ever since you cleared Gloomfen Bog, my runners bring in the cleanest marsh-lotus petals I've seen in twenty years!"),
        ("apothecary", "shop_apoth_light", "The coastal traders brought fresh sea-kelp and salt-tonic straight past the relit lighthouse—step up and sample the new brews!"),
        ("apothecary", "shop_apoth_thorn", "Since you pushed back the Thornwood blight, my herb-pickers finally return with full baskets!"),
        ("apothecary", "shop_apoth_herb", "Ah, a fellow hand with roots and poultices! Smell that fresh glowcap tincture — finest batch all season."),
        ("curios", "shop_curios_spire", "The astral tides have calmed since your venture to the Crimson Spire — my brass astrolabe finally spins true again."),
        ("curios", "shop_curios_malakor", "The necropolis wards across my counter stopped rattling the very night you broke Malakor's vault—step close and see what's safe to handle now!"),
        ("curios", "shop_curios_wyrm", "Ash-glass from Wyrm Ridge? My shelves have been humming ever since you bested that wyrm—come inspect my rarest talismans!"),
        ("curios", "shop_curios_mines", "That crystal shard you brought up from the Whispering Salt-Mines still hums softly in my display case! Come see what else I've turned up."),
        ("curios", "shop_curios_arc", "A bright arcane resonance follows you in today! Step close — half these charms only wake for a true spellcaster."),
        ("curios", "shop_curios_luck", "Curious... the silver pendulum behind my counter swings toward you. Fortune favors your steps today, traveler!"),
        ("selene", "temple_selene", "May the Dawn guard your steps. Should you fall in the dark, our bells will summon your spirit back to this altar—though whatever gold and gear you carried will be lost."),
    ]
    for ck, slug, txt in reactive_shop_lines:
        add(ck, slug, txt)

    # Tavern ambient barks (cast female & named characters properly; generic patrons use tavern_bark)
    barks = [
        ("tavern_bark", "", "", "A timber-hauler warms his palms by the hearth: \"Fog's rolling thick off the Thornwood pines tonight — keep a dry torch in your pack.\""),
        ("tavern_bark", "", "", "Two off-duty watchmen clack bone dice in the corner, arguing whether Saltfang's tide-caves hide smugglers or sea-beasts."),
        ("bram", "Innkeeper Bram", "Owner of the Rusty Flagon", "Old Bram slides a foaming tankard across the oak bar: \"Hearth's hot, stew's thick, and half the frontier's secrets pass through this door.\""),
        ("tavern_bark", "", "", "A traveling lutist plucks a quiet frontier ballad as rain patters softly against the Rusty Flagon's leaded windows."),
        ("tavern_bark", "", "", "Sparks snap up the stone chimney while a hooded mapmaker traces charcoal lines across a stained frontier chart."),
        ("tavern_bark", "", "", "A silver-haired cartographer taps a cracked brass compass: \"The ley-winds shift every new moon—even old frontier trails hide fresh surprises.\""),
        ("tavern_bark", "", "", "A lantern-maker wipes soot from his spectacles: \"Strange bells have been chiming out over the Old Abbey Moorlands—even when there's not a breath of wind.\""),
        ("tbark_f_runner", "Apothecary's Runner", "Tavern Patron (woman)", "An apothecary's runner shakes pine-needles from her cloak: \"Fresh silver-dew brambles bloomed along the outskirts this morning—watch for tuskers if you go foraging!\""),
        ("tavern_bark", "", "", "A scarred sellsword raises a pewter mug in your direction: \"Hardcore blood, eh? One slip beyond the palisade and it's curtains — drink deep while you still draw breath!\""),
        ("tavern_bark", "", "", "An old marsh-trapper leans across the table: \"Folks still whisper about Malakor's Sunken Vault—few ever walked back out of that bog with their boots dry!\""),
        ("vaelor_scout", "Grave-Watcher Corvus", "Paladin Emissary", "Grave-Watcher Corvus clinks a silver goblet by the hearth: \"Not a single ghost-bell has rung from Malakor's deep necropolis since you shattered Vaelor's crown!\""),
        ("lyra", "Elven Ranger Lyra", "Thornwood Scout", "Elven Ranger Lyra smiles from a quiet booth: \"Clean water flows beneath the Heart-Tree again—Thornwood's elders already sing your name in the canopy!\""),
        ("tavern_bark", "", "", "A caravan driver hoists a mug toward you: \"With Warlord Vane gone from Ravencrest, the east road's finally safe for honest wagons!\""),
        ("tavern_bark", "", "", "A weathered dockhand grins over his ale: \"Since you cleared out Saltfang Cove, the harbor lanterns have burned twice as bright!\""),
        ("tavern_bark", "", "", "Two prospectors clink mugs near the fire: \"Heard someone braved Karak-Zul and walked back out — Borin's been humming at his forge all week!\""),
        ("tavern_bark", "", "", "Pip Cogsworth's soot-smudged apprentice lifts a cider mug by the hearth: \"Brasshaven's pistons finally sleep quiet thanks to you—we owe you a round!\""),
        ("marta", "Herb-Wife Marta", "Oakhaven Forager", "Herb-Wife Marta grins from a corner booth: \"Ever since you shattered Morwenna's marsh-lanterns, the evening mist off Gloomfen smells of sweet cedar again!\""),
        ("garrick", "Ser Garrick", "Wounded Bannerman", "Ser Garrick lifts a spiced cider toward you from the corner bench: \"Oakhaven's banner still flies clean over Ashen Keep—never thought I'd live to see the Red Baron's fires out!\""),
        ("foreman_durn", "Foreman Durn", "Salt-Mine Survivor", "Foreman Durn laughs beside the hearth: \"No more singing quartz keeping my miners awake at night—drinks are on the salt-guild whenever you're in town!\""),
        ("tavern_bark", "", "", "A grizzled mountaineer raises his horn of mead toward you: \"Clear skies over Wyrm Ridge at last—the mountain shepherds swear the wind itself sings your name!\""),
        ("tavern_bark", "", "", "A coastal pilot claps his mug against the bar: \"With the Sunken Lighthouse beacon burning steady again, not a single cargo skiff has kissed the reef!\""),
        ("tavern_bark", "", "", "A hush falls near the hearth as younger sellswords study your scarred gear—word of a frontier legend travels fast in Oakhaven."),
        ("npc_tavern_bard", "Minstrel Lyra", "House Bard", "The hearthside bard tunes a silver string: \"Deed after deed—Oakhaven's children already trade tales of your name in the square!\""),
        ("bram", "Innkeeper Bram", "Owner of the Rusty Flagon", "Old Bram wipes a mug and nods your way: \"Word travels fast down the frontier road, traveler. Good to see a proven blade back by the fire.\""),
        ("tavern_bark", "", "", "A grey-bearded cooper taps a fresh oak cask: \"Word from the east road says an old sunken bell-tower cracked open after the last storm—plenty of iron and silver inside for brave hands.\""),
        ("tavern_bark", "", "", "Two off-duty scouts compare chalk sketches of the frontier: \"Take three or four turns down any outskirts trail and you're bound to stumble onto a forgotten dungeon door.\""),
        ("tavern_bark", "", "", "A young smith's apprentice warms his knuckles by the grate: \"Master Haldor's paying top praise for moonstone shards and frost essence—the forge has never burned brighter!\""),
        ("tbark_f_traveler", "Hooded Traveler", "Tavern Patron (woman)", "A hooded traveler sets a brass lantern beside her mug: \"Keep your eyes on the bridge pilings out past Oakhaven—highwaymen love a foggy toll-crossing.\""),
        ("tavern_bark", "", "", "A grizzled guild initiate rubs his sore shoulder: \"Master-at-Arms Varek drills harder than ever—and Ranger-Captain Thorne won't let you leave the hall till you can spot a snare blindfolded!\""),
        ("tavern_bark", "", "", "A bright-eyed apprentice mage flips through a dog-eared primer: \"Archivist Seraphina opened three new alcoves of spell-scrolls in the Guildhall east wing this morning!\""),
        ("tavern_bark", "", "", "A brass-peddler shakes mud from his boots near the hearth: \"Watch out for mire-hounds past the mossy waystone circle—nearly lost my whole tool-chest out there!\""),
        ("tbark_f_jeweler", "Silver-Haired Jeweler", "Tavern Patron (woman)", "A silver-haired jeweler clinks her pewter cup: \"Vault Steward Gareth keeps every lock in Oakhaven Vault polished to a mirror shine—not a single coin's ever gone missing under his watch.\""),
        ("tavern_bark", "", "", "A weathered herbalist sorts dried bundles beside the fire: \"High Cleric Aurelia's healing font at the Temple of the Dawn feels warmer than ever after sunrise.\""),
        ("tavern_bark", "", "", "A laughing market porter balances two crates on his shoulder: \"Borin's steel, Miri's potions, and Orin's glowing trinkets—Oakhaven's courtyard has everything an adventurer could want!\""),
        ("tavern_bark", "", "", "An old watch-scout taps his pipe against the hearthstone: \"Spotted ruin-stalker goblins stripping the fallen watchtower beacon out past the outskirts—bring a sharp blade if you head that way.\""),
        ("tavern_bark", "", "", "A traveling chronicler inks a fresh parchment page: \"Every blade and relic in the frontier seems to wake with hidden power these days—check your gear closely before a tough fight!\""),
        ("tavern_bark", "", "", "A cedar-cutter wipes golden sap from his knuckles: \"Found an amber-resin hollow out past the ridge—worth a pouch of silver if you don't wake the armored beetle sleeping inside!\""),
        ("tavern_bark", "", "", "A breathless tinker sets a dented copper kettle on the bar: \"Lost an axle to crag-hounds two miles north of Oakhaven—thank the Dawn for travelers who still carry sharp steel!\""),
        ("tbark_f_pilgrim", "Hooded Pilgrim", "Tavern Patron (woman)", "A hooded pilgrim warms her cloak beside the embers: \"If you hear a cracked bronze bell tolling through the marsh fog, don't follow the sound without an arcane ward ready.\""),
        ("tavern_waitress_mira", "Waitress Mira", "Tavern Waitress", "Waitress Mira sets down a tray of spiced cider with a grin: \"New faces drift into the Rusty Flagon every morning after a good night's rest—always worth checking the corner tables!\""),
        ("tavern_bark", "", "", "A borderland woodsman sharpens his hatchet by the hearth: \"Saw a silver-horned stag clear of poacher snares out by the west ridge—good omen for Oakhaven's trails!\""),
        ("tavern_bark", "", "", "A quarryman shakes grey slate dust from his cuffs: \"Old quarry lift north of town still has a loaded miner's chest dangling over the pit—if you can get past the shale-draker.\""),
        ("tavern_bark", "", "", "A cloaked courier warms a cup of mulled wine: \"Salt-rimed waystation on the cliff road's got highwaymen squatting in the stalls again—watch for trip-wires by the porch.\""),
        ("npc_tavern_bard", "Minstrel Lyra", "House Bard", "Minstrel Lyra strums a warm hearthside chord: \"From sunken dolmens to glowing bog-lanterns, every traveler who sits at Bram's tables brings back a finer ballad!\""),
        ("tavern_bark", "", "", "A scarred bounty-hunter taps the crimson wax seals on the square's notice board: \"Stack a Blood Moon or Horde Ambush contract if you've got the nerve—the payout's worth every scratch!\""),
        ("tavern_bark", "", "", "A veteran caravan guard shivers beside the hearth: \"Never underestimate how much ground a true frost giant or adult wyrm commands on the battlefield—keep your spacing!\""),
        ("tavern_bark", "", "", "A frontier cartographer unrolls a smudged charcoal sketch on the bar: \"Every road you walk beyond Oakhaven's north gate lifts a little more mist off the square's World Map!\""),
        ("tbark_f_ranger", "Dusty Ranger", "Tavern Patron (woman)", "A dusty ranger warms her boots by the grate: \"If you're hauling heavy gold out past the Whispering Waystones, touch the humming rune-ring—sends your coin straight to Oakhaven's Vault.\""),
        ("tavern_bark", "", "", "A salt-streaked deckhand laughs into his ale: \"Saw an iron-plated war-boar they call Grimjaw smash a supply wagon clean in half out past the ridge—good bounty on his tusks!\""),
        ("tavern_bark", "", "", "An autumn-cloaked herbalist sets a glowing mushroom cap on the table: \"Golden Amber Hollow's got a sheltered campfire where a weary traveler can catch a breath without paying inn-silver.\""),
        ("tavern_bark", "", "", "A grizzled scout taps his leather journal: \"Don't wait for quests to walk up to you—read the rumors in your Hero Journal and follow the matching trails through the wilds!\""),
        ("tbark_hearth_rowena", "Hearth-Cook Rowena", "Tavern Stew-Mistress", "Hearth-Cook Rowena ladles steaming venison broth into a stoneware bowl: \"Eat hot before you march—cold rations keep you breathing, yet warm stew puts spring back in your shield-arm!\""),
        ("tbark_hearth_vera", "Cheesemonger Vera", "Aged Wheel & Curd Seller", "Cheesemonger Vera slices a sliver from a wax-sealed wheel: \"Cave-aged cheddar from Cragside lasts three weeks in a saddlebag without spoiling—better company than dry biscuits!\""),
        ("tbark_hearth_helena", "Healer Helena", "Sanctuary Midwife & Nurse", "Healer Helena wraps clean linen around a courier's wrist: \"Half the bruises we tend at the Temple come from travelers rushing dark stairs without lighting a proper beeswax taper.\""),
        ("tbark_hearth_nadia", "Tactician Nadia", "War-Table Strategist", "Tactician Nadia traces chalk arrows across a tavern slate: \"Hold narrow stone doorways with heavy shields while your archers punish the flanks—never fight giants on their terms!\""),
        ("tbark_hearth_sigrid", "Watchwoman Sigrid", "Gatehouse Archer", "Watchwoman Sigrid shakes rain from her hooded cloak: \"Two short blasts on the gatehouse horn mean riders approaching; stay off the ditch-verge when wagons roll fast.\""),
        ("tbark_hearth_brennan", "Chimney-Sweep Brennan", "Town Sweep & Hearth-Hand", "Chimney-Sweep Brennan taps soot from his cap beside the chimney: \"Cleared jackdaw nests out of the Guildhall flue this morning—could see merchant sails clear down to Riverwood from the ridge!\""),
        ("tbark_hearth_tobias", "Cellarman Tobias", "Ale & Cider Tapster", "Cellarman Tobias thumps a fresh oak keg onto the bar-stand: \"Barley from the Heartland and cold well-water—Bram's autumn ale pours clearer than city gold!\""),
        ("tbark_hearth_rodrik", "Trapper Rodrik", "Thornwood Pelt-Hunter", "Trapper Rodrik greases a steel wolf-snare beside his boots: \"Saw fresh tusker tracks along the Thornwood verge—keep your torch dry if you're foraging after noon.\""),
        ("tbark_hearth_orian", "Lore-Keeper Orian", "Arcane Rune Tutor", "Lore-Keeper Orian shuts a brass-clasped primer with a sigh: \"Save your strongest spells for armored champions and clustered packs—nobody wins a long delve on an empty mana well.\""),
        ("tbark_hearth_rolf", "Groom Rolf", "Gate-Post Ostler", "Groom Rolf wipes stable-straw from his wool vest: \"Watered six Briarwatch pack-mules at the gate trough before noon—every driver swears the east road's busier than last spring.\""),
    ]
    for idx, (ck, spk, role, b) in enumerate(barks):
        add(ck, f"bark_{idx+1}", b, spk, role)

    # New Settlement Tavern Barks & Bram's Useless Advice from js/engine.js
    eng_txt = (ROOT / "js" / "engine.js").read_text(encoding="utf-8")
    m_tb = re.search(r"const NEW_SETTLEMENT_TAVERN_BARKS = \[([\s\S]*?)\];", eng_txt)
    if m_tb:
        for bm in re.finditer(
            r'\{\s*id:\s*"([^"]+)",\s*speaker:\s*"([^"]+)",\s*role:\s*"([^"]+)",\s*text:\s*`([^`]+)`\s*\}',
            m_tb.group(1),
        ):
            tid, spk, role, txt = bm.groups()
            add(tid, tid, txt, spk, role)
    m_adv = re.search(r"const BRAM_USELESS_ADVICE = \[([\s\S]*?)\];", eng_txt)
    if m_adv:
        for idx, adv_txt in enumerate(re.findall(r'"([^"]+)"', m_adv.group(1))):
            add("bram", f"bram_advice_{idx+1}", adv_txt)
    for idx, fallback_tip in enumerate([
        "Quiet bunch tonight — nobody at the tables is looking to join a party right now.",
        "All the patrons here already handed out their contracts, or the room is just drinking tonight.",
    ]):
        add("bram", f"bram_tip_fallback_{idx+1}", fallback_tip)

    # All Tavern NPCs (static NPCs + dynamic inn_rumor_* patrons from js/engine.js)
    for npc in data["npcs"] + data.get("rumorNpcs", []):
        nid = npc.get("id", "npc")
        name = npc.get("name", "")
        role = npc.get("role", "")
        safe_id = re.sub(r"[^a-z0-9_]+", "_", nid.lower())
        add(nid, f"npc_{safe_id}_greet", npc.get("greeting", ""), name, role)
        for idx, opt in enumerate(npc.get("options", [])):
            add(nid, f"npc_{safe_id}_opt{idx+1}", opt.get("reply", ""), name, role)

    # Townsfolk dialogue trees, Inn Visitors, House Bard & Living Streets barks
    tf_node_code = r"""
const fs = require('fs'), vm = require('vm');
const sb = {
  window: null,
  Image: class {},
  performance: { now: () => 0 },
  OAKHAVEN: { shops: {}, items: {} }
};
sb.window = sb;
for (const file of [
  'data/maps/nortaria_world_graph.js',
  'data/maps/settlements.js',
  'data/maps/terrain_profiles.js',
  'js/map_terrain.js',
  'js/nortaria_layouts.js',
  'data/maps/illustrated_districts.js',
  'js/living_streets.js',
  'data/maps/market_layouts.js',
  'js/settlement_markets.js',
  'js/settlement_rooms.js',
  'js/town_interiors.js'
]) {
  vm.runInNewContext(fs.readFileSync(file, 'utf8'), sb);
}
sb.OAKHAVEN.Interiors.init({});
sb.OAKHAVEN.Interiors.enter('tavern');
const bard = (sb.OAKHAVEN.Interiors.def?.npcs || []).find(n => n.id === 'npc_tavern_bard');
const ls = fs.readFileSync('js/living_streets.js', 'utf8');
const lm = ls.match(/const lines = (\{[\s\S]*?\n  \});/);
const streetLines = lm ? vm.runInNewContext('(' + lm[1] + ')', {}) : {};
console.log(JSON.stringify({
  visitors: sb.OAKHAVEN.TownsfolkData?.INN_VISITOR_POOL || [],
  bard: bard || null,
  townsfolk: sb.OAKHAVEN.TownsfolkData?.TOWNSFOLK_CONVERSATIONS || [],
  streetLines
}));
"""
    tf_raw = subprocess.check_output(["node", "-e", tf_node_code], cwd=str(ROOT), text=True, encoding="utf-8")
    tf_data = json.loads(tf_raw)

    for v in tf_data.get("visitors", []) + ([tf_data["bard"]] if tf_data.get("bard") else []):
        vid = v.get("id", "vis")
        vname = v.get("name", "")
        vrole = v.get("role", "")
        safe_id = re.sub(r"[^a-z0-9_]+", "_", vid.lower())
        add(vid, f"town_vis_{safe_id}_greet", v.get("greeting", ""), vname, vrole)
        for idx, opt in enumerate(v.get("options", [])):
            add(vid, f"town_vis_{safe_id}_opt{idx+1}", opt.get("reply", ""), vname, vrole)

    for tf in tf_data.get("townsfolk", []):
        tid = tf.get("id", "tf")
        tname = tf.get("name", "")
        trole = tf.get("role", "")
        tgender = tf.get("gender", "")
        safe_id = re.sub(r"[^a-z0-9_]+", "_", tid.lower())
        add(tid, f"town_tf_{safe_id}_greet", tf.get("greeting", ""), tname, trole, tgender)
        for idx, opt in enumerate(tf.get("options", [])):
            add(tid, f"town_tf_{safe_id}_opt{idx+1}", opt.get("reply", ""), tname, trole, tgender)

    male_voices = [("bm_george", 0.96), ("bm_lewis", 0.98), ("bm_daniel", 0.97)]
    female_voices = [("bf_emma", 1.02), ("bf_isabella", 0.94), ("af_heart", 1.01)]
    for cat, arr in tf_data.get("streetLines", {}).items():
        for i, line in enumerate(arr):
            for v, sp in male_voices + female_voices:
                txt = clean_text(line)
                if not txt:
                    continue
                h = fnv1a_32(txt)
                key = f"{v}|{h}"
                rel = f"audio/voices/town/street_{cat}_{i+1}_{v}_{h}.mp3"
                jobs.append((key, rel, txt, v, sp))

    return jobs


def collect_quest_jobs(data, quest_ids):
    jobs = []
    advs = data["adventures"]
    for qid in quest_ids:
        adv = advs.get(qid)
        if not adv:
            print(f"Warning: quest '{qid}' not found.", flush=True)
            continue
        safe_q = re.sub(r"[^a-z0-9_]+", "_", qid.lower())
        pages = adv.get("pages", {})
        for pnum, page in sorted(pages.items(), key=lambda kv: int(kv[0]) if str(kv[0]).isdigit() else 9999):
            txt = clean_text(page.get("text", ""))
            if not txt:
                continue
            h = fnv1a_32(txt)
            key = f"{QUEST_NARRATOR_VOICE}|{h}"
            rel = f"audio/voices/quests/{safe_q}_p{pnum}_{h}.mp3"
            jobs.append((key, rel, txt, QUEST_NARRATOR_VOICE, QUEST_NARRATOR_SPEED))
    return jobs


def collect_outskirts_jobs():
    """Extract every unique Outskirts encounter page text across all 3 zones, materials, and OutskirtsEncounters."""
    node_code = r"""
const fs = require('fs'), vm = require('vm');
const ITEMS = {};
const sb = { window: {}, rollRandomLoot: () => [] };
sb.window = sb;
sb.OAKHAVEN = {
  registerItems(o) { Object.assign(ITEMS, o); },
  registerShops() {},
  registerRecipes() {},
  NORTARIA_WORLD_GRAPH: { nodes: {} },
  RoadStories: null
};
vm.runInNewContext(fs.readFileSync('data/items/core_items.js', 'utf8'), sb);
const eng = fs.readFileSync('js/engine.js', 'utf8');
const zM = eng.match(/const WILDERNESS_ZONES = \[[\s\S]*?\n    \];/);
const bStart = eng.indexOf('const encounterBuilders = [');
const bEnd = eng.indexOf('return encounterBuilders[', bStart);
const bCode = eng.slice(bStart, bEnd);
const fn = new Function('ITEMS_DB', 'rollRandomLoot',
  zM[0] + '\n' +
  'const out = [];\n' +
  'for (const zone of WILDERNESS_ZONES) {\n' +
  '  for (const matId of zone.mats) {\n' +
  '    const lv = 3, dc = 11, baseGold = 28, baseXp = 48, lootRarity = "common";\n' +
  '    const matName = ITEMS_DB[matId]?.name || "Wild Herbs";\n' +
  '    const altMatId = zone.mats.find(m => m !== matId) || matId;\n' +
  '    const altMatName = ITEMS_DB[altMatId]?.name || matName;\n' +
  bCode + '\n' +
  '    encounterBuilders.forEach((b, bi) => {\n' +
  '      const e = b();\n' +
  '      if (e && e.pages) {\n' +
  '        for (const [pn, pg] of Object.entries(e.pages)) {\n' +
  '          if (pg && pg.text) out.push({ zone: zone.id, bi: bi + 1, pn, text: pg.text });\n' +
  '        }\n' +
  '      }\n' +
  '    });\n' +
  '  }\n' +
  '}\n' +
  'return out;'
);
const out = fn(ITEMS, () => []);
const oeCode = fs.readFileSync('data/maps/outskirts_encounters.js', 'utf8');
vm.runInNewContext(oeCode, sb);
const oeList = sb.OAKHAVEN?.OutskirtsEncounters?.LIST || [];
for (const e of oeList) {
  if (typeof e.build !== 'function') continue;
  const a1 = e.build(1, 'ZONE_A');
  const a2 = e.build(10, 'ZONE_B');
  for (const [pn, pg1] of Object.entries(a1?.pages || {})) {
    const t1 = pg1?.text || '';
    const t2 = a2?.pages?.[pn]?.text || '';
    if (t1 && t1 === t2) {
      out.push({ zone: 'oe', bi: e.id, pn, text: t1 });
    }
  }
}
const bpM = oeCode.match(/function buildPatrol\(lv, zone\) \{[\s\S]*?\n  \}/);
if (bpM) {
  const buildPatrol = vm.runInNewContext('(' + bpM[0] + ')', { scaleStats: () => ({ level: 1, hp: 10, ac: 10, atk: 1, dmg: 2, xp: 10, gp: 5 }) });
  for (const id of ['bandit_patrol', 'woodland_bear']) {
    const adv = buildPatrol.call({ id, title: id, discoverLine: '', tokens: [] }, 1, 'ZONE_A');
    for (const [pn, pg] of Object.entries(adv?.pages || {})) {
      if (pg?.text) out.push({ zone: 'oe', bi: id, pn, text: pg.text });
    }
  }
}
console.log(JSON.stringify(out));
"""
    res = subprocess.run(
        ["node", "-e", node_code],
        cwd=str(ROOT),
        capture_output=True,
        text=True,
        encoding="utf-8",
        check=True,
    )
    entries = json.loads(res.stdout)
    jobs = []
    for e in entries:
        txt = clean_text(e.get("text", ""))
        if not txt:
            continue
        h = fnv1a_32(txt)
        key = f"{QUEST_NARRATOR_VOICE}|{h}"
        prefix = f"{e['zone']}_e{e['bi']}" if e["zone"] != "oe" else f"oe_{e['bi']}"
        rel = f"audio/voices/outskirts/{prefix}_p{e['pn']}_{h}.mp3"
        jobs.append((key, rel, txt, QUEST_NARRATOR_VOICE, QUEST_NARRATOR_SPEED))
    return jobs


def collect_new_character_jobs():
    """Extract newly added character/townsfolk/companion/road voicelines."""
    node_code = r"""
const fs = require('fs'), vm = require('vm');
const sb = { window: {} };
sb.window = sb;
sb.OAKHAVEN = {
  NORTARIA_WORLD_GRAPH: { locations: [] },
  registerItems() {}, registerShops() {}, registerRecipes() {}
};
sb.OAKHAVEN_ITEM_IMAGES = {};
for (const f of [
  'data/classes/companion_profiles.js',
  'data/maps/nortaria_society.js',
  'data/maps/road_stories.js'
]) {
  vm.runInNewContext(fs.readFileSync(f, 'utf8'), sb);
}
const ls = fs.readFileSync('js/living_streets.js', 'utf8');
const lm = ls.match(/const lines = (\{[\s\S]*?\n  \});/);
const streetLines = lm ? vm.runInNewContext('(' + lm[1] + ')', {}) : {};
const sm = fs.readFileSync('js/settlement_markets.js', 'utf8');
const nm = sm.match(/const names = (\{[\s\S]*?\n  \});/);
const marketNames = nm ? vm.runInNewContext('(' + nm[1] + ')', {}) : {};
const out = {
  houses: sb.OAKHAVEN.SocietyData?.houses || [],
  traits: sb.OAKHAVEN.SocietyData?.traits || {},
  genericBarks: sb.OAKHAVEN.CompanionProfiles?.GENERIC_BARKS || [],
  recruitBarks: sb.OAKHAVEN.CompanionProfiles?.RECRUIT_BARKS || [],
  streetLines,
  marketNames,
  roadStories: sb.OAKHAVEN.RoadStories?.list || sb.OAKHAVEN.RoadStories?.LIST || []
};
console.log(JSON.stringify(out));
"""
    raw = subprocess.check_output(["node", "-e", node_code], cwd=str(ROOT), text=True, encoding="utf-8")
    d = json.loads(raw)
    jobs = []
    male_voices = [("bm_george", 0.96), ("bm_lewis", 0.98), ("bm_daniel", 0.97)]
    female_voices = [("bf_emma", 1.02), ("bf_isabella", 0.94), ("af_heart", 1.01)]
    all_six = male_voices + female_voices

    def add_voice(slug, raw_text, voice, speed):
        txt = clean_text(raw_text)
        if not txt:
            return
        h = fnv1a_32(txt)
        key = f"{voice}|{h}"
        rel = f"audio/voices/town/{slug}_{voice}_{h}.mp3"
        jobs.append((key, rel, txt, voice, speed))

    # 1. Nortaria Society 7 Envoys
    for h in d.get("houses", []):
        ck = f"envoy_{h['id']}"
        voice, speed = get_town_voice(ck, h.get("leader", ""), h.get("name", ""))
        add_voice(f"{ck}_motto", h.get("motto", ""), voice, speed)
        add_voice(f"{ck}_pitch", h.get("pitch", ""), voice, speed)

    # 2. Companion personality questions & endings (3 male + 3 female voices)
    for tname, t in d.get("traits", {}).items():
        slug = re.sub(r"[^a-z0-9_]+", "_", tname.lower())
        for v, sp in all_six:
            add_voice(f"trait_{slug}_q", t.get("question", ""), v, sp)
            add_voice(f"trait_{slug}_end", t.get("ending", ""), v, sp)

    # 3. Companion generic & recruit barks (3 male + 3 female voices)
    for i, b in enumerate(d.get("genericBarks", [])):
        for v, sp in all_six:
            add_voice(f"comp_gen_{i+1}", b, v, sp)
    for i, b in enumerate(d.get("recruitBarks", [])):
        for v, sp in all_six:
            add_voice(f"comp_rec_{i+1}", b, v, sp)

    # 4. Living streets crowd barks (3 male + 3 female voices)
    for cat, arr in d.get("streetLines", {}).items():
        for i, line in enumerate(arr):
            for v, sp in all_six:
                add_voice(f"street_{cat}_{i+1}", line, v, sp)

    # 5. Settlement market shopkeeper descriptions (all 3M + 3F voices for dynamic settlement vendors)
    for sk, info in d.get("marketNames", {}).items():
        if isinstance(info, list) and len(info) >= 2:
            for v, sp in all_six:
                add_voice(f"market_{sk}", info[1], v, sp)

    # 6. Road Stories (passing travelers matched by character gender & token art + narrator outcome pages)
    road_gender_overrides = {
        "passing_hearth": "male",   # Old Berrit (villager_03.png, "his dry tinder")
        "passing_liars": "male",    # Choirmaster (villager_15.png, scene mentions "Ada")
        "passing_poem": "male",     # Flautist (villager_90.png, "Teach him", scene mentions "bride")
        "passing_bridge": "female", # Half-orc carpenter (villager_05.png)
        "passing_bees": "female",   # Beekeeper (villager_38.png)
        "passing_scent": "female",  # Gnoll perfumer (villager_12.png)
        "passing_ink": "female",    # Mapmaker (villager_32.png)
        "passing_stairs": "female", # Mushroom traveler (villager_34.png)
        "passing_mail": "female",   # Courier (villager_14.png)
        "passing_cheese": "female", # Ratfolk racer (villager_54.png)
        "passing_moth": "female",   # Reader (villager_63.png)
        "passing_snow": "female",   # Halfling in mittens (villager_22.png)
        "passing_clock": "female",  # Clockmaker (villager_70.png)
        "passing_boat": "female",   # Alseid (villager_23.png)
    }
    for rs in d.get("roadStories", []):
        sid = re.sub(r"[^a-z0-9_]+", "_", rs.get("id", "road").lower())
        forced_g = road_gender_overrides.get(sid)
        if forced_g:
            h = int(fnv1a_32(sid), 16)
            pool = ["bf_emma", "bf_isabella", "af_heart"] if forced_g == "female" else ["bm_george", "bm_lewis", "bm_daniel"]
            voice = pool[h % len(pool)]
            speed = [0.93, 0.97, 1.01, 1.05][(h >> 6) % 4]
        else:
            blob = f"{rs.get('title', '')} {rs.get('scene', '')}"
            voice, speed = get_town_voice(sid, blob, blob)
        add_voice(f"{sid}_call", rs.get("call", ""), voice, speed)
        add_voice(f"{sid}_scene", rs.get("scene", ""), QUEST_NARRATOR_VOICE, QUEST_NARRATOR_SPEED)
        for oidx, opt in enumerate(rs.get("options", [])):
            for branch_name in ("success", "failure"):
                br = opt.get(branch_name)
                if isinstance(br, dict) and br.get("text"):
                    add_voice(f"{sid}_opt{oidx+1}_{branch_name}", br["text"], QUEST_NARRATOR_VOICE, QUEST_NARRATOR_SPEED)
    add_voice("passing_victory_common", "The road is yours again. You gather your company and move on.", QUEST_NARRATOR_VOICE, QUEST_NARRATOR_SPEED)
    add_voice("passing_escape_common", "You lose your pursuers at a bend in the road.", QUEST_NARRATOR_VOICE, QUEST_NARRATOR_SPEED)

    return jobs


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--town", action="store_true", help="Generate all Oakhaven town NPC & tavern voices")
    ap.add_argument("--new-content", action="store_true", help="Generate newly added townsfolk, envoy, companion & road voicelines (3M/3F)")
    ap.add_argument("--outskirts", action="store_true", help="Generate all Outskirts random encounter voices across all zones")
    ap.add_argument("--enriched", action="store_true", help="Generate all core + enriched quests")
    ap.add_argument("--all-quests", action="store_true", help="Generate all 325 quests in data/quests/*.js")
    ap.add_argument("--quests", type=str, default="", help="Comma-separated quest IDs to generate")
    ap.add_argument("--bitrate", type=int, default=48, help="MP3 bitrate in kbps (32 or 48)")
    ap.add_argument("--limit", type=int, default=0, help="Optional cap on newly generated clips this run")
    ap.add_argument("--workers", type=int, default=0, help="Worker processes (0 = auto)")
    args = ap.parse_args()

    if not args.town and not args.new_content and not args.outskirts and not args.enriched and not args.all_quests and not args.quests:
        ap.print_help()
        return

    ensure_models()
    data = extract_game_data()
    manifest = load_existing_manifest()

    jobs = []
    if args.town:
        jobs.extend(collect_town_jobs(data))
    if args.new_content:
        jobs.extend(collect_new_character_jobs())
    if args.outskirts:
        jobs.extend(collect_outskirts_jobs())

    quest_ids = []
    if args.all_quests:
        quest_ids.extend(sorted(data["adventures"].keys()))
    elif args.enriched:
        # Core quests + all enriched quests from scripts/quest_enrichment_log.json
        core_ids = ["malakor", "thornwood", "thornwood_part2", "saltfang", "st_jude", "karak_zul", "crimson_spire"]
        quest_ids.extend(core_ids)
        log_path = ROOT / "scripts" / "quest_enrichment_log.json"
        if log_path.exists():
            qlog = json.loads(log_path.read_text(encoding="utf-8"))
            for qid in qlog.get("questPasses", {}).keys():
                if qid not in quest_ids:
                    quest_ids.append(qid)
    if args.quests:
        for qid in [x.strip() for x in args.quests.split(",") if x.strip()]:
            if qid not in quest_ids:
                quest_ids.append(qid)

    if quest_ids:
        jobs.extend(collect_quest_jobs(data, quest_ids))

    # Deduplicate by manifest key
    unique = {}
    for job in jobs:
        if job[0] not in unique:
            unique[job[0]] = job

    todo = []
    for key, rel, txt, voice, speed in unique.values():
        out_path = ROOT / rel
        if key in manifest and (ROOT / manifest[key]).exists():
            continue
        if out_path.exists():
            manifest[key] = rel
            continue
        todo.append((key, rel, txt, voice, speed))

    print(f"Total unique clips requested: {len(unique)} | Already cached: {len(unique) - len(todo)} | To generate: {len(todo)}", flush=True)
    if args.limit and len(todo) > args.limit:
        todo = todo[: args.limit]
        print(f"Capped to {args.limit} clips for this run.", flush=True)

    if not todo:
        save_manifest(manifest)
        print("All requested voice clips are already up to date!", flush=True)
        return

    workers = args.workers if args.workers > 0 else min(6, max(1, (os.cpu_count() or 2) // 4))
    if len(todo) <= 2:
        workers = 1

    generated = 0
    if workers == 1:
        kokoro = _make_kokoro(4)
        for idx, (key, rel, txt, voice, speed) in enumerate(todo, 1):
            out_path = ROOT / rel
            try:
                ok = synth_to_mp3(kokoro, txt, voice, speed, out_path, bitrate=args.bitrate)
                if ok:
                    manifest[key] = rel
                    generated += 1
                    if generated % 20 == 0 or generated == len(todo):
                        save_manifest(manifest)
                        print(f"Progress: {idx}/{len(todo)} ({rel})", flush=True)
            except Exception as e:
                print(f"Error generating {rel}: {e}", flush=True)
    else:
        threads_per_worker = max(2, min(4, (os.cpu_count() or 4) // workers))
        print(f"Synthesizing with {workers} workers ({threads_per_worker} threads/worker)...", flush=True)
        with ProcessPoolExecutor(
            max_workers=workers,
            initializer=_init_worker,
            initargs=(threads_per_worker, args.bitrate),
        ) as ex:
            futs = [ex.submit(_worker_job, job) for job in todo]
            for idx, fut in enumerate(as_completed(futs), 1):
                key, rel, ok, err = fut.result()
                if ok:
                    manifest[key] = rel
                    generated += 1
                    if generated % 20 == 0 or idx == len(todo):
                        save_manifest(manifest)
                        print(f"Progress: {idx}/{len(todo)} ({rel})", flush=True)
                elif err:
                    print(f"Error generating {rel}: {err}", flush=True)

    save_manifest(manifest)
    print(f"Done! Generated {generated} new MP3 clips. Total in manifest: {len(manifest)}.", flush=True)


_WORKER_KOKORO = None
_WORKER_BITRATE = 48


def _make_kokoro(intra_threads: int = 4) -> Kokoro:
    opts = rt.SessionOptions()
    opts.intra_op_num_threads = intra_threads
    opts.inter_op_num_threads = 1
    sess = rt.InferenceSession(str(MODEL_ONNX), sess_options=opts, providers=["CPUExecutionProvider"])
    return Kokoro.from_session(sess, str(VOICES_BIN))


def _init_worker(intra_threads: int, bitrate: int):
    global _WORKER_KOKORO, _WORKER_BITRATE
    _WORKER_KOKORO = _make_kokoro(intra_threads)
    _WORKER_BITRATE = bitrate


def _worker_job(job):
    key, rel, txt, voice, speed = job
    out_path = ROOT / rel
    try:
        ok = synth_to_mp3(_WORKER_KOKORO, txt, voice, speed, out_path, bitrate=_WORKER_BITRATE)
        return (key, rel, ok, None)
    except Exception as e:
        return (key, rel, False, str(e))


if __name__ == "__main__":
    main()
