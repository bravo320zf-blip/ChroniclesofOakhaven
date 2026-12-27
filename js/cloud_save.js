/* ============================================================
   CHRONICLES OF OAKHAVEN — FIREBASE GOOGLE SIGN-IN & CLOUD SAVE
   Syncs all 5 Hero Save Slots to Cloud Firestore (Free Spark Plan)
   under users/{uid}/saves/slots, with seamless offline localStorage.
   ============================================================ */
(function (global) {
  "use strict";

  const SAVE_SLOTS_KEY = "chronicles_of_oakhaven_slots_v1";
  const SHARED_VAULT_KEY = "chronicles_of_oakhaven_shared_vault_v1";
  const HC_LEGENDS_KEY = "oakhaven_hc_hall_of_legends_v2";
  const HC_LEGENDS_LEGACY_KEY = "oakhaven_hc_hall_of_legends_v1";
  const HC_HEROIC_SOULS_KEY = "oakhaven_hc_heroic_souls_v1";
  const MAX_SAVE_SLOTS = 5;

  let auth = null;
  let db = null;
  let currentUser = null;
  let isConfigured = false;
  let syncStatus = "offline"; // "offline" | "syncing" | "synced" | "error"
  let onSlotsUpdatedCb = null;

  // Slots and world history share one Firestore document. A slot write
  // between a transaction read and commit invalidates its updateTime.
  let session;
  function newSession() {
    let tail = Promise.resolve();
    const queue = {
      pending: null,
      latest: null,
      run(work) {
        const result = tail.then(() => session === queue ? work() : undefined);
        tail = result.catch(() => {}); // A rejected write must not stall later saves.
        return result;
      }
    };
    return queue;
  }

  function hasValidConfig() {
    const cfg = global.OAKHAVEN_FIREBASE_CONFIG;
    return !!(cfg && cfg.apiKey && cfg.projectId && cfg.authDomain);
  }

  function initFirebase() {
    if (!hasValidConfig() || typeof global.firebase === "undefined") {
      isConfigured = false;
      renderCloudUi();
      return;
    }
    try {
      if (!global.firebase.apps.length) {
        global.firebase.initializeApp(global.OAKHAVEN_FIREBASE_CONFIG);
      }
      auth = global.firebase.auth();
      db = global.firebase.firestore();
      isConfigured = true;

      auth.onAuthStateChanged(async (user) => {
        currentUser = user || null;
        session = newSession();
        global.OAKHAVEN?.WorldHistory?.connect(currentUser?.uid,db,session.run);
        global.OAKHAVEN?.WorldEconomy?.connect?.(currentUser?.uid);
        if(document.getElementById("nortaria-book")?.open)document.getElementById("nortaria-book").close();
        renderCloudUi();
        if (currentUser) {
          await syncSlotsFromCloud();
        }
      });
    } catch (err) {
      console.error("Firebase init error:", err);
      isConfigured = false;
      renderCloudUi();
    }
  }

  function readLocalSlots() {
    const slots = [null, null, null, null, null];
    try {
      const raw = localStorage.getItem(SAVE_SLOTS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          for (let i = 0; i < MAX_SAVE_SLOTS; i++) slots[i] = parsed[i] || null;
        }
      }
    } catch (_) {}
    return slots;
  }

  function readLocalSharedVault() {
    try {
      const raw = localStorage.getItem(SHARED_VAULT_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") return parsed;
      }
    } catch (_) {}
    return null;
  }

  function parseTime(s) {
    const t = s ? Date.parse(s) : 0;
    return isNaN(t) ? 0 : t;
  }

  function parseCloudSlots(data) {
    if (!data) return null;
    if (typeof data.slotsJson === "string") {
      try {
        const parsed = JSON.parse(data.slotsJson);
        if (Array.isArray(parsed)) return parsed;
      } catch (_) {}
    }
    if (Array.isArray(data.slots)) return data.slots;
    return null;
  }

  function parseCloudSharedVault(data) {
    if (!data) return null;
    if (typeof data.sharedVaultJson === "string") {
      try {
        const parsed = JSON.parse(data.sharedVaultJson);
        if (parsed && typeof parsed === "object") return parsed;
      } catch (_) {}
    }
    if (data.sharedVault && typeof data.sharedVault === "object") return data.sharedVault;
    return null;
  }

  function isValidHcLegend(entry) {
    return !!(
      entry &&
      typeof entry === "object" &&
      (entry.level || 0) >= 20 &&
      (entry.status === "fallen" || entry.status === "retired")
    );
  }

  function readLocalHcLegends() {
    try { localStorage.removeItem(HC_LEGENDS_LEGACY_KEY); } catch (_) {}
    try {
      const raw = localStorage.getItem(HC_LEGENDS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed.filter(isValidHcLegend).slice(0, 30);
      }
    } catch (_) {}
    return [];
  }

  function parseCloudHcLegends(data) {
    if (!data) return null;
    if (typeof data.hcLegendsJson === "string") {
      try {
        const parsed = JSON.parse(data.hcLegendsJson);
        if (Array.isArray(parsed)) return parsed.filter(isValidHcLegend).slice(0, 30);
      } catch (_) {}
    }
    if (Array.isArray(data.hcLegends)) return data.hcLegends.filter(isValidHcLegend).slice(0, 30);
    return null;
  }

  function sumLegendSouls(list) {
    return (list || []).reduce((sum, e) => sum + Math.max(1, Math.floor(Number(e?.soulsEarned) || 1)), 0);
  }

  function readLocalHcHeroicSouls() {
    const legendsFloor = sumLegendSouls(readLocalHcLegends());
    let stored = 0;
    try {
      const raw = localStorage.getItem(HC_HEROIC_SOULS_KEY);
      const num = Number(raw);
      if (Number.isFinite(num) && num > 0) stored = Math.floor(num);
    } catch (_) {}
    return Math.max(stored, legendsFloor);
  }

  function parseCloudHcHeroicSouls(data) {
    if (!data) return 0;
    const num = Number(data.hcHeroicSouls);
    return (Number.isFinite(num) && num > 0) ? Math.floor(num) : 0;
  }

  function serializeSlotsPayload(slots, sharedVault) {
    const normalized = [];
    for (let i = 0; i < MAX_SAVE_SLOTS; i++) normalized.push((slots && slots[i]) || null);
    const vault = sharedVault || readLocalSharedVault();
    return {
      slotsJson: JSON.stringify(normalized),
      sharedVaultJson: vault ? JSON.stringify(vault) : null,
      hcLegendsJson: JSON.stringify(readLocalHcLegends()),
      hcHeroicSouls: readLocalHcHeroicSouls(),
      updatedAt: new Date().toISOString()
    };
  }

  async function syncSlotsFromCloud() {
    if (!db || !currentUser) return;
    syncStatus = "syncing";
    renderCloudUi();
    const owner = session;
    try {
      const ref = db.collection("users").doc(currentUser.uid).collection("saves").doc("slots");
      const syncOwner=currentUser;
      const snap = await ref.get();
      if(owner!==session || syncOwner!==currentUser)return;
      const localSlots = readLocalSlots();
      const localVault = readLocalSharedVault();
      const snapData = snap.exists ? snap.data() : null;
      const cloudSlots = snapData ? parseCloudSlots(snapData) : null;
      const cloudVault = snapData ? parseCloudSharedVault(snapData) : null;
      const localLegends = readLocalHcLegends();
      const cloudLegends = snapData ? parseCloudHcLegends(snapData) : null;

      let mergedSlots = localSlots;
      let mergedVault = localVault;
      let localHadNewer = false;

      if (cloudSlots) {
        mergedSlots = [null, null, null, null, null];
        for (let i = 0; i < MAX_SAVE_SLOTS; i++) {
          const loc = localSlots[i] || null;
          const cld = cloudSlots[i] || null;
          if (loc && !cld) {
            mergedSlots[i] = loc;
            localHadNewer = true;
          } else if (cld && !loc) {
            mergedSlots[i] = cld;
          } else if (loc && cld) {
            if (parseTime(loc.savedAt) > parseTime(cld.savedAt)) {
              mergedSlots[i] = loc;
              localHadNewer = true;
            } else {
              mergedSlots[i] = cld;
            }
          }
        }
        localStorage.setItem(SAVE_SLOTS_KEY, JSON.stringify(mergedSlots));
      } else if (localSlots.some(Boolean)) {
        localHadNewer = true;
      }

      const collectAllSlotRecipes = (slotsArr) => {
        const set = new Set();
        (slotsArr || []).forEach(s => {
          if (s && !s.hardcore && Array.isArray(s.unlockedRecipes)) {
            s.unlockedRecipes.forEach(r => { if (typeof r === "string" && r.length > 0) set.add(r); });
          }
        });
        return [...set];
      };
      const allSlotRecipes = collectAllSlotRecipes(mergedSlots);

      if (cloudVault && !localVault) {
        const unionRecipes = Array.from(new Set([
          ...(Array.isArray(cloudVault.unlockedRecipes) ? cloudVault.unlockedRecipes : []),
          ...allSlotRecipes
        ]));
        mergedVault = { ...cloudVault, unlockedRecipes: unionRecipes };
        if (unionRecipes.length > (Array.isArray(cloudVault.unlockedRecipes) ? cloudVault.unlockedRecipes.length : 0)) {
          localHadNewer = true;
        }
        localStorage.setItem(SHARED_VAULT_KEY, JSON.stringify(mergedVault));
      } else if (localVault && !cloudVault) {
        const unionRecipes = Array.from(new Set([
          ...(Array.isArray(localVault.unlockedRecipes) ? localVault.unlockedRecipes : []),
          ...allSlotRecipes
        ]));
        mergedVault = { ...localVault, unlockedRecipes: unionRecipes };
        localStorage.setItem(SHARED_VAULT_KEY, JSON.stringify(mergedVault));
        localHadNewer = true;
      } else if (localVault && cloudVault) {
        const unionRecipes = Array.from(new Set([
          ...(Array.isArray(localVault.unlockedRecipes) ? localVault.unlockedRecipes : []),
          ...(Array.isArray(cloudVault.unlockedRecipes) ? cloudVault.unlockedRecipes : []),
          ...allSlotRecipes
        ]));
        const localNewer = parseTime(localVault.updatedAt) > parseTime(cloudVault.updatedAt);
        mergedVault = localNewer ? { ...localVault, unlockedRecipes: unionRecipes } : { ...cloudVault, unlockedRecipes: unionRecipes };
        if (localNewer || unionRecipes.length > (Array.isArray(cloudVault.unlockedRecipes) ? cloudVault.unlockedRecipes.length : 0)) {
          localHadNewer = true;
        }
        localStorage.setItem(SHARED_VAULT_KEY, JSON.stringify(mergedVault));
      }

      let mergedLegends = localLegends;
      if (cloudLegends || localLegends.length) {
        const byId = new Map();
        (cloudLegends || []).forEach(e => { if (e?.id) byId.set(e.id, e); });
        localLegends.forEach(e => {
          if (e?.id && !byId.has(e.id)) localHadNewer = true;
          if (e?.id) byId.set(e.id, e);
        });
        mergedLegends = Array.from(byId.values()).filter(isValidHcLegend).slice(0, 30);
        try { localStorage.setItem(HC_LEGENDS_KEY, JSON.stringify(mergedLegends)); } catch (_) {}
      }

      const localSouls = readLocalHcHeroicSouls();
      const cloudSouls = parseCloudHcHeroicSouls(snapData);
      const mergedSouls = Math.max(localSouls, cloudSouls, sumLegendSouls(mergedLegends));
      if (mergedSouls > cloudSouls) localHadNewer = true;
      try { localStorage.setItem(HC_HEROIC_SOULS_KEY, String(mergedSouls)); } catch (_) {}

      if (localHadNewer) {
        const write = writeSnapshot(ref, serializeSlotsPayload(mergedSlots, mergedVault));
        await write;
        if (session === owner && owner.latest !== write) {
          onSlotsUpdatedCb?.();
          return;
        }
        if (session !== owner) return;
      }

      syncStatus = "synced";
      renderCloudUi();
      if (typeof onSlotsUpdatedCb === "function") onSlotsUpdatedCb();
    } catch (err) {
      if (session !== owner) return;
      console.error("Cloud sync error:", err);
      syncStatus = "error";
      renderCloudUi();
    }
  }

  // Each payload is a complete, already serialized snapshot. Replace only
  // unsent snapshots, never the payload being written or a world transaction.
  function writeSnapshot(ref, payload) {
    const owner = session;
    if (owner.pending) {
      owner.pending.payload = payload;
      return owner.pending.done;
    }
    const entry = {payload};
    owner.pending = entry;
    entry.done = owner.run(() => {
      owner.pending = null;
      return ref.set(entry.payload, {merge:true});
    });
    owner.latest = entry.done;
    return entry.done;
  }

  async function pushSlotsToCloud(slots, sharedVault) {
    if (!db || !currentUser) return;
    const owner = session;
    if (syncStatus !== "syncing") {
      syncStatus = "syncing";
      renderCloudUi();
    }
    try {
      const ref = db.collection("users").doc(currentUser.uid).collection("saves").doc("slots");
      const write = writeSnapshot(ref, serializeSlotsPayload(slots, sharedVault));
      await write;
      if (session !== owner || owner.latest !== write || syncStatus === "synced") return;
      syncStatus = "synced";
      renderCloudUi();
    } catch (err) {
      if (session !== owner) return;
      console.error("Cloud push error:", err);
      syncStatus = "error";
      renderCloudUi();
    }
  }

  async function signInWithGoogle() {
    if (!isConfigured || !auth) {
      await global.OAKHAVEN.Dialog.alert({
        icon: "☁️",
        title: "Cloud Save Setup Needed",
        message: "Firebase Cloud Sync is not configured yet.\n\nAdd your free Firebase Web App config to js/firebase_config.js and enable Google Sign-In + Firestore in the Firebase Console.",
        tone: "info"
      });
      return;
    }
    const provider = new global.firebase.auth.GoogleAuthProvider();
    try {
      await auth.signInWithPopup(provider);
    } catch (err) {
      // Fallback for mobile browsers that block popups
      if (err && (err.code === "auth/popup-blocked" || err.code === "auth/operation-not-supported-in-this-environment")) {
        await auth.signInWithRedirect(provider);
      } else if (err && err.code !== "auth/popup-closed-by-user") {
        console.error("Google Sign-In error:", err);
        await global.OAKHAVEN.Dialog.alert({
          icon: "⚠️",
          title: "Google Sign-In Failed",
          message: "Could not complete Google Sign-In:\n" + (err.message || err.code || "Unknown error"),
          tone: "danger"
        });
      }
    }
  }

  async function signOut() {
    if (!auth) return;
    try {
      await auth.signOut();
      syncStatus = "offline";
      renderCloudUi();
    } catch (err) {
      console.error("Sign out error:", err);
    }
  }

  function renderCloudUi() {
    const containers = [
      document.getElementById("launch-cloud-bar"),
      document.getElementById("menu-cloud-bar")
    ].filter(Boolean);

    containers.forEach(el => {
      if (!isConfigured) {
        el.innerHTML = `
          <div class="flex items-center justify-between gap-2 text-[11px] text-stone-400">
            <span>☁️ Cloud Save (Google): <strong class="text-amber-300/90">Setup Needed</strong></span>
            <button data-cloud="signin" class="px-2.5 py-1 rounded-lg bg-stone-800 hover:bg-stone-700 border border-amber-600/40 text-[10px] font-semibold text-amber-200">Configure</button>
          </div>`;
      } else if (currentUser) {
        const statusTxt = syncStatus === "syncing" ? "Syncing..." : syncStatus === "error" ? "Sync Error" : "☁️ Cloud Synced";
        const statusCls = syncStatus === "error" ? "text-rose-300" : "text-emerald-300";
        el.innerHTML = `
          <div class="flex items-center justify-between gap-2 text-xs">
            <div class="flex items-center gap-2 min-w-0">
              ${currentUser.photoURL ? `<img src="${currentUser.photoURL}" alt="" class="w-6 h-6 rounded-full border border-amber-500/60 shrink-0" />` : ""}
              <div class="min-w-0 text-left">
                <div class="font-semibold text-amber-100 truncate text-[11px]">${currentUser.displayName || currentUser.email}</div>
                <div class="text-[10px] ${statusCls}">${statusTxt}</div>
              </div>
            </div>
            <button data-cloud="signout" class="px-2.5 py-1 rounded-lg bg-stone-800 hover:bg-stone-700 text-[10px] text-stone-300 shrink-0">Sign Out</button>
          </div>`;
      } else {
        el.innerHTML = `
          <div class="flex items-center justify-between gap-2">
            <div class="text-left">
              <div class="text-xs font-semibold text-amber-200">☁️ Cloud Save (Free)</div>
              <div class="text-[10px] text-stone-400">Sign in with Google to play on any device</div>
            </div>
            <button data-cloud="signin" class="px-3 py-1.5 rounded-lg bg-white hover:bg-stone-100 text-stone-900 text-xs font-bold shadow shrink-0 flex items-center gap-1.5">
              <span>G</span> Sign in
            </button>
          </div>`;
      }

      const inBtn = el.querySelector('[data-cloud="signin"]');
      const outBtn = el.querySelector('[data-cloud="signout"]');
      if (inBtn) inBtn.onclick = signInWithGoogle;
      if (outBtn) outBtn.onclick = signOut;
    });
  }

  global.OAKHAVEN_CLOUD = {
    signInWithGoogle,
    signOut,
    syncSlotsFromCloud,
    pushSlotsToCloud,
    onSlotsUpdated(cb) { onSlotsUpdatedCb = cb; },
    isSignedIn: () => !!currentUser
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initFirebase);
  } else {
    initFirebase();
  }
})(window);
