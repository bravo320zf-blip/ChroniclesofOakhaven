/* ============================================================
   CHRONICLES OF OAKHAVEN — FANTASY MUSIC & TACTILE SFX ENGINE
   Hybrid Web Audio API procedural medieval synthesizer + foley
   SFX engine with automatic optional local MP3 override support
   (audio/music/town.mp3, tavern.mp3, adventure.mp3, combat.mp3).
   Works 100% offline over file:// with zero dependencies!
   ============================================================ */
(function (global) {
  "use strict";

  const STORAGE_KEY = "oakhaven_audio_prefs_v1";

  let ctx = null;
  let masterGain = null;
  let musicGain = null;
  let sfxGain = null;
  let ambienceGain = null;
  let ambienceWetGain = null;
  let reverbNode = null;
  let noiseBuffer = null;
  let pinkNoiseBuffer = null;
  let brownNoiseBuffer = null;

  let prefs = {
    muted: false,
    musicEnabled: true,
    sfxEnabled: true,
    ambienceEnabled: true,
    musicVol: 0.50,
    sfxVol: 0.65,
    ambienceVol: 0.42,
    v2Vol50Defaulted: true
  };

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (saved && typeof saved === "object") prefs = { ...prefs, ...saved };
    if (!prefs.v2Vol50Defaulted) {
      prefs.musicEnabled = true;
      prefs.musicVol = 0.50;
      prefs.v2Vol50Defaulted = true;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    }
  } catch (_) {}

  function savePrefs() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs)); } catch (_) {}
  }

  // Note frequency helper (A4 = 440Hz)
  const NOTE_MAP = { C: 0, "C#": 1, Db: 1, D: 2, "D#": 3, Eb: 3, E: 4, F: 5, "F#": 6, Gb: 6, G: 7, "G#": 8, Ab: 8, A: 9, "A#": 10, Bb: 10, B: 11 };
  function noteFreq(noteStr) {
    if (!noteStr) return 0;
    const m = String(noteStr).match(/^([A-G][#b]?)(\d)$/);
    if (!m) return 0;
    const midi = (parseInt(m[2], 10) + 1) * 12 + NOTE_MAP[m[1]];
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  function ensureContext() {
    if (!ctx) {
      const AC = global.AudioContext || global.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();

      masterGain = ctx.createGain();
      musicGain = ctx.createGain();
      sfxGain = ctx.createGain();
      ambienceGain = ctx.createGain();
      ambienceWetGain = ctx.createGain();
      ambienceWetGain.gain.value = 0.24;

      // Subtle warm hall reverb impulse for medieval harp/flute/bell bloom & spatial ambience
      const irLen = Math.floor(ctx.sampleRate * 1.4);
      const irBuf = ctx.createBuffer(2, irLen, ctx.sampleRate);
      for (let ch = 0; ch < 2; ch++) {
        const data = irBuf.getChannelData(ch);
        for (let i = 0; i < irLen; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / irLen, 2.6) * 0.28;
        }
      }
      reverbNode = ctx.createConvolver();
      reverbNode.buffer = irBuf;

      const reverbWet = ctx.createGain();
      reverbWet.gain.value = 0.30;

      musicGain.connect(masterGain);
      musicGain.connect(reverbNode);
      reverbNode.connect(reverbWet);
      reverbWet.connect(masterGain);

      sfxGain.connect(masterGain);
      ambienceGain.connect(masterGain);
      ambienceGain.connect(ambienceWetGain);
      ambienceWetGain.connect(reverbNode);
      masterGain.connect(ctx.destination);

      // Shared white-noise buffer for foley SFX (parchment, footsteps, fire, bombs)
      const nLen = ctx.sampleRate * 1.5;
      noiseBuffer = ctx.createBuffer(1, nLen, ctx.sampleRate);
      const nd = noiseBuffer.getChannelData(0);
      for (let i = 0; i < nLen; i++) nd[i] = Math.random() * 2 - 1;

      // Seamless loopable 4-second Pink & Brown noise buffers for wind, surf, rivers, and chatter beds
      const loopLen = ctx.sampleRate * 4;
      const xfade = Math.min(Math.floor(ctx.sampleRate * 0.25), Math.floor(loopLen / 8));
      const crossfadeLoop = (arr) => {
        for (let i = 0; i < xfade; i++) {
          const w = i / xfade;
          const tailIdx = loopLen - xfade + i;
          const head = arr[i];
          const tail = arr[tailIdx];
          arr[i] = head * w + tail * (1 - w);
          arr[tailIdx] = tail * w + head * (1 - w);
        }
      };

      pinkNoiseBuffer = ctx.createBuffer(1, loopLen, ctx.sampleRate);
      const pd = pinkNoiseBuffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < loopLen; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        pd[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
        b6 = white * 0.115926;
      }
      crossfadeLoop(pd);

      brownNoiseBuffer = ctx.createBuffer(1, loopLen, ctx.sampleRate);
      const bd = brownNoiseBuffer.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < loopLen; i++) {
        const white = Math.random() * 2 - 1;
        lastOut = (lastOut + 0.02 * white) / 1.02;
        bd[i] = lastOut * 3.1;
      }
      crossfadeLoop(bd);

      applyVolumes();
    }
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function applyVolumes() {
    if (!ctx || !masterGain) return;
    const t = ctx.currentTime;
    masterGain.gain.setTargetAtTime(prefs.muted ? 0 : 1, t, 0.03);
    musicGain.gain.setTargetAtTime(prefs.musicEnabled ? prefs.musicVol : 0, t, 0.08);
    sfxGain.gain.setTargetAtTime(prefs.sfxEnabled ? prefs.sfxVol : 0, t, 0.03);
    if (ambienceGain) {
      ambienceGain.gain.setTargetAtTime(prefs.ambienceEnabled ? prefs.ambienceVol : 0, t, 0.12);
    }
    if (activeHtmlAudio) {
      activeHtmlAudio.volume = (prefs.muted || !prefs.musicEnabled) ? 0 : Math.min(1, prefs.musicVol);
    }
  }

  /* ------------------------------------------------------------
     INSTRUMENT VOICES FOR PROCEDURAL FANTASY MUSIC
     ------------------------------------------------------------ */
  const activeVoices = new Set();

  function trackVoice(sources, nodes) {
    const entry = { sources: sources || [], nodes: nodes || [] };
    activeVoices.add(entry);
    const cleanup = () => {
      activeVoices.delete(entry);
      entry.nodes.forEach(safeDisconnect);
    };
    return cleanup;
  }

  function stopAllTrackedVoices() {
    for (const entry of Array.from(activeVoices)) {
      activeVoices.delete(entry);
      entry.sources.forEach(s => { try { s.stop(); } catch (_) {} });
      entry.nodes.forEach(safeDisconnect);
    }
  }

  function playHarp(freq, startTime, dur = 0.75, vol = 0.16) {
    if (!ctx || !freq || freq <= 0) return;
    const safeDur = Math.max(0.08, dur);
    const t0 = Math.max(ctx.currentTime, startTime);
    const safeVol = Math.max(0.001, vol);
    const atkEnd = t0 + Math.min(0.014, safeDur * 0.25);
    const endT = t0 + safeDur;

    const osc = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const g = ctx.createGain();
    const g2 = ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, t0);
    osc2.type = "sine";
    osc2.frequency.setValueAtTime(freq * 2, t0);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(Math.min(3200, Math.max(320, freq * 6)), t0);
    filter.frequency.exponentialRampToValueAtTime(Math.max(260, freq * 1.4), endT);

    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(safeVol, atkEnd);
    g.gain.exponentialRampToValueAtTime(0.0005, endT);
    g2.gain.value = 0.25;

    osc.connect(filter);
    osc2.connect(g2);
    g2.connect(filter);
    filter.connect(g);
    g.connect(musicGain);

    const done = trackVoice([osc, osc2], [osc, osc2, g2, filter, g]);
    osc.onended = done;
    osc.start(t0);
    osc2.start(t0);
    osc.stop(endT + 0.04);
    osc2.stop(endT + 0.04);
  }

  function playFlute(freq, startTime, dur = 0.6, vol = 0.11) {
    if (!ctx || !freq || freq <= 0) return;
    const safeDur = Math.max(0.08, dur);
    const t0 = Math.max(ctx.currentTime, startTime);
    const safeVol = Math.max(0.001, vol);
    const atkEnd = t0 + Math.min(0.08, safeDur * 0.25);
    const holdEnd = Math.max(atkEnd + 0.01, t0 + safeDur * 0.70);
    const endT = Math.max(holdEnd + 0.02, t0 + safeDur);

    const osc = ctx.createOscillator();
    const vib = ctx.createOscillator();
    const vibG = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    const g = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, t0);
    vib.type = "sine";
    vib.frequency.setValueAtTime(5.2, t0);
    vibG.gain.setValueAtTime(freq * 0.007, t0);
    vib.connect(vibG);
    vibG.connect(osc.frequency);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(2200, t0);

    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(safeVol, atkEnd);
    g.gain.setValueAtTime(safeVol * 0.85, holdEnd);
    g.gain.exponentialRampToValueAtTime(0.0005, endT);

    osc.connect(filter);
    filter.connect(g);
    g.connect(musicGain);

    const done = trackVoice([osc, vib], [osc, vib, vibG, filter, g]);
    osc.onended = done;
    osc.start(t0);
    vib.start(t0);
    osc.stop(endT + 0.04);
    vib.stop(endT + 0.04);
  }

  function playPad(freq, startTime, dur = 1.6, vol = 0.05) {
    if (!ctx || !freq || freq <= 0) return;
    const safeDur = Math.max(0.25, dur);
    const t0 = Math.max(ctx.currentTime, startTime);
    const safeVol = Math.max(0.001, vol);
    const atkEnd = t0 + Math.min(0.32, safeDur * 0.30);
    const holdEnd = Math.max(atkEnd + 0.02, t0 + safeDur * 0.70);
    const endT = Math.max(holdEnd + 0.04, t0 + safeDur);

    const o1 = ctx.createOscillator();
    const o2 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const g = ctx.createGain();

    o1.type = "triangle";
    o2.type = "sine";
    o1.frequency.setValueAtTime(freq, t0);
    o2.frequency.setValueAtTime(freq * 2, t0);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(360, t0);

    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(safeVol, atkEnd);
    g.gain.linearRampToValueAtTime(Math.max(0.001, safeVol * 0.65), holdEnd);
    g.gain.exponentialRampToValueAtTime(0.0001, endT);

    o1.connect(filter);
    o2.connect(filter);
    filter.connect(g);
    g.connect(musicGain);

    const done = trackVoice([o1, o2], [o1, o2, filter, g]);
    o1.onended = done;
    o1.start(t0);
    o2.start(t0);
    o1.stop(endT + 0.04);
    o2.stop(endT + 0.04);
  }

  function playDrum(startTime, accent = false) {
    if (!ctx) return;
    const t0 = Math.max(ctx.currentTime, startTime);
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(accent ? 135 : 105, t0);
    osc.frequency.exponentialRampToValueAtTime(44, t0 + 0.16);
    g.gain.setValueAtTime(accent ? 0.24 : 0.14, t0);
    g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.20);
    osc.connect(g);
    g.connect(musicGain);
    const done = trackVoice([osc], [osc, g]);
    osc.onended = done;
    osc.start(t0);
    osc.stop(t0 + 0.22);
  }

  function playBrass(freq, startTime, dur = 0.35, vol = 0.12) {
    if (!ctx || !freq || freq <= 0) return;
    const safeDur = Math.max(0.08, dur);
    const t0 = Math.max(ctx.currentTime, startTime);
    const safeVol = Math.max(0.001, vol);
    const atkEnd = t0 + Math.min(0.03, safeDur * 0.25);
    const endT = t0 + safeDur;

    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const g = ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(freq, t0);
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1100, t0);
    filter.frequency.exponentialRampToValueAtTime(480, endT);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(safeVol, atkEnd);
    g.gain.exponentialRampToValueAtTime(0.001, endT);
    osc.connect(filter);
    filter.connect(g);
    g.connect(musicGain);
    const done = trackVoice([osc], [osc, filter, g]);
    osc.onended = done;
    osc.start(t0);
    osc.stop(endT + 0.04);
  }

  /* ------------------------------------------------------------
     4 DYNAMIC FANTASY MUSIC THEMES (Procedural Sequencer)
     ------------------------------------------------------------ */
  const THEMES = {
    town: {
      stepMs: 360,
      harp:  ["D3","A3","F4","A3", "C3","G3","E4","G3", "Bb2","F3","D4","F3", "A2","E3","C4","E3"],
      flute: ["A4",null,"B4","A4", "G4",null,"E4",null, "F4",null,"G4","F4", "E4",null,"D4",null],
      pad:   ["D2",null,null,null, "C2",null,null,null, "Bb1",null,null,null, "A1",null,null,null],
      drums: null
    },
    tavern: {
      stepMs: 250,
      harp:  ["G3","B3","D4","G3","B3","D4", "C3","E3","G3","C3","E3","G3", "D3","F#3","A3","D3","F#3","A3", "G3","B3","D4","D3","F#3","A3"],
      flute: ["D5","B4","G4","A4","B4","D5", "E5","C5","G4","E5",null,"D5", "F#5","D5","A4","C5","B4","A4", "G4",null,"B4","A4",null,null],
      pad:   ["G2",null,null,null,null,null, "C2",null,null,null,null,null, "D2",null,null,null,null,null, "G2",null,null,null,null,null],
      drums: [1,0,0,2,0,0, 1,0,0,2,0,0, 1,0,0,2,0,0, 1,0,2,1,0,0]
    },
    adventure: {
      stepMs: 460,
      harp:  ["E3","B3",null,"G3", "C3","G3",null,"E3", "A2","E3",null,"C3", "B2","F#3",null,"D#3"],
      flute: ["E4",null,null,"G4", "F#4",null,null,null, "E4",null,"D4",null, "B3",null,null,null],
      pad:   ["E2",null,null,null, "C2",null,null,null, "A1",null,null,null, "B1",null,null,null],
      drums: null
    },
    combat: {
      stepMs: 185,
      harp:  ["D3","D3","F3","D3", "A3","G3","F3","E3", "D3","D3","F3","D3", "C3","E3","G3","A3"],
      brass: ["D4",null,null,"F4", "A4",null,"G4","F4", "E4",null,"C4",null, "D4",null,null,null],
      pad:   ["D2",null,null,null, "Bb1",null,null,null, "C2",null,null,null, "A1",null,null,null],
      drums: [1,0,2,0, 1,2,0,2, 1,0,2,0, 1,0,2,1]
    }
  };

  let currentTheme = null;
  let seqTimer = null;
  let seqStep = 0;
  let activeHtmlAudio = null;

  function stopMusicLoop() {
    if (seqTimer) { clearInterval(seqTimer); seqTimer = null; }
    stopAllTrackedVoices();
    if (activeHtmlAudio) {
      try { activeHtmlAudio.pause(); activeHtmlAudio.currentTime = 0; } catch (_) {}
      activeHtmlAudio = null;
    }
  }

  function startProceduralTheme(themeName) {
    const th = THEMES[themeName] || THEMES.town;
    seqStep = 0;
    const len = th.harp.length;

    const tick = () => {
      if (document.hidden || !ctx || ctx.state !== "running" || prefs.muted || !prefs.musicEnabled) return;
      const now = ctx.currentTime + 0.03;
      const i = seqStep % len;

      const hNote = th.harp[i];
      if (hNote) playHarp(noteFreq(hNote), now, th.stepMs / 1000 * 2.2, themeName === "combat" ? 0.14 : 0.15);

      if (th.flute && th.flute[i]) {
        playFlute(noteFreq(th.flute[i]), now, th.stepMs / 1000 * 1.9, 0.10);
      }
      if (th.brass && th.brass[i]) {
        playBrass(noteFreq(th.brass[i]), now, th.stepMs / 1000 * 1.8, 0.11);
      }
      if (th.pad && th.pad[i]) {
        playPad(noteFreq(th.pad[i]), now, (th.stepMs / 1000) * 4.2, themeName === "adventure" ? 0.08 : 0.06);
      }
      if (th.drums && th.drums[i]) {
        playDrum(now, th.drums[i] === 1);
      }
      seqStep++;
    };

    tick();
    seqTimer = setInterval(tick, th.stepMs);
  }

  function setMusic(themeName) {
    if (!themeName) return;
    if (currentTheme === themeName && (seqTimer || activeHtmlAudio)) return;
    currentTheme = themeName;
    stopMusicLoop();
    if (!ctx) return; // Will start automatically on first user gesture
    startProceduralTheme(themeName);
  }

  /* ------------------------------------------------------------
     25+ TACTILE FOLEY SOUND EFFECTS
     ------------------------------------------------------------ */
  function noiseBurst(startTime, dur, filterType, freq, q = 1, vol = 0.2) {
    if (!ctx || !noiseBuffer) return;
    const safeDur = Math.max(0.02, dur);
    const t0 = Math.max(ctx.currentTime, startTime);
    const safeVol = Math.max(0.001, vol);
    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer;
    const f = ctx.createBiquadFilter();
    f.type = filterType;
    f.frequency.setValueAtTime(Math.max(40, freq), t0);
    f.Q.value = Math.min(4.0, Math.max(0.2, q));
    const g = ctx.createGain();
    g.gain.setValueAtTime(safeVol, t0);
    g.gain.exponentialRampToValueAtTime(0.0008, t0 + safeDur);
    src.connect(f);
    f.connect(g);
    g.connect(sfxGain);
    const done = trackVoice([src], [src, f, g]);
    src.onended = done;
    src.start(t0, Math.random() * 0.4, safeDur + 0.02);
  }

  function tone(type, freq1, freq2, startTime, dur, vol = 0.2) {
    if (!ctx || !freq1 || freq1 <= 0) return;
    const safeDur = Math.max(0.02, dur);
    const t0 = Math.max(ctx.currentTime, startTime);
    const safeVol = Math.max(0.001, vol);
    const atkEnd = t0 + Math.min(0.008, safeDur * 0.3);
    const endT = Math.max(atkEnd + 0.005, t0 + safeDur);
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq1, t0);
    if (freq2 && freq2 !== freq1) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, freq2), endT);
    }
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(safeVol, atkEnd);
    g.gain.exponentialRampToValueAtTime(0.0008, endT);
    osc.connect(g);
    g.connect(sfxGain);
    const done = trackVoice([osc], [osc, g]);
    osc.onended = done;
    osc.start(t0);
    osc.stop(endT + 0.03);
  }

  let lastHoverAt = 0;

  function playSfx(name) {
    if (prefs.muted || !prefs.sfxEnabled) return;
    const c = ensureContext();
    if (!c) return;
    if (c.state !== "running") {
      try { c.resume().catch(() => {}); } catch (_) {}
      return;
    }
    const t = c.currentTime + 0.005;

    switch (name) {
      case "click":
        tone("triangle", 540, 260, t, 0.045, 0.14);
        noiseBurst(t, 0.025, "highpass", 1800, 1, 0.06);
        break;

      case "hover":
        if (performance.now() - lastHoverAt < 55) return;
        lastHoverAt = performance.now();
        tone("sine", 780, 620, t, 0.025, 0.035);
        break;

      case "step": {
        const pitch = 140 + Math.random() * 55;
        noiseBurst(t, 0.055, "bandpass", 650 + Math.random() * 250, 1.4, 0.13);
        tone("sine", pitch, 55, t, 0.055, 0.10);
        break;
      }

      case "door":
        tone("sawtooth", 190, 125, t, 0.14, 0.08);
        tone("triangle", 320, 180, t + 0.10, 0.08, 0.14);
        noiseBurst(t, 0.12, "bandpass", 500, 2, 0.08);
        break;

      case "page":
        noiseBurst(t, 0.16, "bandpass", 1600, 0.9, 0.18);
        noiseBurst(t + 0.06, 0.12, "highpass", 2400, 0.7, 0.10);
        break;

      case "dice":
        for (let i = 0; i < 4; i++) {
          const dt = i * 0.055 + Math.random() * 0.015;
          tone("triangle", 700 + Math.random() * 450, 320, t + dt, 0.035, 0.12);
          noiseBurst(t + dt, 0.03, "bandpass", 1900, 2.5, 0.10);
        }
        break;

      case "sword":
        noiseBurst(t, 0.10, "bandpass", 2800, 1.5, 0.22);
        tone("sawtooth", 920, 220, t, 0.11, 0.16);
        tone("sine", 150, 45, t + 0.04, 0.12, 0.25);
        break;

      case "crit":
        noiseBurst(t, 0.14, "highpass", 2200, 1, 0.26);
        tone("sawtooth", 1200, 340, t, 0.14, 0.20);
        tone("triangle", 587.33, 587.33, t + 0.04, 0.28, 0.20);
        tone("triangle", 880, 880, t + 0.09, 0.34, 0.22);
        tone("sine", 130, 40, t + 0.03, 0.18, 0.28);
        break;

      case "miss":
        noiseBurst(t, 0.14, "bandpass", 950, 2.0, 0.16);
        tone("sine", 340, 150, t, 0.12, 0.08);
        break;

      case "enemyHit":
        tone("sawtooth", 140, 42, t, 0.18, 0.26);
        noiseBurst(t, 0.12, "lowpass", 650, 1, 0.24);
        break;

      case "shield":
        tone("triangle", 640, 820, t, 0.12, 0.18);
        tone("sine", 1280, 960, t + 0.02, 0.18, 0.14);
        break;

      case "spellFire":
        noiseBurst(t, 0.36, "lowpass", 900, 1.2, 0.28);
        tone("sawtooth", 240, 75, t, 0.30, 0.16);
        tone("triangle", 460, 190, t + 0.04, 0.22, 0.12);
        break;

      case "spellFrost":
        noiseBurst(t, 0.22, "highpass", 3200, 1.5, 0.20);
        [1318, 1568, 2093, 1760].forEach((f, i) => tone("sine", f, f * 1.04, t + i * 0.045, 0.24, 0.12));
        break;

      case "spellLightning":
        noiseBurst(t, 0.26, "bandpass", 1800, 0.8, 0.30);
        tone("sawtooth", 1400, 95, t, 0.18, 0.18);
        tone("sine", 95, 36, t + 0.08, 0.30, 0.26);
        break;

      case "spellRadiant":
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone("triangle", f, f, t + i * 0.045, 0.38, 0.15));
        break;

      case "spellShadow":
        tone("sawtooth", 310, 78, t, 0.36, 0.16);
        tone("sine", 220, 65, t + 0.05, 0.34, 0.16);
        noiseBurst(t, 0.28, "bandpass", 420, 2.5, 0.14);
        break;

      case "spellPoison":
        noiseBurst(t, 0.28, "bandpass", 1400, 3.0, 0.18);
        [320, 410, 290, 480].forEach((f, i) => tone("sine", f, f * 1.25, t + i * 0.05, 0.08, 0.12));
        break;

      case "spellArcane":
        [440, 554.37, 659.25, 880, 1108.73].forEach((f, i) => tone("triangle", f, f * 1.02, t + i * 0.04, 0.26, 0.13));
        break;

      case "heal":
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone("sine", f, f, t + i * 0.06, 0.35, 0.15));
        break;

      case "potion":
        tone("sine", 360, 720, t, 0.06, 0.16);
        tone("sine", 420, 620, t + 0.09, 0.07, 0.14);
        tone("sine", 520, 760, t + 0.17, 0.08, 0.14);
        break;

      case "bomb":
        noiseBurst(t, 0.10, "highpass", 3500, 1, 0.14);
        noiseBurst(t + 0.09, 0.45, "lowpass", 420, 0.8, 0.36);
        tone("sine", 130, 28, t + 0.09, 0.42, 0.34);
        break;

      case "coin":
        tone("sine", 2093, 2093, t, 0.16, 0.14);
        tone("sine", 2637, 2637, t + 0.065, 0.22, 0.16);
        break;

      case "equip":
        tone("triangle", 340, 520, t, 0.07, 0.16);
        tone("sine", 880, 660, t + 0.04, 0.09, 0.12);
        noiseBurst(t, 0.05, "bandpass", 1200, 2, 0.10);
        break;

      case "forge":
        tone("square", 1180, 980, t, 0.26, 0.14);
        tone("sine", 2360, 2100, t, 0.32, 0.14);
        noiseBurst(t, 0.08, "highpass", 2400, 1, 0.20);
        break;

      case "scroll":
        noiseBurst(t, 0.15, "bandpass", 1700, 1.2, 0.14);
        [587.33, 739.99, 880, 1174.66].forEach((f, i) => tone("triangle", f, f, t + 0.06 + i * 0.055, 0.34, 0.15));
        break;

      case "summon":
        tone("sine", 220, 660, t, 0.30, 0.16);
        tone("triangle", 440, 880, t + 0.08, 0.30, 0.14);
        break;

      case "stun":
        tone("sawtooth", 260, 85, t, 0.25, 0.20);
        tone("sine", 620, 220, t, 0.22, 0.16);
        break;

      case "levelUp":
        [440, 554.37, 659.25, 880, 1108.73].forEach((f, i) => {
          tone("triangle", f, f, t + i * 0.085, 0.42, 0.20);
          tone("sawtooth", f * 0.5, f * 0.5, t + i * 0.085, 0.36, 0.08);
        });
        break;

      case "victory":
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
          tone("triangle", f, f, t + i * 0.10, i === 3 ? 0.65 : 0.25, 0.20);
        });
        break;

      case "death":
        tone("sine", 196, 185, t, 1.1, 0.24);
        tone("triangle", 146.83, 138, t + 0.15, 1.0, 0.18);
        tone("sine", 98, 92, t + 0.3, 1.2, 0.22);
        break;

      case "quest":
        noiseBurst(t, 0.14, "bandpass", 1500, 1, 0.14);
        [293.66, 440, 587.33].forEach((f, i) => tone("triangle", f, f, t + 0.06 + i * 0.09, 0.38, 0.16));
        break;

      case "error":
        tone("sawtooth", 180, 120, t, 0.09, 0.14);
        tone("sawtooth", 140, 95, t + 0.09, 0.12, 0.14);
        break;

      default:
        tone("triangle", 520, 320, t, 0.05, 0.12);
    }
  }

  function playSpellByType(dmgType, isHeal, isShield) {
    const dt = (dmgType || "").toLowerCase();
    if (dt === "fire") return playSfx("spellFire");
    if (dt === "frost" || dt === "cold") return playSfx("spellFrost");
    if (dt === "lightning" || dt === "thunder") return playSfx("spellLightning");
    if (dt === "radiant") return playSfx("spellRadiant");
    if (dt === "necrotic" || dt === "shadow") return playSfx("spellShadow");
    if (dt === "poison" || dt === "acid") return playSfx("spellPoison");
    if (isHeal) return playSfx("heal");
    if (isShield) return playSfx("shield");
    return playSfx("spellArcane");
  }

  /* ------------------------------------------------------------
     AMBIENT SOUNDSCAPES & BIOME SFX PACKAGES (Under Music)
     ------------------------------------------------------------ */
  let currentAmbienceId = null;
  let activeAmbienceCtrl = null;
  let ambienceEventTimer = null;

  const liveAmbienceCtrls = new Set();

  function safeDisconnect(n) {
    try { if (n && typeof n.disconnect === "function") n.disconnect(); } catch (_) {}
  }

  function createPanner(pan = 0) {
    if (!ctx) return null;
    if (typeof ctx.createStereoPanner === "function") {
      const p = ctx.createStereoPanner();
      p.pan.value = Math.max(-0.85, Math.min(0.85, pan));
      return p;
    }
    const g = ctx.createGain();
    g.gain.value = 1;
    return g;
  }

  function ambTone(type, freq1, freq2, startTime, dur, vol = 0.08, pan = 0, bus = null) {
    const dest = bus || ambienceGain;
    if (!ctx || !dest || !freq1 || freq1 <= 0) return;
    const safeDur = Math.max(0.03, dur);
    const t0 = Math.max(ctx.currentTime, startTime);
    const safeVol = Math.max(0.001, vol);
    const atkEnd = t0 + Math.min(0.03, safeDur * 0.25);
    const endT = Math.max(atkEnd + 0.01, t0 + safeDur);
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    const panner = createPanner(pan);
    osc.type = type;
    osc.frequency.setValueAtTime(freq1, t0);
    if (freq2 && freq2 !== freq1) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(25, freq2), endT);
    }
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(safeVol, atkEnd);
    g.gain.exponentialRampToValueAtTime(0.0008, endT);
    osc.connect(g);
    g.connect(panner);
    panner.connect(dest);
    const done = trackVoice([osc], [osc, g, panner]);
    osc.onended = done;
    osc.start(t0);
    osc.stop(endT + 0.04);
  }

  function ambNoiseBurst(startTime, dur, filterType, freq, q = 1.5, vol = 0.08, pan = 0, usePink = true) {
    if (!ctx || !ambienceGain) return;
    const buf = (usePink && pinkNoiseBuffer) ? pinkNoiseBuffer : noiseBuffer;
    if (!buf) return;
    const safeDur = Math.max(0.025, dur);
    const t0 = Math.max(ctx.currentTime, startTime);
    const safeVol = Math.max(0.001, vol);
    const atkEnd = t0 + Math.min(0.03, safeDur * 0.30);
    const endT = Math.max(atkEnd + 0.01, t0 + safeDur);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const f = ctx.createBiquadFilter();
    f.type = filterType;
    f.frequency.setValueAtTime(Math.max(40, freq), t0);
    // Cap Q below self-resonance so bandpass noise bursts never turn into a steady whistle hum
    f.Q.value = Math.min(3.5, Math.max(0.3, q));
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(safeVol, atkEnd);
    g.gain.exponentialRampToValueAtTime(0.0008, endT);
    const panner = createPanner(pan);
    src.connect(f);
    f.connect(g);
    g.connect(panner);
    panner.connect(ambienceGain);
    const done = trackVoice([src], [src, f, g, panner]);
    src.onended = done;
    const maxOffset = Math.max(0.05, buf.duration - safeDur - 0.1);
    src.start(t0, Math.random() * maxOffset, safeDur + 0.04);
  }

  function addLoopBand(bus, cleanup, opts) {
    if (!ctx) return;
    const buf = opts.brown ? brownNoiseBuffer : (pinkNoiseBuffer || noiseBuffer);
    if (!buf) return;
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = opts.filterType || "bandpass";
    const baseFreq = Math.max(60, opts.freq || 400);
    filter.frequency.value = baseFreq;
    filter.Q.value = Math.min(2.6, Math.max(0.3, opts.q != null ? opts.q : 1.0));
    const g = ctx.createGain();
    const baseVol = Math.max(0.002, opts.vol != null ? opts.vol : 0.08);
    g.gain.value = baseVol;
    const panner = createPanner(opts.pan || 0);

    src.connect(filter);
    filter.connect(g);
    g.connect(panner);
    panner.connect(bus);

    const nodes = [src, filter, g, panner];
    if (opts.lfoRate && opts.lfoDepth) {
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.type = "sine";
      lfo.frequency.value = opts.lfoRate;
      const safeDepth = opts.lfoTarget === "gain"
        ? Math.min(Math.abs(opts.lfoDepth), baseVol * 0.60)
        : Math.min(Math.abs(opts.lfoDepth), baseFreq * 0.45);
      lfoGain.gain.value = safeDepth;
      lfo.connect(lfoGain);
      lfoGain.connect(opts.lfoTarget === "gain" ? g.gain : filter.frequency);
      lfo.start(ctx.currentTime);
      nodes.push(lfo, lfoGain);
      cleanup.sources.push(lfo);
    }

    src.start(ctx.currentTime, Math.random() * Math.max(0.2, buf.duration - 0.3));
    cleanup.sources.push(src);
    cleanup.nodes.push(...nodes);
  }

  function addBedWind(bus, cleanup, cfg = {}) {
    addLoopBand(bus, cleanup, {
      brown: !!cfg.brown,
      filterType: "bandpass",
      freq: cfg.freq || 320,
      q: Math.min(2.4, cfg.q || 1.6),
      vol: cfg.vol || 0.085,
      lfoRate: cfg.lfoRate || 0.14,
      lfoDepth: cfg.lfoDepth || 110,
      pan: cfg.pan || 0
    });
    if (cfg.whistle) {
      addLoopBand(bus, cleanup, {
        brown: false,
        filterType: "bandpass",
        freq: (cfg.freq || 320) * 1.7,
        q: Math.min(2.6, cfg.whistleQ || 2.4),
        vol: (cfg.vol || 0.075) * 0.40,
        lfoRate: 0.21,
        lfoDepth: 120,
        pan: -0.22
      });
    }
  }

  function addBedWater(bus, cleanup, cfg = {}) {
    if (cfg.surf) {
      // Rolling coastal surf wash
      addLoopBand(bus, cleanup, {
        brown: true,
        filterType: "lowpass",
        freq: 380,
        q: 0.7,
        vol: cfg.vol || 0.14,
        lfoRate: 0.11,
        lfoDepth: 0.09,
        lfoTarget: "gain",
        pan: -0.15
      });
      addLoopBand(bus, cleanup, {
        brown: false,
        filterType: "bandpass",
        freq: 820,
        q: 0.85,
        vol: (cfg.vol || 0.14) * 0.45,
        lfoRate: 0.11,
        lfoDepth: 320,
        pan: 0.18
      });
    } else {
      // Babbling brook / river current
      addLoopBand(bus, cleanup, {
        brown: false,
        filterType: "bandpass",
        freq: cfg.freq || 860,
        q: 1.1,
        vol: cfg.vol || 0.08,
        lfoRate: 0.31,
        lfoDepth: 220,
        pan: cfg.pan ?? 0.25
      });
      addLoopBand(bus, cleanup, {
        brown: true,
        filterType: "lowpass",
        freq: 290,
        q: 0.7,
        vol: (cfg.vol || 0.08) * 0.75,
        pan: cfg.pan ?? 0.25
      });
    }
  }

  function addBedChatter(bus, cleanup, cfg = {}) {
    const vol = cfg.vol || 0.065;
    const formants = cfg.indoor
      ? [
          { freq: 310, q: 3.2, lfo: 0.37, depth: vol * 0.35, pan: -0.35 },
          { freq: 720, q: 3.6, lfo: 0.53, depth: vol * 0.32, pan: 0.32 },
          { freq: 1420, q: 4.0, lfo: 0.77, depth: vol * 0.24, pan: -0.12 }
        ]
      : [
          { freq: 360, q: 3.0, lfo: 0.41, depth: vol * 0.38, pan: -0.45 },
          { freq: 860, q: 3.4, lfo: 0.61, depth: vol * 0.35, pan: 0.42 },
          { freq: 1620, q: 4.2, lfo: 0.89, depth: vol * 0.25, pan: 0.08 }
        ];
    formants.forEach(fm => {
      addLoopBand(bus, cleanup, {
        brown: false,
        filterType: "bandpass",
        freq: fm.freq,
        q: fm.q,
        vol: vol * 0.75,
        lfoRate: fm.lfo,
        lfoDepth: fm.depth,
        lfoTarget: "gain",
        pan: fm.pan
      });
    });
  }

  function addBedFire(bus, cleanup, cfg = {}) {
    addLoopBand(bus, cleanup, {
      brown: true,
      filterType: "lowpass",
      freq: cfg.freq || 210,
      q: 0.8,
      vol: cfg.vol || 0.12,
      lfoRate: cfg.lfoRate || 0.45,
      lfoDepth: 0.035,
      lfoTarget: "gain",
      pan: cfg.pan || -0.18
    });
    addLoopBand(bus, cleanup, {
      brown: false,
      filterType: "bandpass",
      freq: 2200,
      q: 1.8,
      vol: (cfg.vol || 0.12) * 0.24,
      lfoRate: 1.4,
      lfoDepth: 0.015,
      lfoTarget: "gain",
      pan: cfg.pan || -0.18
    });
  }

  /* --- Organic Ambient One-Shot Events --- */
  function evtBirdChirp(variant = "songbird") {
    if (!ctx || !ambienceGain) return;
    const t = ctx.currentTime + 0.02;
    const pan = (Math.random() - 0.5) * 1.4;
    if (variant === "songbird") {
      const base = 1950 + Math.random() * 850;
      const count = 2 + Math.floor(Math.random() * 2);
      for (let i = 0; i < count; i++) {
        const dt = i * (0.095 + Math.random() * 0.03);
        const f1 = base * (1 + (i % 2) * 0.18);
        const f2 = f1 * (Math.random() < 0.6 ? 1.24 : 0.84);
        ambTone("sine", f1, f2, t + dt, 0.085, 0.055, pan);
      }
    } else if (variant === "finch") {
      const base = 2850 + Math.random() * 750;
      for (let i = 0; i < 4; i++) {
        ambTone("triangle", base + i * 110, base - 160, t + i * 0.06, 0.055, 0.04, pan);
      }
    } else if (variant === "woodpecker") {
      for (let i = 0; i < 5; i++) {
        ambNoiseBurst(t + i * 0.055, 0.028, "bandpass", 1180 + Math.random() * 180, 4.5, 0.075, pan, false);
      }
    } else if (variant === "owl") {
      const f = 370 + Math.random() * 55;
      ambTone("sine", f, f * 0.94, t, 0.24, 0.065, pan);
      ambTone("sine", f * 0.96, f * 0.85, t + 0.36, 0.48, 0.07, pan);
    } else if (variant === "crow") {
      const f = 680 + Math.random() * 140;
      for (let i = 0; i < 2; i++) {
        const dt = i * 0.24;
        ambTone("sawtooth", f, f * 0.72, t + dt, 0.16, 0.032, pan);
        ambNoiseBurst(t + dt, 0.15, "bandpass", f * 1.4, 3.8, 0.045, pan, true);
      }
    } else if (variant === "gull") {
      const f = 1280 + Math.random() * 240;
      ambTone("triangle", f, f * 1.28, t, 0.18, 0.055, pan);
      ambTone("sine", f * 1.26, f * 0.78, t + 0.16, 0.32, 0.05, pan);
    }
  }

  function evtVoiceMurmur(indoor = false) {
    if (!ctx || !ambienceGain) return;
    const t = ctx.currentTime + 0.02;
    const pan = (Math.random() - 0.5) * 1.3;
    const reg = Math.random();
    const formA = reg < 0.35 ? 290 : (reg < 0.7 ? 410 : 540);
    const formB = reg < 0.35 ? 740 : (reg < 0.7 ? 1050 : 1380);
    const syllables = 2 + Math.floor(Math.random() * 3);
    for (let i = 0; i < syllables; i++) {
      const dt = i * (0.11 + Math.random() * 0.07);
      const dur = 0.08 + Math.random() * 0.08;
      const pitchShift = 0.9 + Math.random() * 0.24;
      ambNoiseBurst(t + dt, dur, "bandpass", formA * pitchShift, 4.2, indoor ? 0.058 : 0.052, pan, true);
      ambNoiseBurst(t + dt, dur, "bandpass", formB * pitchShift, 5.0, indoor ? 0.036 : 0.032, pan, true);
    }
  }

  function evtWater(style = "brook") {
    if (!ctx || !ambienceGain) return;
    const t = ctx.currentTime + 0.02;
    const pan = (Math.random() - 0.5) * 1.1;
    if (style === "drip") {
      const f = 720 + Math.random() * 680;
      ambTone("sine", f, f * 2.1, t, 0.075, 0.055, pan);
    } else if (style === "quench") {
      ambNoiseBurst(t, 0.95, "highpass", 2600, 1.1, 0.075, pan, true);
      ambNoiseBurst(t + 0.05, 0.6, "bandpass", 1400, 2.5, 0.05, pan, false);
    } else if (style === "bubble") {
      const f = 170 + Math.random() * 140;
      ambTone("sine", f, f * 2.3, t, 0.09, 0.055, pan);
      ambTone("sine", f * 1.25, f * 2.7, t + 0.09, 0.07, 0.04, pan);
    } else if (style === "wave") {
      ambNoiseBurst(t, 1.9, "lowpass", 620, 0.8, 0.09, pan, true);
    } else {
      for (let i = 0; i < 3; i++) {
        const f = 460 + Math.random() * 440;
        ambTone("sine", f, f * 1.45, t + i * 0.08, 0.055, 0.03, pan);
      }
    }
  }

  function evtMetal(style = "anvil") {
    if (!ctx || !ambienceGain) return;
    const t = ctx.currentTime + 0.02;
    const pan = (Math.random() - 0.5) * 1.0;
    if (style === "anvil") {
      const base = 1040 + Math.random() * 240;
      ambTone("triangle", base, base * 0.985, t, 0.42, 0.055, pan);
      ambTone("sine", base * 1.68, base * 1.66, t, 0.34, 0.04, pan);
      ambNoiseBurst(t, 0.045, "highpass", 2400, 1.2, 0.055, pan, false);
    } else if (style === "coin") {
      ambTone("sine", 2150, 2150, t, 0.11, 0.035, pan);
      ambTone("sine", 2790, 2790, t + 0.055, 0.13, 0.035, pan);
    } else if (style === "spar") {
      ambTone("triangle", 820, 560, t, 0.09, 0.045, pan);
      ambNoiseBurst(t, 0.055, "bandpass", 2200, 2.5, 0.05, pan, false);
      ambTone("sine", 140, 75, t + 0.14, 0.08, 0.05, pan);
    } else if (style === "bow") {
      ambTone("triangle", 210, 130, t, 0.12, 0.045, pan);
      ambNoiseBurst(t + 0.18, 0.045, "lowpass", 480, 1.2, 0.06, pan, true);
    } else if (style === "chains") {
      for (let i = 0; i < 3; i++) {
        ambNoiseBurst(t + i * 0.08, 0.065, "highpass", 3100, 2.2, 0.035, pan, false);
        ambTone("sine", 2400 + i * 320, 2100, t + i * 0.08, 0.07, 0.02, pan);
      }
    } else if (style === "lock") {
      ambTone("square", 420, 260, t, 0.04, 0.035, pan);
      ambNoiseBurst(t + 0.05, 0.04, "bandpass", 1100, 3.0, 0.045, pan, false);
    }
  }

  function evtSpookyOrMisc(style = "moan") {
    if (!ctx || !ambienceGain) return;
    const t = ctx.currentTime + 0.02;
    const pan = (Math.random() - 0.5) * 1.2;
    if (style === "moan") {
      // Haunting ghostly moan in ruins
      const f = 138 + Math.random() * 34;
      const fEnd = f * (0.74 + Math.random() * 0.1);
      ambTone("sawtooth", f, fEnd, t, 1.9, 0.026, pan);
      ambTone("sine", f * 1.51, fEnd * 1.48, t + 0.08, 1.8, 0.035, pan);
      ambNoiseBurst(t, 1.85, "bandpass", 340, 6.5, 0.055, pan, true);
    } else if (style === "weird_wind") {
      // Strange whistling ruin gust sweeping weirdly down
      const f = 560 + Math.random() * 240;
      ambTone("sine", f, f * 0.72, t, 1.5, 0.032, pan);
      ambNoiseBurst(t, 1.4, "bandpass", f, 8.5, 0.045, pan, true);
    } else if (style === "stone_creak") {
      ambTone("triangle", 98, 64, t, 1.1, 0.045, pan);
      ambNoiseBurst(t, 0.9, "lowpass", 280, 2.2, 0.055, pan, true);
    } else if (style === "wolf") {
      const f = 290 + Math.random() * 60;
      ambTone("triangle", f, f * 1.45, t, 0.55, 0.045, pan);
      ambTone("sine", f * 1.45, f * 0.92, t + 0.52, 1.25, 0.045, pan);
    } else if (style === "rustle") {
      ambNoiseBurst(t, 0.24, "bandpass", 2100, 1.6, 0.055, pan, true);
      ambNoiseBurst(t + 0.14, 0.04, "bandpass", 1500, 3.0, 0.06, pan, false);
    } else if (style === "frog") {
      for (let i = 0; i < 2; i++) {
        ambTone("sawtooth", 125 + i * 8, 88, t + i * 0.24, 0.14, 0.038, pan);
      }
    } else if (style === "bat") {
      for (let i = 0; i < 4; i++) {
        ambNoiseBurst(t + i * 0.075, 0.05, "bandpass", 720, 1.8, 0.05, pan, true);
      }
      ambTone("sine", 3400, 2300, t + 0.12, 0.06, 0.025, pan);
    } else if (style === "chime") {
      const f = 659.25 * (Math.random() < 0.5 ? 1 : 1.122);
      ambTone("sine", f, f, t, 1.4, 0.045, pan);
      ambTone("triangle", f * 2, f * 2, t, 0.9, 0.022, pan);
    } else if (style === "arcane_spark") {
      const notes = [880, 1174.66, 1318.5, 1760];
      const f = notes[Math.floor(Math.random() * notes.length)];
      ambTone("sine", f, f * 1.03, t, 0.65, 0.032, pan);
      ambNoiseBurst(t, 0.09, "highpass", 4200, 2.0, 0.028, pan, false);
    } else if (style === "tavern_clink") {
      ambTone("sine", 1480, 1470, t, 0.18, 0.038, pan);
      ambTone("sine", 2190, 2170, t + 0.04, 0.16, 0.032, pan);
    } else if (style === "fire_pop") {
      ambNoiseBurst(t, 0.035, "highpass", 2800, 1.8, 0.06, pan, false);
    } else if (style === "page_quill") {
      ambNoiseBurst(t, 0.18, "bandpass", 1750, 1.2, 0.045, pan, true);
    }
  }

  /* --- 13 Soundscape Profiles (Town Buildings + Outskirts/Adventure Biome Packages) --- */
  const AMBIENCE_PROFILES = {
    village: {
      label: "Oakhaven Village",
      setup(bus, c) {
        addBedWind(bus, c, { freq: 310, q: 1.5, vol: 0.085, lfoRate: 0.14, lfoDepth: 110, pan: -0.25 });
        addBedWater(bus, c, { freq: 880, vol: 0.075, pan: 0.35 });
      },
      minGapMs: 2000,
      maxGapMs: 4200,
      events: [
        () => evtBirdChirp("songbird"),
        () => evtBirdChirp("finch"),
        () => evtWater("brook"),
        () => evtBirdChirp("crow"),
        () => evtSpookyOrMisc("rustle")
      ]
    },
    market: {
      label: "Market Courtyard",
      setup(bus, c) {
        addBedChatter(bus, c, { vol: 0.075, indoor: false });
        addBedWind(bus, c, { freq: 360, q: 1.4, vol: 0.055, lfoRate: 0.12, lfoDepth: 90 });
      },
      minGapMs: 1300,
      maxGapMs: 2900,
      events: [
        () => evtVoiceMurmur(false),
        () => evtVoiceMurmur(false),
        () => evtMetal("coin"),
        () => evtBirdChirp("songbird")
      ]
    },
    tavern: {
      label: "Rusty Flagon Inn",
      setup(bus, c) {
        addBedFire(bus, c, { vol: 0.11, pan: -0.35 });
        addBedChatter(bus, c, { vol: 0.07, indoor: true });
      },
      minGapMs: 1500,
      maxGapMs: 3200,
      events: [
        () => evtVoiceMurmur(true),
        () => evtSpookyOrMisc("tavern_clink"),
        () => evtSpookyOrMisc("fire_pop"),
        () => evtVoiceMurmur(true)
      ]
    },
    forge: {
      label: "Forge & Workbench",
      setup(bus, c) {
        addBedFire(bus, c, { freq: 185, vol: 0.14, lfoRate: 0.38, pan: -0.2 });
        addBedWind(bus, c, { brown: true, freq: 150, q: 1.1, vol: 0.04, lfoRate: 0.12, lfoDepth: 35, pan: 0.2 });
      },
      minGapMs: 1800,
      maxGapMs: 3900,
      events: [
        () => evtMetal("anvil"),
        () => evtMetal("anvil"),
        () => evtWater("quench"),
        () => evtSpookyOrMisc("fire_pop"),
        () => evtSpookyOrMisc("arcane_spark")
      ]
    },
    guild: {
      label: "Adventurer's Guildhall",
      setup(bus, c) {
        addBedWind(bus, c, { brown: true, freq: 210, q: 1.1, vol: 0.055, lfoRate: 0.09, lfoDepth: 50 });
        addBedChatter(bus, c, { vol: 0.035, indoor: true });
      },
      minGapMs: 2100,
      maxGapMs: 4400,
      events: [
        () => evtMetal("spar"),
        () => evtMetal("bow"),
        () => evtSpookyOrMisc("page_quill"),
        () => evtVoiceMurmur(true)
      ]
    },
    temple: {
      label: "Temple of the Dawn",
      setup(bus, c) {
        addBedWind(bus, c, { freq: 260, q: 1.5, vol: 0.04, lfoRate: 0.08, lfoDepth: 55 });
        addBedFire(bus, c, { freq: 190, vol: 0.05, lfoRate: 0.25, pan: 0.15 });
      },
      minGapMs: 3200,
      maxGapMs: 6200,
      events: [
        () => evtSpookyOrMisc("chime"),
        () => evtSpookyOrMisc("fire_pop")
      ]
    },
    stash: {
      label: "Oakhaven Vault",
      setup(bus, c) {
        addBedWind(bus, c, { brown: true, freq: 165, q: 1.8, vol: 0.055, lfoRate: 0.08, lfoDepth: 35 });
      },
      minGapMs: 2400,
      maxGapMs: 5200,
      events: [
        () => evtWater("drip"),
        () => evtMetal("coin"),
        () => evtMetal("lock"),
        () => evtSpookyOrMisc("page_quill")
      ]
    },

    /* --- Reusable Wilderness & Dungeon Biome Soundscape Packages --- */
    pack_forest: {
      label: "Woodland Wilds",
      setup(bus, c) {
        addBedWind(bus, c, { freq: 420, q: 1.7, vol: 0.09, lfoRate: 0.16, lfoDepth: 150 });
        addBedWater(bus, c, { freq: 920, vol: 0.06, pan: 0.35 });
      },
      minGapMs: 1800,
      maxGapMs: 4000,
      events: [
        () => evtBirdChirp("songbird"),
        () => evtBirdChirp("finch"),
        () => evtBirdChirp("woodpecker"),
        () => evtSpookyOrMisc("rustle"),
        () => evtBirdChirp("owl"),
        () => evtSpookyOrMisc("wolf")
      ]
    },
    pack_ruins: {
      label: "Haunted Ruins & Crypts",
      setup(bus, c) {
        addBedWind(bus, c, { freq: 290, q: 2.0, vol: 0.095, lfoRate: 0.18, lfoDepth: 120, whistle: true, whistleQ: 2.4 });
      },
      minGapMs: 2200,
      maxGapMs: 4800,
      events: [
        () => evtSpookyOrMisc("moan"),
        () => evtSpookyOrMisc("weird_wind"),
        () => evtSpookyOrMisc("stone_creak"),
        () => evtMetal("chains"),
        () => evtBirdChirp("crow")
      ]
    },
    pack_coast: {
      label: "Saltfang Coast & Cliffs",
      setup(bus, c) {
        addBedWater(bus, c, { surf: true, vol: 0.145 });
        addBedWind(bus, c, { freq: 490, q: 1.3, vol: 0.09, lfoRate: 0.17, lfoDepth: 170 });
      },
      minGapMs: 2200,
      maxGapMs: 4600,
      events: [
        () => evtBirdChirp("gull"),
        () => evtWater("wave"),
        () => evtBirdChirp("gull"),
        () => evtSpookyOrMisc("weird_wind")
      ]
    },
    pack_cavern: {
      label: "Deep Caverns & Mines",
      setup(bus, c) {
        addBedWind(bus, c, { brown: true, freq: 145, q: 2.0, vol: 0.08, lfoRate: 0.09, lfoDepth: 45 });
      },
      minGapMs: 1900,
      maxGapMs: 4400,
      events: [
        () => evtWater("drip"),
        () => evtWater("drip"),
        () => evtSpookyOrMisc("bat"),
        () => evtSpookyOrMisc("stone_creak"),
        () => evtMetal("chains")
      ]
    },
    pack_arcane: {
      label: "Arcane Towers & Leylines",
      setup(bus, c) {
        addBedWind(bus, c, { freq: 440, q: 2.2, vol: 0.065, lfoRate: 0.23, lfoDepth: 160, whistle: true, whistleQ: 2.4 });
      },
      minGapMs: 2100,
      maxGapMs: 4500,
      events: [
        () => evtSpookyOrMisc("arcane_spark"),
        () => evtSpookyOrMisc("chime"),
        () => evtSpookyOrMisc("weird_wind")
      ]
    },
    pack_swamp: {
      label: "Mire & Marshlands",
      setup(bus, c) {
        addBedWind(bus, c, { brown: true, freq: 240, q: 1.8, vol: 0.08, lfoRate: 0.13, lfoDepth: 70 });
        addBedWater(bus, c, { freq: 480, vol: 0.05, pan: -0.25 });
      },
      minGapMs: 2000,
      maxGapMs: 4500,
      events: [
        () => evtSpookyOrMisc("frog"),
        () => evtWater("bubble"),
        () => evtBirdChirp("owl"),
        () => evtSpookyOrMisc("rustle")
      ]
    }
  };

  const MAP_TO_AMBIENCE = {
    square: "village",
    village: "village",
    market: "market",
    tavern: "tavern",
    forge: "forge",
    guild: "guild",
    temple: "temple",
    stash: "stash",
    outskirts: "pack_forest"
  };

  function resolveAmbienceForContext(locationId, zoneId, textHint) {
    if (locationId && MAP_TO_AMBIENCE[locationId]) {
      return MAP_TO_AMBIENCE[locationId];
    }
    const z = String(zoneId || "").toLowerCase();
    if (z === "emerald_heartland" || z === "sylvan_canopy" || z === "thornwood" || z === "forest") return "pack_forest";
    if (z === "highland_moors" || z === "ruins" || z === "crypt") return "pack_ruins";
    if (z === "mystic_reach" || z === "frostbound_marches" || z === "cliffs" || z === "coast") return "pack_coast";
    if (z === "ironreach" || z === "ashlands" || z === "cavern" || z === "caves") return "pack_cavern";
    if (z === "arcane" || z === "tower") return "pack_arcane";
    if (z === "shadowfen" || z === "swamp" || z === "mire") return "pack_swamp";

    const txt = String(textHint || "").toLowerCase();
    if (/(cavern|mine|quarry|karak|deep|underground|tunnel|catacomb|barrow|gorge)/.test(txt)) return "pack_cavern";
    if (/(spire|wizard|arcane|ley|mage|sanctum|astral|crystal|alchemy)/.test(txt)) return "pack_arcane";
    if (/(swamp|mire|bog|fen|marsh|sludge)/.test(txt)) return "pack_swamp";
    if (/(abbey|ruin|crypt|tomb|undead|grave|ghost|haunt|cult|shadow|ossuary|bone)/.test(txt)) return "pack_ruins";
    if (/(coast|sea|cliff|cove|harbor|ship|pirate|saltfang|tide|island|dock)/.test(txt)) return "pack_coast";
    return "pack_forest";
  }

  function teardownCtrl(ctrl) {
    if (!ctrl) return;
    if (ctrl.fadeTimer) { clearTimeout(ctrl.fadeTimer); ctrl.fadeTimer = null; }
    liveAmbienceCtrls.delete(ctrl);
    ctrl.sources.forEach(s => { try { s.stop(); } catch (_) {} });
    ctrl.nodes.forEach(safeDisconnect);
    safeDisconnect(ctrl.bus);
  }

  function stopAmbience(immediate = false) {
    if (ambienceEventTimer) {
      clearTimeout(ambienceEventTimer);
      ambienceEventTimer = null;
    }
    const prev = activeAmbienceCtrl;
    activeAmbienceCtrl = null;
    if (immediate) {
      Array.from(liveAmbienceCtrls).forEach(teardownCtrl);
      return;
    }
    if (!prev) return;
    if (prev.bus && ctx) {
      const now = ctx.currentTime;
      try {
        prev.bus.gain.cancelScheduledValues(now);
        prev.bus.gain.setValueAtTime(prev.bus.gain.value, now);
        prev.bus.gain.linearRampToValueAtTime(0.0001, now + 0.35);
      } catch (_) {}
      prev.fadeTimer = setTimeout(() => teardownCtrl(prev), 400);
    } else {
      teardownCtrl(prev);
    }
  }

  function startAmbienceProfile(profileId) {
    const prof = AMBIENCE_PROFILES[profileId] || AMBIENCE_PROFILES.village;
    if (!ctx || !ambienceGain) return;
    stopAmbience(false);

    const bus = ctx.createGain();
    const t = ctx.currentTime;
    bus.gain.setValueAtTime(0.0001, t);
    bus.gain.linearRampToValueAtTime(1.0, t + 0.75);
    bus.connect(ambienceGain);

    const cleanup = { id: profileId, bus, sources: [], nodes: [], fadeTimer: null };
    liveAmbienceCtrls.add(cleanup);
    if (typeof prof.setup === "function") {
      prof.setup(bus, cleanup);
    }
    activeAmbienceCtrl = cleanup;

    const scheduleNextEvent = () => {
      if (!activeAmbienceCtrl || activeAmbienceCtrl !== cleanup) return;
      const minMs = prof.minGapMs || 1800;
      const maxMs = prof.maxGapMs || 4200;
      const waitMs = minMs + Math.random() * Math.max(200, maxMs - minMs);
      ambienceEventTimer = setTimeout(() => {
        if (!activeAmbienceCtrl || activeAmbienceCtrl !== cleanup) return;
        if (!document.hidden && ctx && ctx.state === "running" && !prefs.muted && prefs.ambienceEnabled && Array.isArray(prof.events) && prof.events.length) {
          const fn = prof.events[Math.floor(Math.random() * prof.events.length)];
          try { if (typeof fn === "function") fn(); } catch (_) {}
        }
        scheduleNextEvent();
      }, waitMs);
    };
    scheduleNextEvent();
  }

  function setAmbience(profileId) {
    const nextId = AMBIENCE_PROFILES[profileId] ? profileId : "village";
    if (currentAmbienceId === nextId && activeAmbienceCtrl) return;
    currentAmbienceId = nextId;
    if (!ctx) return; // Queued until first user gesture unlocks WebAudio
    startAmbienceProfile(nextId);
  }

  // Unlock AudioContext on first user interaction & begin queued music + ambience
  function unlockAudio() {
    ensureContext();
    if (currentTheme && !seqTimer && !activeHtmlAudio) {
      startProceduralTheme(currentTheme);
    }
    if (currentAmbienceId && !activeAmbienceCtrl) {
      startAmbienceProfile(currentAmbienceId);
    }
  }
  ["pointerdown", "keydown"].forEach(ev => {
    document.addEventListener(ev, unlockAudio, { once: false, passive: true });
  });

  // Suspend WebAudio when the browser tab is hidden to prevent background node/CPU buildup
  document.addEventListener("visibilitychange", () => {
    if (!ctx) return;
    if (document.hidden) {
      if (ctx.state === "running") ctx.suspend().catch(() => {});
    } else {
      if (ctx.state === "suspended" && !prefs.muted) ctx.resume().catch(() => {});
    }
  });

  // Global tactile UI click sound on all buttons (respecting disabled state)
  document.addEventListener("click", (e) => {
    const btn = e.target && e.target.closest ? e.target.closest("button, label[for='town-map-upload']") : null;
    if (!btn) return;
    if (btn.disabled) return;
    // Skip duplicate click sound on buttons that trigger their own bespoke SFX
    if (btn.id && ["btn-c-strike", "btn-c-luck", "btn-c-potion", "btn-c-bomb", "btn-c-flee", "dpad-up", "dpad-down", "dpad-left", "dpad-right"].includes(btn.id)) {
      return;
    }
    playSfx("click");
  }, true);

  // Wire up Header Audio Controls UI
  function bindControls() {
    const btnMute = document.getElementById("btn-audio-mute");
    const btnMusic = document.getElementById("btn-audio-music");
    const btnAmb = document.getElementById("btn-audio-ambience");
    const volSlider = document.getElementById("audio-vol-slider");

    function syncUi() {
      if (btnMute) {
        btnMute.textContent = prefs.muted ? "🔇" : "🔊";
        btnMute.title = prefs.muted ? "Unmute Audio" : "Mute All Audio";
      }
      if (btnMusic) {
        btnMusic.textContent = prefs.musicEnabled && !prefs.muted ? "🎵 On" : "🎵 Off";
        btnMusic.classList.toggle("text-amber-300", prefs.musicEnabled && !prefs.muted);
        btnMusic.classList.toggle("text-stone-500", !prefs.musicEnabled || prefs.muted);
      }
      if (btnAmb) {
        btnAmb.textContent = prefs.ambienceEnabled && !prefs.muted ? "🌿 On" : "🌿 Off";
        btnAmb.classList.toggle("text-emerald-300", prefs.ambienceEnabled && !prefs.muted);
        btnAmb.classList.toggle("text-stone-500", !prefs.ambienceEnabled || prefs.muted);
      }
      if (volSlider) volSlider.value = Math.round(prefs.musicVol * 100);
    }

    if (btnMute) {
      btnMute.addEventListener("click", () => {
        ensureContext();
        prefs.muted = !prefs.muted;
        if (prefs.muted) {
          stopAllTrackedVoices();
          stopAmbience(true);
        } else if (currentAmbienceId && prefs.ambienceEnabled && !activeAmbienceCtrl) {
          startAmbienceProfile(currentAmbienceId);
        }
        savePrefs();
        applyVolumes();
        syncUi();
      });
    }
    if (btnMusic) {
      btnMusic.addEventListener("click", () => {
        ensureContext();
        prefs.musicEnabled = !prefs.musicEnabled;
        if (prefs.musicEnabled && prefs.muted) prefs.muted = false;
        savePrefs();
        applyVolumes();
        if (prefs.musicEnabled && currentTheme && !seqTimer) startProceduralTheme(currentTheme);
        syncUi();
      });
    }
    if (btnAmb) {
      btnAmb.addEventListener("click", () => {
        ensureContext();
        prefs.ambienceEnabled = !prefs.ambienceEnabled;
        if (prefs.ambienceEnabled && prefs.muted) prefs.muted = false;
        savePrefs();
        applyVolumes();
        if (prefs.ambienceEnabled && currentAmbienceId && !activeAmbienceCtrl) startAmbienceProfile(currentAmbienceId);
        syncUi();
      });
    }
    if (volSlider) {
      volSlider.addEventListener("input", () => {
        ensureContext();
        const v = Number(volSlider.value) / 100;
        prefs.musicVol = v;
        prefs.sfxVol = Math.min(1, v * 1.4 + 0.15);
        prefs.ambienceVol = Math.min(0.85, v * 0.84);
        if (v > 0 && prefs.muted) prefs.muted = false;
        savePrefs();
        applyVolumes();
        syncUi();
      });
    }
    syncUi();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindControls);
  } else {
    bindControls();
  }

  global.OAKHAVEN_AUDIO = {
    playSfx,
    playSpellByType,
    setMusic,
    setAmbience,
    stopAmbience,
    resolveAmbienceForContext,
    AMBIENCE_PROFILES,
    MAP_TO_AMBIENCE,
    unlockAudio,
    getPrefs: () => ({ ...prefs })
  };
})(window);
