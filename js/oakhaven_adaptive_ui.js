/* Adaptive Oakhaven presentation layer. All gameplay actions delegate to existing handlers. */
(function () {
  "use strict";
  const $ = id => document.getElementById(id);
  const prefKey = "oakhaven.interface.preferences.v1";
  const defaults = { scale: 100, contrast: false, reducedMotion: false, grid: true, favorites: [] };
  let prefs = {...defaults};
  try { prefs = {...defaults, ...JSON.parse(localStorage.getItem(prefKey) || "{}")}; } catch (_) {}
  if (![85,100,115,130].includes(prefs.scale)) prefs.scale=100;
  if (!Array.isArray(prefs.favorites)) prefs.favorites=[];
  const persist = () => { try { localStorage.setItem(prefKey, JSON.stringify(prefs)); } catch (_) {} };
  const make = (tag, cls, txt) => {
    const el = document.createElement(tag); if (cls) el.className=cls;
    if (txt != null) el.textContent=txt; return el;
  };
  const button = (txt, fn, id) => {
    const b=make("button","oh-control",txt); b.type="button"; if(id)b.id=id;
    b.addEventListener("click",fn); return b;
  };
  const select = (label, options) => {
    const el=make("select","oh-control"); el.setAttribute("aria-label",label);
    options.forEach(([value, name]) => {const o=make("option","",name);o.value=value;el.appendChild(o);});
    return el;
  };
  const visible = el => {
    if (!el || el.classList.contains("hidden") || !el.getClientRects().length) return false;
    const style=getComputedStyle(el);
    return style.visibility!=="hidden" && style.display!=="none" && Number(style.opacity)>0 && style.pointerEvents!=="none";
  };
  function applyPrefs() {
    document.documentElement.style.setProperty("--oh-text-scale",prefs.scale/100);
    document.body.classList.toggle("oh-high-contrast",!!prefs.contrast);
    document.body.classList.toggle("oh-reduced-motion",!!prefs.reducedMotion);
    for(const id of ["backpack-grid","shared-pouch-grid","npc-inventory-grid"]) $(id)?.classList.toggle("oh-grid",!!prefs.grid);
  }
  function setupSettings() {
    const anchor=$("menu-difficulty-wrap");
    const menu=anchor?.parentElement || $("menu-settings-view") || $("modal-menu")?.firstElementChild;
    if(!menu || $("oh-interface-settings"))return;
    const panel=make("section","space-y-2");panel.id="oh-interface-settings";
    panel.append(make("h3","oh-label","Interface & accessibility"));
    const tools=make("div","oh-toolbar");
    const scale=select("Interface text scale",[[85,"85%"],[100,"100%"],[115,"115%"],[130,"130%"]]);scale.value=String(prefs.scale);
    const scaleLabel=make("label","","Text size");scaleLabel.append(scale);tools.append(scaleLabel);
    scale.addEventListener("change",()=>{prefs.scale=Number(scale.value);applyPrefs();persist();});
    for(const [key,name] of [["contrast","High contrast"],["reducedMotion","Reduced motion"]]){
      const label=make("label","",name);const c=make("input");c.type="checkbox";c.checked=!!prefs[key];
      c.addEventListener("change",()=>{prefs[key]=c.checked;applyPrefs();persist();});label.prepend(c);tools.append(label);
    }
    if(document.documentElement.requestFullscreen && document.fullscreenEnabled){
      tools.append(button("Full screen",()=>{const p=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();p?.catch(()=>{});}));
    }
    panel.append(tools,make("p","text-xs text-stone-300","Interface preferences are stored on this device only. Game saves and rules are unchanged."));
    menu.insertBefore(panel,anchor);
  }
  let compactButton, cancelButton, mapCenter, top, main, favoriteRow, picker, pinButton, editor;
  const trayIds=["combat-tab-combat","combat-spells","combat-martial-abilities","combat-abilities","combat-tab-items","combat-tab-bonus"];
  function actionKey(b,id) {
    return id+"|"+(b.id||b._inspectInfo?.title||b.textContent.trim().replace(/\s*\([^)]*\)\s*$/,""));
  }
  function actions() {
    const result=new Map();
    for(const id of trayIds) for(const b of $(id)?.querySelectorAll("button")||[]) {
      // Hidden individual actions may be unavailable in the current battle.
      // The category itself can be hidden; only exclude hidden controls within it.
      if(b.id==="btn-c-flee"||b.dataset.ohProxy||b.hidden||b.classList.contains("hidden")||b.style.display==="none")continue;
      const key=actionKey(b,id);
      if(!result.has(key))result.set(key,b);
    }
    return result;
  }
  function refreshFavorites() {
    if(!favoriteRow||!picker)return;
    const current=actions();
    const options=[...current].map(([key,b])=>[key,b._inspectInfo?.title||b.textContent.trim()]);
    const sig=JSON.stringify(options);
    if(picker.dataset.sig!==sig){
      const prev=picker.value;picker.replaceChildren();
      const p=make("option","","Choose action");p.value="";picker.append(p);
      for(const [key,label] of options){const o=make("option","",label);o.value=key;picker.append(o);}
      if(current.has(prev))picker.value=prev;picker.dataset.sig=sig;
    }
    pinButton.disabled=!picker.value;
    pinButton.textContent=prefs.favorites.includes(picker.value)?"Unpin":"Pin";
    const chosen=prefs.favorites.filter(k=>current.has(k));
    const fsig=JSON.stringify(chosen.map(k=>[k,current.get(k).textContent,current.get(k).disabled]));
    if(favoriteRow.dataset.sig===fsig)return;
    favoriteRow.dataset.sig=fsig;favoriteRow.replaceChildren();
    if(chosen.length)favoriteRow.append(make("span","oh-label","Favorites"));
    chosen.forEach((key,i)=>{
      const original=current.get(key);
      const b=button((i+1)+". "+(original._inspectInfo?.title||original.textContent.trim()),()=>{
        const action=actions().get(key);if(action&&!action.disabled)action.click();
      });
      b.disabled=original.disabled;b.title=original.title||"Use favorite";favoriteRow.append(b);
    });
  }
  function setupCombat() {
    const dock=$("vtt-combat-dock"), init=$("vtt-initiative-bar"), target=$("vtt-target-hud"), panel=$("combat-panel");
    if(!dock||!init||!target||!panel)return;
    top=make("div");top.id="oh-combat-top";panel.insertBefore(top,dock);top.append(init,target);
    main=$("combat-action-tray")?.parentElement;if(!main)return;
    main.classList.add("oh-combat-main");
    // Keep original gameplay controls and listeners; change presentation only.
    const economy=$("vtt-round-label")?.parentElement;
    const oldStatus=economy?.parentElement;
    const hp=$("combat-hero-hp-text")?.parentElement?.parentElement;
    const mp=$("combat-hero-mp-text")?.parentElement?.parentElement;
    const oldVitals=hp?.parentElement;
    const categories=$("combat-category-tabs")?.parentElement;
    const tray=$("combat-action-tray");

    const log=$("combat-log-popover"), logToggle=$("btn-vtt-log-toggle");
    const grid=$("btn-vtt-grid"), cam=$("btn-vtt-cam-mode");
    if(!economy||!oldStatus||!hp||!mp||!oldVitals||!categories||!tray)return;

    dock.classList.add("oh-compact-combat");
    categories.classList.add("oh-combat-categories");
    const status=make("div","oh-combat-status");
    const statusScroll=make("div","oh-combat-status-scroll");
    statusScroll.setAttribute("role","group");
    statusScroll.setAttribute("aria-label","Combat status, movement and resources");
    statusScroll.tabIndex=0;
    economy.classList.add("oh-combat-economy");
    hp.classList.add("oh-combat-vital");
    mp.classList.add("oh-combat-vital");
    statusScroll.append(economy,hp,mp);
    const utilities=make("div","oh-combat-utilities");
    const footer=make("div","oh-combat-popover");footer.id="oh-combat-tools";
    footer.hidden=true;
    const toolToggle=button("Tools",()=>setPopover(footer.hidden?"tools":null),"oh-combat-tools-toggle");
    toolToggle.setAttribute("aria-controls","oh-combat-tools");
    toolToggle.setAttribute("aria-expanded","false");
    function setPopover(which){
      footer.hidden=which!=="tools";
      if(which)log?.classList.add("hidden");
    }
    if(grid)utilities.append(grid);
    if(logToggle)utilities.append(logToggle);
    utilities.append(toolToggle);
    status.append(statusScroll,utilities);
    const latest=$("combat-log-latest");
    if(latest&&log){latest.classList.add("oh-combat-log-summary");log.insertBefore(latest,$("combat-log"));}
    if(cam)footer.append(cam);
    main.insertBefore(status,categories);
    oldStatus.remove();oldVitals.remove();
    compactButton=button("Hide actions",()=>{
      const collapsed=dock.classList.toggle("oh-actions-collapsed");
      compactButton.textContent=collapsed?"Show actions":"Hide actions";
      compactButton.setAttribute("aria-expanded",String(!collapsed));
      setPopover(null);
    },"oh-collapse-actions");
    compactButton.setAttribute("aria-expanded","true");
    $("combat-category-tabs")?.addEventListener("click",()=>{
      dock.classList.remove("oh-actions-collapsed");compactButton.textContent="Hide actions";compactButton.setAttribute("aria-expanded","true");
    });
    cancelButton=button("Cancel",()=>{
      const v=window.OAKHAVEN?.VTT;if(v?.active&&v.state?.targetMode)v.cancelTargetMode();
    },"oh-target-cancel");cancelButton.hidden=true;
    cancelButton.title="Cancel targeting";cancelButton.setAttribute("aria-label","Cancel targeting");
    mapCenter=button("Center map",()=>{
      const v=window.OAKHAVEN?.VTT;if(v){v.cameraManualPan=false;v.cameraOx=null;v.cameraOy=null;}
    });
    const zoomOut=button("−",()=>{window.OAKHAVEN?.VTT?.adjustViewZoom?.(-.25);});
    zoomOut.setAttribute("aria-label","Zoom battle map out");
    const zoomIn=button("+",()=>{window.OAKHAVEN?.VTT?.adjustViewZoom?.(.25);});
    zoomIn.setAttribute("aria-label","Zoom battle map in");
    const fit=button("Fit map",()=>{
      const v=window.OAKHAVEN?.VTT;if(!v)return;
      v.cameraMode=v.cameraMode==="follow"?"fit":"follow";v.cameraManualPan=false;v.cameraOx=null;v.cameraOy=null;v.uiZoom=1;
      fit.textContent=v.cameraMode==="follow"?"Fit map":"Follow hero";
    });
    const end=$("btn-vtt-end-turn");
    // End Turn remains in the category row, never in a secondary footer.
    if(end)categories.append(end);
    utilities.prepend(cancelButton);
    const mapTools=make("div","oh-combat-tool-buttons");
    mapTools.append(compactButton,zoomOut,zoomIn,mapCenter,fit);
    footer.append(make("div","oh-label","Combat tools"),mapTools);
    dock.append(footer);
    logToggle?.addEventListener("click",()=>setPopover(null));
    favoriteRow=make("div");favoriteRow.id="oh-favorites";favoriteRow.hidden=true;
    footer.append(favoriteRow);
    favoriteRow.addEventListener("click",e=>{if(e.target.closest("button:not(:disabled)"))setPopover(null);});
    editor=make("div");editor.id="oh-favorite-editor";editor.hidden=true;
    picker=select("Action to pin",[]);picker.id="oh-favorite-picker";
    pinButton=button("Pin",()=>{
      if(!picker.value)return;
      if(prefs.favorites.includes(picker.value))prefs.favorites=prefs.favorites.filter(k=>k!==picker.value);
      else {if(prefs.favorites.length>=6)prefs.favorites.shift();prefs.favorites.push(picker.value);}
      persist();refreshFavorites();
    });
    picker.addEventListener("change",refreshFavorites);
    const inspect=button("Inspect",()=>{
      const original=actions().get(picker.value);
      if(original)original.dispatchEvent(new MouseEvent("contextmenu",{bubbles:true,cancelable:true,button:2}));
    });
    inspect.title="Inspect selected action without using it";
    editor.append(picker,pinButton,inspect);
    const favoriteToggle=button("★ Favorites / inspect",()=>{
      editor.hidden=!editor.hidden;favoriteRow.hidden=editor.hidden;
      favoriteToggle.setAttribute("aria-expanded",String(!editor.hidden));refreshFavorites();
    });
    favoriteToggle.setAttribute("aria-expanded","false");footer.append(favoriteToggle,editor);
    document.addEventListener("pointerdown",e=>{
      if(!dock.contains(e.target)&&!footer.hidden)setPopover(null);
    });
    let queued=false;
    const schedule=()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;refreshFavorites();});};
    const observer=new MutationObserver(schedule);
    trayIds.forEach(id=>{const el=$(id);if(el)observer.observe(el,{subtree:true,childList:true,attributes:true,attributeFilter:["disabled","class","hidden"]});});
    const updateMode=()=>{
      const active=!panel.classList.contains("hidden");
      document.body.classList.toggle("oh-combat-active",active);
      if(!active){
        cancelButton.hidden=true;
        setPopover(null);editor.hidden=true;favoriteRow.hidden=true;
        favoriteToggle.setAttribute("aria-expanded","false");
      }
      if(active){refreshFavorites();fit.textContent=window.OAKHAVEN?.VTT?.cameraMode==="fit"?"Follow hero":"Fit map";}
    };
    new MutationObserver(updateMode).observe(panel,{attributes:true,attributeFilter:["class"]});updateMode();
    document.addEventListener("keydown",e=>{
      if(!document.body.classList.contains("oh-combat-active")||e.repeat||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;
      if(e.target.closest?.("input,select,textarea,button,[contenteditable]"))return;
      if([...document.querySelectorAll('[id^="modal-"],#sheet-sidebar')].some(visible))return;
      if(!dock.classList.contains("pet-driving") && /^[1-6]$/.test(e.key)){
        const key=prefs.favorites.filter(k=>actions().has(k))[Number(e.key)-1];
        const action=actions().get(key);if(action&&!action.disabled){e.preventDefault();action.click();}
      }
    });
    // Read only the target-mode flag; never mutate combat state here.
    let lastTarget=false;
    setInterval(()=>{
      if(!document.body.classList.contains("oh-combat-active")){lastTarget=false;return;}
      const v=window.OAKHAVEN?.VTT;const targeting=!!(v?.active&&v.state?.targetMode);
      if(targeting!==lastTarget){lastTarget=targeting;cancelButton.hidden=!targeting;}
    },120);
  }
  function setupInventory() {
    const bag=$("backpack-grid");if(!bag)return;
    const wrapper=make("div","oh-toolbar");wrapper.id="oh-inventory-tools";
    const search=make("input","oh-control");search.type="search";search.placeholder="Find an item…";search.setAttribute("aria-label","Search backpack");
    const sort=select("Sort backpack",[["original","Default"],["recent","Recently acquired"],["starred","Favorites"],["name","Name"],["rarity","Rarity"],["value","Value"],["type","Type"]]);
    const view=button(prefs.grid?"List view":"Grid view",()=>{prefs.grid=!prefs.grid;view.textContent=prefs.grid?"List view":"Grid view";applyPrefs();persist();});
    wrapper.append(search,sort,view);bag.parentElement.insertBefore(wrapper,bag);
    const rarityRank={common:0,uncommon:1,rare:2,epic:3,"very rare":3,legendary:4,artifact:5};
    const refresh=()=>{
      const rows=[...bag.children].filter(el=>el.querySelector("[data-item-name]"));
      const q=search.value.toLowerCase().trim();
      rows.forEach((row,i)=>{row.classList.toggle("oh-filtered",(!!q&&!row.textContent.toLowerCase().includes(q)) || (["recent","starred"].includes(sort.value)&&row.dataset[sort.value]!=="true"));row.style.order=String(i);});
      const compare=(a,b)=>{
        const da=a.dataset,db=b.dataset;
        switch(sort.value){
          case "name":return (a.querySelector("[data-item-name]")?.textContent||"").localeCompare(b.querySelector("[data-item-name]")?.textContent||"");
          case "rarity":return (rarityRank[db.ohRarity]||0)-(rarityRank[da.ohRarity]||0);
          case "value":return Number(db.ohValue||0)-Number(da.ohValue||0);
          case "type":return (da.ohType||"").localeCompare(db.ohType||"");
          default:return 0;
        }
      };
      if(sort.value!=="original")rows.slice().sort(compare).forEach((row,i)=>row.style.order=String(i));
    };
    search.addEventListener("input",refresh);sort.addEventListener("change",refresh);
    new MutationObserver(refresh).observe(bag,{childList:true});
    const tabs=$("sheet-sidebar")?.querySelector(".sheet-tab-btn")?.parentElement;
    if(tabs)tabs.classList.add("oh-character-tabs");
    const stats=$("sheet-hidden-stats");
    if(stats){
      const toggle=button("Show / hide passive statistics",()=>{const hidden=stats.classList.toggle("oh-filtered");toggle.setAttribute("aria-expanded",String(!hidden));});
      toggle.setAttribute("aria-expanded","true");stats.before(toggle);
    }
    refresh();
  }
  function setupJournal() {
    const list=$("journal-list");if(!list)return;
    const tools=make("div","oh-toolbar");tools.id="oh-journal-tools";
    const search=make("input","oh-control");search.type="search";search.placeholder="Search quests, clues and rewards…";search.setAttribute("aria-label","Search hero journal");
    tools.append(search);list.before(tools);
    const refresh=()=>{
      const q=search.value.toLowerCase().trim();
      [...list.children].forEach(row=>{
        const card=!!row.querySelector("h5")||row.classList.contains("rounded-xl");
        row.classList.toggle("oh-filtered",card&&(!!q&&!row.textContent.toLowerCase().includes(q)) || (["recent","starred"].includes(sort.value)&&row.dataset[sort.value]!=="true"));
      });
    };
    search.addEventListener("input",refresh);new MutationObserver(refresh).observe(list,{childList:true});
  }
  function setupHelp() {
    const help=$("menu-settings-view") || $("modal-menu")?.firstElementChild;
    if(!help)return;
    const details=make("details","oh-interface-help");
    const summary=make("summary","oh-label","Quick controls guide");
    details.append(summary,make("p","text-sm text-stone-300","Combat: choose an action, then select its target. Use Cancel target to back out. Open Tools for favorites, action inspection and map controls. Press 1–6 for pinned favorites on PC. Select your hero or summon in the party bar to control them. Use the person icon to inspect a character. Inventory: tap an item name to compare gear; use Give to transfer without dragging."));
    help.append(details);
  }
  const notices=[];
  let noticeList=null;
  let lastSave=null;
  function drawNotices(){
    if(!noticeList?.parentElement?.open)return;
    noticeList.replaceChildren();
    if(!notices.length){noticeList.append(make("p","","No notifications this session."));return;}
    notices.forEach(n=>{
      const row=make("p","",n.text);
      const t=make("time","",n.at.toLocaleTimeString());row.append(t);
      if(n.type==="bad")row.style.color="#ffc1b9";
      noticeList.append(row);
    });
  }
  function showSaveStatus(ok){
    lastSave={ok,at:new Date()};
    const el=$("oh-save-status");
    if(!el)return;
    el.textContent=ok?"Local save "+lastSave.at.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}):"Local save failed";
    el.classList.toggle("oh-save-error",!ok);
  }
  function setupNotices(){
    const menu=$("menu-settings-view") || $("modal-menu")?.firstElementChild;
    if(!menu)return;
    const details=make("details","oh-interface-help");
    details.append(make("summary","oh-label","Recent notifications"));
    noticeList=make("div");noticeList.id="oh-notifications";
    details.append(noticeList,button("Clear notifications",()=>{notices.length=0;drawNotices();}));
    details.addEventListener("toggle",drawNotices);
    menu.append(details);
    if(lastSave)showSaveStatus(lastSave.ok);
  }
  window.OAKHAVEN=window.OAKHAVEN||{};
  window.OAKHAVEN.AdaptiveUI={
    recordNotice(msg,type){
      notices.unshift({text:String(msg),type,at:new Date()});if(notices.length>50)notices.pop();
      drawNotices();
    },
    showSaveStatus
  };
  function start(){
    applyPrefs();setupSettings();setupCombat();setupInventory();setupJournal();setupHelp();setupNotices();
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start,{once:true});else start();
})();
// Keep each control's existing data and change handlers. Present the options
// in one accessible choice window instead of opening the browser dropdown.
(function(){
  if(typeof HTMLDialogElement==="undefined" || !HTMLDialogElement.prototype.showModal)return;
  function choose(e){
    const field=e.target;
    if(field.tagName!=="SELECT" || field.disabled || field.multiple || field.size>1)return;
    if(e.type==="keydown" && !["Enter"," ","ArrowDown","ArrowUp","F4"].includes(e.key))return;
    if(e.button>0)return;
    e.preventDefault();e.stopPropagation();
    if(document.querySelector(".oak-choice[open]"))return;
    const dlg=document.createElement("dialog");
    dlg.className="oak-choice";
    dlg.innerHTML='<header><strong></strong><button type="button" aria-label="Close">×</button></header><section></section>';
    const title=field.getAttribute("aria-label")||field.labels?.[0]?.firstChild?.textContent?.trim()||"Choose an option";
    dlg.querySelector("strong").textContent=title;
    dlg.setAttribute("aria-label",title);
    dlg.querySelector("header button").onclick=()=>dlg.close();
    dlg.onclose=()=>dlg.remove();
    dlg.onkeydown=ev=>ev.stopPropagation();
    const list=dlg.querySelector("section");
    if(field.options.length>10){
      const search=document.createElement("input");
      search.placeholder="Find an option…";search.type="search";
      search.setAttribute("aria-label","Search options");
      search.oninput=()=>{for(const b of list.children)b.hidden=!b.textContent.toLowerCase().includes(search.value.trim().toLowerCase());};
      list.before(search);
    }
    for(const opt of field.options){
      if(opt.hidden)continue;
      const b=document.createElement("button");
      b.type="button";b.textContent=opt.label;b.disabled=opt.disabled||opt.parentElement.disabled;
      b.setAttribute("aria-pressed",String(opt.selected));
      b.onclick=()=>{
        dlg.close();
        if(!field.isConnected||field.disabled||field.options[opt.index]!==opt||opt.selected)return;
        field.selectedIndex=opt.index;
        for(const name of ["input","change"])field.dispatchEvent(new Event(name,{bubbles:true}));
      };
      list.append(b);
    }
    field.focus({preventScroll:true});
    document.body.append(dlg);dlg.showModal();
    const selected=list.querySelector('[aria-pressed="true"]');
    if(selected)list.scrollTop=Math.max(0,selected.offsetTop-list.clientHeight/2);
  }
  for(const type of ["mousedown","click","keydown"])document.addEventListener(type,choose,true);
})();
