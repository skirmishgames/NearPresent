/* NearPresent Force Builder. Plain JavaScript, no build step. Game data lives in data/data.js. */
(function () {
  'use strict';

  var D = window.NEARPRESENT_DATA;
  if (!D) {
    document.body.innerHTML = '<p style="padding:16px">Could not load data/data.js. Check that the file exists and has no syntax errors.</p>';
    return;
  }

  // ---------- helpers ----------
  function $(sel, root) { return (root || document).querySelector(sel); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function index(arr) { var o = {}; (arr || []).forEach(function (x) { o[x.id] = x; }); return o; }
  function uid() { return Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4); }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function plural(n, one, many) { return n + ' ' + (n === 1 ? one : (many || one + 's')); }
  function sum(arr, fn) { return arr.reduce(function (n, x) { return n + fn(x); }, 0); }
  function isObj(o) { return o && typeof o === 'object' && !Array.isArray(o); }

  var PL = D.pointsLabel || 'CP';
  var ST = window.NEARPRESENT_STARTERS || [];
  var R = window.NEARPRESENT_REFERENCE || null;
  var RI = window.NEARPRESENT_RULES_INDEX || null;
  var IN = window.NEARPRESENT_INTRO || null;
  var SETS = index(D.sets);
  var MODES = index(D.modes);
  var FACTIONS = index(D.factions);
  var UNITS = index(D.units);
  var CARDS = index(D.cards);
  var CHASSIS = index(D.chassis);
  var MODULES = index(D.modules);
  var MAXC = D.maxCopies || {};
  var CARD_TYPES = { intervention: 'Intervention', munition: 'Munition', emplacement: 'Emplacement' };

  function artImg(a, cls, sizes, eager) {
    if (!a) return '';
    return '<img class="' + (cls || '') + '" src="' + esc(a.sm) + '" srcset="' + esc(a.sm) + ' 800w, ' + esc(a.lg) + ' ' + (a.lgW || 1600) + 'w" sizes="' + (sizes || '100vw') + '" alt="' + esc(a.alt || '') + '"' + (eager ? '' : ' loading="lazy"') + ' decoding="async">';
  }
  function artFigure(a, cls, sizes) {
    if (!a) return '';
    return '<figure class="art-fig ' + (cls || '') + '">' + artImg(a, '', sizes || '(max-width: 900px) 100vw, 880px') +
      '<figcaption>' + (a.caption ? esc(a.caption) + ' ' : '') + 'Art: Echelon Software.</figcaption></figure>';
  }
  function tone(fid) { return fid ? ' tone-' + esc(fid) : ''; }

  function emblem(fid, cls) {
    var f = FACTIONS[fid];
    if (!f || !f.emblem) return '';
    var u = 'url(\'' + esc(f.emblem) + '\')';
    return '<span class="emblem ' + (cls || '') + '" style="-webkit-mask-image:' + u + ';mask-image:' + u + '" aria-hidden="true"></span>';
  }

  var EMBEDDED = (function () { try { return window.self !== window.top; } catch (e) { return true; } })();
  var LS_CURRENT = 'nearpresent:current:v1';
  var LS_SAVED = 'nearpresent:saved:v1';
  var LS_UI = 'nearpresent:ui';
  var LS_INTRO = 'nearpresent:intro-seen';
  var LS_THEME = 'nearpresent:theme';
  var CODE_PREFIX = 'NP1.';

  var storage = {
    get: function (k, fallback) {
      try { var v = window.localStorage.getItem(k); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; }
    },
    set: function (k, v) {
      try { window.localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; }
    }
  };

  // ---------- data queries (pure, take a state) ----------
  function modeOf(s) { return MODES[s.mode]; }
  function unitsAvailable(s) { return D.units.filter(function (u) { return u.faction === s.faction; }); }
  function qty(s, unitId) { return (s.units && s.units[unitId]) || 0; }
  function cardQty(s, id) { return (s.cards && s.cards[id]) || 0; }
  function isOffensive(c) { return (c.attrs || []).indexOf('Offensive') !== -1; }

  function cctCap(s, u) {
    if (!u.per) return Infinity;
    return u.per.count * Math.floor((modeOf(s).cctAsAt || s.points) / u.per.points);
  }
  function epPool(s) { return modeOf(s).ep || null; }
  function epAllowed(c, s) {
    var ep = epPool(s);
    if (!ep || ep.allow.indexOf(c.type) === -1) return false;
    if (ep.noOffensive && isOffensive(c)) return false;
    return true;
  }
  function cardAllowed(c, s) {
    var m = modeOf(s);
    if (c.type === 'intervention') {
      if (c.airspace && m.airspace === false) return false;
      if (c.roles && m.role !== 'both' && c.roles.indexOf(m.role) === -1) return false;
      return true;
    }
    return epAllowed(c, s);
  }
  function banned(c, s) {
    // Offensive munitions the defender cannot take (shown greyed out with a reason).
    var ep = epPool(s);
    return !!(ep && c.type === 'munition' && ep.noOffensive && isOffensive(c));
  }

  function cpRows(s) {
    return D.units.filter(function (u) { return qty(s, u.id) > 0; }).map(function (u) {
      var q = qty(s, u.id);
      return { u: u, q: q, cost: u.cost * q };
    });
  }
  function cpUsed(s) { return sum(cpRows(s), function (r) { return r.cost; }); }
  function modelCount(s) { return sum(cpRows(s), function (r) { return r.q; }); }
  function pickedCards(s, type) {
    return D.cards.filter(function (c) { return c.type === type && cardQty(s, c.id) > 0; }).map(function (c) { return { c: c, q: cardQty(s, c.id) }; });
  }
  function pickedCount(s, type) { return sum(pickedCards(s, type), function (r) { return r.q; }); }
  function epUsed(s) {
    return sum(pickedCards(s, 'munition').concat(pickedCards(s, 'emplacement')), function (r) { return r.c.ep * r.q; });
  }
  function interventionLimit(s) { return modeOf(s).interventionLimit; }

  // CCT load-outs. s.loadouts[unitId] = [ { slotId: [moduleId, ...] }, ... ] one entry per CCT.
  function loadoutFor(s, unitId, i) {
    var arr = s.loadouts && s.loadouts[unitId];
    return (arr && arr[i]) || {};
  }
  function loadoutModules(load) {
    var out = [];
    Object.keys(load || {}).forEach(function (slot) {
      if (slot === 'tube') return; // Munitions carried in a Launch Tube, not a module slot
      (load[slot] || []).forEach(function (id) { if (MODULES[id]) out.push({ slot: slot, m: MODULES[id] }); });
    });
    return out;
  }
  function tubeSize(load) { return Math.max.apply(null, [0].concat(loadoutModules(load).map(function (x) { return x.m.tube || 0; }))); }
  function tubeMunitions() { return D.cards.filter(function (c) { return c.type === 'munition' && (c.attrs || []).indexOf('Launch Tube') !== -1; }); }
  function tubeLabel(load) {
    var n = {};
    (load.tube || []).forEach(function (id) { if (CARDS[id]) n[id] = (n[id] || 0) + 1; });
    return Object.keys(n).map(function (id) { return n[id] + 'x ' + CARDS[id].name; }).join(', ');
  }
  function loadoutMove(ch, load) {
    var base = CHASSIS[ch] ? CHASSIS[ch].move : 0;
    return Math.max(0, base + sum(loadoutModules(load), function (x) { return x.m.move || 0; }));
  }
  function bannedIn(m, mode) { return (m.notIn || []).indexOf(mode) !== -1; }
  function loadoutProblems(ch, load, mode) {
    var c = CHASSIS[ch];
    var probs = [];
    if (!c) return probs;
    var mods = loadoutModules(load);
    var slotIds = c.slots.map(function (sl) { return sl.id; });
    var hasUp = mods.some(function (x) { return x.m.extraBackpack; });
    var xxl = mods.some(function (x) { return x.m.xxl; });
    slotIds.forEach(function (sl) {
      var n = (load[sl] || []).filter(function (id) { return MODULES[id]; }).length;
      var cap = sl === 'backpack' && hasUp ? 2 : 1;
      if (n > cap) probs.push(slotName(c, sl) + ' holds ' + cap + (cap === 1 ? ' module' : ' modules') + ' at most');
    });
    mods.forEach(function (x) {
      if (bannedIn(x.m, mode)) probs.push(x.m.name + ' cannot be used in ' + MODES[mode].name + ' (Core Book pp. 70-71)');
      if (x.m.chassis !== ch) probs.push(x.m.name + ' does not fit this chassis');
      else if (x.m.slots.indexOf(x.slot) === -1) probs.push(x.m.name + ' cannot go in ' + slotName(c, x.slot).toLowerCase());
    });
    if (xxl && (load.torsoRight || []).length) probs.push('XXL modules limit Torso modules to the left side');
    return probs;
  }
  function slotName(c, id) {
    var sl = c.slots.filter(function (x) { return x.id === id; })[0];
    return sl ? sl.name : id;
  }
  function loadoutLabel(ch, load) {
    var c = CHASSIS[ch];
    if (!c) return '';
    var parts = c.slots.map(function (sl) {
      var names = (load[sl.id] || []).filter(function (id) { return MODULES[id]; }).map(function (id) { return MODULES[id].name; });
      return names.length ? sl.name + ': ' + names.join(' + ') : '';
    });
    if (tubeSize(load) && tubeLabel(load)) parts.push('Tube (no EP): ' + tubeLabel(load));
    return parts.filter(Boolean).join('; ');
  }

  function issues(s) {
    var list = [];
    if (!s.faction) { list.push({ level: 'info', text: 'Pick a faction to start your team.' }); return list; }
    var used = cpUsed(s);
    if (!modelCount(s)) list.push({ level: 'info', text: 'Add units in step 3.' });
    if (used > s.points) list.push({ level: 'error', text: 'Ground force is over by ' + (used - s.points) + ' ' + PL + '.' });
    unitsAvailable(s).filter(function (u) { return u.cct; }).forEach(function (u) {
      var q = qty(s, u.id), cap = cctCap(s, u);
      if (q > cap) list.push({ level: 'error', text: u.name + ': ' + (modeOf(s).cctAsAt ? modeOf(s).name : 'a ' + s.points + ' ' + PL + ' force') + ' allows ' + cap + '; you have ' + q + '.' });
      for (var i = 0; i < q; i++) {
        var load = loadoutFor(s, u.id, i);
        loadoutProblems(u.chassis, load, s.mode).forEach(function (p) { list.push({ level: 'error', text: u.name + (q > 1 ? ' ' + (i + 1) : '') + ': ' + p + '.' }); });
        var room = epPool(s) ? tubeSize(load) - (load.tube || []).length : 0;
        if (room > 0) list.push({ level: 'info', text: u.name + (q > 1 ? ' ' + (i + 1) : '') + ': choose ' + room + ' more Launch Tube ' + (room === 1 ? 'Munition.' : 'Munitions.') });
        if (!loadoutModules(load).length) list.push({ level: 'info', text: u.name + (q > 1 ? ' ' + (i + 1) : '') + ' has no modules yet.' });
      }
    });
    var ep = epPool(s);
    if (ep) {
      var e = epUsed(s);
      if (e > ep.limit) list.push({ level: 'error', text: ep.name + ' is over by ' + (e - ep.limit) + ' EP.' });
    }
    var lim = interventionLimit(s), n = pickedCount(s, 'intervention');
    if (n > lim) list.push({ level: 'error', text: 'Intervention: ' + n + ' picked, limit is ' + lim + '.' });
    else if (n < lim && modelCount(s)) list.push({ level: 'info', text: 'Pick ' + (lim - n) + ' more Intervention ' + (lim - n === 1 ? 'card' : 'cards') + ' for a full hand of ' + lim + '.' });
    return list;
  }

  // ---------- state ----------
  function blankState() {
    var m = D.modes[0];
    return { id: uid(), name: '', mode: m.id, points: m.defaultPoints, faction: null, units: {}, loadouts: {}, cards: {} };
  }

  function sanitize(raw) {
    var s = blankState();
    if (!isObj(raw)) return s;
    if (typeof raw.id === 'string') s.id = raw.id;
    if (typeof raw.name === 'string') s.name = raw.name.slice(0, 60);
    if (MODES[raw.mode]) s.mode = raw.mode;
    var p = parseInt(raw.points, 10);
    s.points = p > 0 && p <= 5000 ? p : modeOf(s).defaultPoints;
    if (FACTIONS[raw.faction]) s.faction = raw.faction;

    var allowed = {};
    unitsAvailable(s).forEach(function (u) { allowed[u.id] = true; });
    if (isObj(raw.units)) {
      Object.keys(raw.units).forEach(function (id) {
        var q = parseInt(raw.units[id], 10);
        if (allowed[id] && q > 0) s.units[id] = Math.min(q, 99);
      });
    }
    // CCT load-outs: keep one entry per CCT, only known modules.
    if (isObj(raw.loadouts)) {
      Object.keys(s.units).forEach(function (id) {
        var u = UNITS[id];
        if (!u || !u.cct || !Array.isArray(raw.loadouts[id])) return;
        s.loadouts[id] = [];
        for (var i = 0; i < s.units[id]; i++) {
          var src = isObj(raw.loadouts[id][i]) ? raw.loadouts[id][i] : {};
          var out = {};
          (CHASSIS[u.chassis] ? CHASSIS[u.chassis].slots : []).forEach(function (sl) {
            var ids = Array.isArray(src[sl.id]) ? src[sl.id] : [];
            ids = ids.filter(function (mid) { return MODULES[mid] && MODULES[mid].chassis === u.chassis && MODULES[mid].slots.indexOf(sl.id) !== -1; }).slice(0, 2);
            if (ids.length) out[sl.id] = ids;
          });
          if (modeOf(s).ep && tubeSize(out) && Array.isArray(src.tube)) {
            var allowedTube = index(tubeMunitions());
            var tube = src.tube.filter(function (cid) { return allowedTube[cid]; }).slice(0, tubeSize(out));
            if (tube.length) out.tube = tube;
          }
          s.loadouts[id].push(out);
        }
      });
    }
    if (isObj(raw.cards)) {
      Object.keys(raw.cards).forEach(function (id) {
        var c = CARDS[id];
        var q = parseInt(raw.cards[id], 10);
        if (c && q > 0 && cardAllowed(c, s)) s.cards[id] = Math.min(q, MAXC[c.type] || 1);
      });
    }
    return s;
  }

  var state = sanitize(storage.get(LS_CURRENT, null));
  var savedUi = storage.get(LS_UI, {}) || {};
  var ui = {
    cardTab: ['munition', 'emplacement'].indexOf(savedUi.cardTab) !== -1 ? savedUi.cardTab : 'intervention',
    starterFaction: 'all',
    starterMode: 'all',
    ruleBook: 'all',
    undo: null,
    pendingDelete: null
  };

  // ---------- rendering ----------
  function renderMode() {
    $('#mode-options').innerHTML = D.modes.map(function (m) {
      var on = m.id === state.mode;
      return '<button type="button" role="radio" class="mode-card" aria-checked="' + on + '" data-action="set-mode" data-id="' + esc(m.id) + '">' +
        '<span class="mode-name">' + esc(m.name) + '</span>' +
        '<span class="mode-blurb">' + esc(m.blurb || '') + '</span>' +
        '<span class="mode-sets">' + (m.ep ? esc(m.ep.limit + ' EP: ' + m.ep.name) : 'No Airspace Phase') + '</span>' +
        '</button>';
    }).join('');

    var m = modeOf(state);
    $('#points-label').textContent = 'Ground force CP';
    var isPreset = m.presets.some(function (p) { return p.points === state.points; });
    $('#points-options').innerHTML = m.presets.map(function (p) {
      return '<button type="button" role="radio" class="preset" aria-checked="' + (p.points === state.points) + '" data-action="set-points" data-value="' + p.points + '">' +
        '<span class="preset-pts mono">' + p.points + ' ' + PL + '</span><span class="preset-label">' + esc(p.label) + '</span></button>';
    }).join('');
    var ci = $('#custom-points');
    if (document.activeElement !== ci) ci.value = isPreset ? '' : state.points;

    var extras = [];
    if (m.ep) extras.push('<div class="fixed-dep"><span class="mono">' + m.ep.limit + '</span><span><b>' + esc(m.ep.name) + '</b> in EP. ' +
      (m.role === 'assault' ? 'Munitions only, drawn from reserve. Offensive Munitions can only be launched by the assaulting side.' :
        'Emplacements and Munitions. The defender cannot take Offensive Munitions.') + '</span></div>');
    else extras.push('<div class="fixed-dep"><span class="mono">0</span><span>No Munitions or Emplacements. Airspace Phases are skipped.</span></div>');
    $('#extras').innerHTML = extras.join('');
  }

  function renderFaction() {
    var blocs = [];
    D.factions.forEach(function (f) { if (blocs.indexOf(f.bloc) === -1) blocs.push(f.bloc); });
    $('#faction-options').innerHTML = blocs.map(function (b) {
      return '<div class="bloc"><div class="bloc-name">' + esc(b) + '</div><div class="bloc-grid">' +
        D.factions.filter(function (f) { return f.bloc === b; }).map(function (f) {
          var on = f.id === state.faction;
          return '<button type="button" role="radio" class="faction-card has-emblem' + (f.art ? ' has-art' : '') + tone(f.id) + '" aria-checked="' + on + '" data-action="set-faction" data-id="' + esc(f.id) + '">' +
            (f.art ? '<span class="faction-card-art" aria-hidden="true">' + artImg(f.art, '', '(max-width: 640px) 100vw, 420px', true) + '</span>' : '') +
            emblem(f.id, 'emblem-lg') +
            '<span class="faction-text"><span class="faction-name">' + esc(f.name) + '</span>' +
            '<span class="faction-sub">' + esc(f.subtitle || '') + '</span></span></button>';
        }).join('') + '</div></div>';
    }).join('');
  }

  function renderTeam() {
    var box = $('#unit-list');
    if (!state.faction) {
      $('#team-note').textContent = '';
      box.innerHTML = '<div class="empty">Choose a faction in step 2 to see its units.</div>';
      return;
    }
    var f = FACTIONS[state.faction];
    $('#team-note').textContent = f.note || '';
    var list = unitsAvailable(state);
    box.innerHTML = '<div class="unit-group"><h3>' + emblem(f.id, 'emblem-xs') + esc(f.name) + '</h3><div class="unit-rows">' +
      list.map(unitRow).join('') + '</div></div>';
  }

  function unitRow(u) {
    var q = qty(state, u.id);
    var rule = [];
    if (u.move) rule.push(u.move + '" move');
    var blocked = false;
    if (u.cct) {
      var cap = cctCap(state, u);
      rule.push(modeOf(state).cctAsAt ? cap + ' allowed in ' + modeOf(state).name : u.per.count + ' per ' + u.per.points + ' ' + PL + ' (' + cap + ' allowed now)');
      blocked = q >= cap;
    }
    var costHtml = u.cct ? '<span>No CP</span>' : '<span>' + u.cost + ' ' + PL + '</span>';
    var load = '';
    if (u.cct && q) {
      for (var i = 0; i < q; i++) load += loadoutHtml(u, i, q);
    }
    var thumbSrc = u.thumb || (u.portrait ? u.portrait.replace(/\.webp$/, '-head.webp') : '');
    var thumb = thumbSrc ? '<img class="unit-thumb" src="' + esc(thumbSrc) + '" alt="" loading="lazy" decoding="async">' :
      '<span class="unit-thumb unit-thumb-empty' + tone(u.faction) + '" aria-hidden="true">' + emblem(u.faction, 'emblem-sm') + '</span>';
    return '<div class="unit-row has-thumb' + (q ? ' in-team' : '') + '">' + thumb +
      '<div class="unit-main"><div class="unit-name">' + esc(u.name) + '</div>' +
      (u.notes ? '<div class="unit-notes">' + esc(u.notes) + '</div>' : '') +
      (rule.length ? '<div class="unit-rule">' + esc(rule.join(' · ')) + '</div>' : '') +
      '</div>' +
      '<div class="unit-cost">' + costHtml + '</div>' +
      '<div class="stepper" role="group" aria-label="' + esc(u.name) + ' quantity">' +
      '<button type="button" data-action="unit-dec" data-id="' + esc(u.id) + '" aria-label="Remove one ' + esc(u.name) + '"' + (q ? '' : ' disabled') + '>−</button>' +
      '<span class="qty">' + q + '</span>' +
      '<button type="button" data-action="unit-inc" data-id="' + esc(u.id) + '" aria-label="Add one ' + esc(u.name) + '"' + (blocked || q >= 99 ? ' disabled title="' + esc(blocked ? 'CCT limit reached' : 'Limit reached') + '"' : '') + '>+</button>' +
      '</div>' + load + '</div>';
  }

  function loadoutHtml(u, i, total) {
    var ch = CHASSIS[u.chassis];
    var load = loadoutFor(state, u.id, i);
    var mods = D.modules.filter(function (m) { return m.chassis === u.chassis; });
    var probs = loadoutProblems(u.chassis, load, state.mode);
    var canDouble = mods.some(function (m) { return m.extraBackpack; });
    var selects = ch.slots.map(function (sl) {
      var picks = (load[sl.id] || []).slice();
      // A chassis with an extra-backpack module (Up-Armor) always shows two backpack boxes.
      // The second box offers only that module until one is equipped, then any backpack module.
      var boxes = (sl.id === 'backpack' && (canDouble || picks.length > 1)) ? 2 : 1;
      var out = '';
      for (var k = 0; k < boxes; k++) {
        var cur = picks[k] || '';
        var others = picks.filter(function (_, n) { return n !== k; });
        var otherHasUp = others.some(function (id) { return MODULES[id] && MODULES[id].extraBackpack; });
        var options = mods.filter(function (m) {
          if (m.slots.indexOf(sl.id) === -1) return false;
          if (boxes < 2) return true;
          if (m.id === cur) return true;
          if (otherHasUp) return !m.extraBackpack;
          return k === 0 || !!m.extraBackpack;
        });
        var hasXxl = loadoutModules(load).some(function (x) { return x.m.xxl; });
        var emptyLabel = (k === 1 && !otherHasUp && !(cur && MODULES[cur] && MODULES[cur].extraBackpack)) ? 'Empty (needs Up-Armor)' : 'Empty';
        out += '<label class="slot-pick"><span class="slot-name">' + esc(sl.name) + (boxes > 1 ? ' ' + (k + 1) : '') + '</span>' +
          '<select data-loadout="' + esc(u.id) + '|' + i + '|' + esc(sl.id) + '|' + k + '" aria-label="' + esc(u.name + ' ' + (i + 1) + ' ' + sl.name + (boxes > 1 ? ' ' + (k + 1) : '')) + '">' +
          '<option value="">' + emptyLabel + '</option>' +
          options.map(function (m) {
            var why = '';
            if (m.id !== cur && bannedIn(m, state.mode)) why = 'not in this game type';
            else if (m.id !== cur && sl.id === 'torsoRight' && hasXxl) why = 'blocked by XXL';
            else if (m.id !== cur && m.xxl && (load.torsoRight || []).length) why = 'clear Torso right first';
            return '<option value="' + esc(m.id) + '"' + (m.id === cur ? ' selected' : '') + (why ? ' disabled' : '') + '>' + esc(m.name) + (m.move ? ' (' + (m.move > 0 ? '+' : '') + m.move + '")' : '') + (why ? ' - ' + why : '') + '</option>';
          }).join('') + '</select></label>';
      }
      return out;
    }).join('');
    var tubeHtml = '';
    for (var t = 0; epPool(state) && t < tubeSize(load); t++) {
      var held = (load.tube || [])[t] || '';
      tubeHtml += '<label class="slot-pick"><span class="slot-name">Launch Tube ' + (t + 1) + ' (no EP)</span>' +
        '<select data-loadout="' + esc(u.id) + '|' + i + '|tube|' + t + '" aria-label="' + esc(u.name + ' ' + (i + 1) + ' Launch Tube ' + (t + 1)) + '">' +
        '<option value="">Empty</option>' +
        tubeMunitions().map(function (c) { return '<option value="' + esc(c.id) + '"' + (c.id === held ? ' selected' : '') + '>' + esc(c.name) + '</option>'; }).join('') +
        '</select></label>';
    }
    var curMods = loadoutModules(load);
    return '<div class="unit-opts loadout"><div class="loadout-head"><b>' + esc(u.name) + (total > 1 ? ' ' + (i + 1) : '') + ' load-out</b>' +
      '<span class="mono">Move ' + loadoutMove(u.chassis, load) + '"</span></div>' +
      '<div class="slot-grid">' + selects + tubeHtml + '</div>' +
      (curMods.length ? '<ul class="mod-notes">' + curMods.map(function (x) { return '<li><b>' + esc(x.m.name) + '.</b> ' + esc(x.m.text) + '</li>'; }).join('') + '</ul>' : '') +
      (probs.length ? '<p class="mod-problem">' + esc(probs.join('. ')) + '.</p>' : '') +
      '</div>';
  }

  function visibleCardTabs() {
    var ep = epPool(state);
    return ['intervention', 'munition', 'emplacement'].filter(function (t) { return t === 'intervention' || (ep && ep.allow.indexOf(t) !== -1); });
  }

  function renderCards() {
    var tabs = visibleCardTabs();
    if (tabs.indexOf(ui.cardTab) === -1) ui.cardTab = 'intervention';
    ['intervention', 'munition', 'emplacement'].forEach(function (t) {
      var el = $('#tab-' + t);
      el.hidden = tabs.indexOf(t) === -1;
      el.setAttribute('aria-selected', String(ui.cardTab === t));
      $('#count-' + t).textContent = t === 'intervention' ? pickedCount(state, t) + '/' + interventionLimit(state) : String(pickedCount(state, t));
    });

    var type = ui.cardTab;
    var ep = epPool(state);
    var hint;
    if (type === 'intervention') {
      hint = 'Choose a hand of ' + interventionLimit(state) + ' unique Intervention cards. Keep your picks secret from your opponent.';
      if (modeOf(state).airspace === false) hint += ' Airspace cards are hidden because a Sublevel Clearance has no Airspace Phase.';
    } else {
      hint = (ep ? ep.name + ': ' + epUsed(state) + ' of ' + ep.limit + ' EP used. ' : '') +
        (type === 'munition'
          ? 'Munitions with Launch Tube carried in by units or a CCT do not count against your EP. Pick duplicates as you like.'
          : 'Emplacements sit outside the Target Area. Only Munitions in the Airspace can attack them.');
      if (ep && ep.noOffensive) hint += ' Strike and Flux Missiles are Offensive, so the defender cannot take them.';
    }
    $('#card-hint').textContent = hint;

    var list = D.cards.filter(function (c) {
      if (c.type !== type) return false;
      if (type === 'intervention') return cardAllowed(c, state);
      return ep && ep.allow.indexOf(type) !== -1;
    });
    $('#card-list').innerHTML = list.map(function (c) { return cardHtml(c); }).join('') || '<div class="empty">No cards for this game type.</div>';
  }

  function cardHtml(c) {
    var q = cardQty(state, c.id);
    var control;
    if (c.type === 'intervention') {
      var full = pickedCount(state, 'intervention') >= interventionLimit(state);
      control = '<button type="button" class="pick-btn" data-action="card-toggle" data-id="' + esc(c.id) + '" aria-pressed="' + (q > 0) + '"' + (!q && full ? ' disabled title="Hand is full"' : '') + '>' + (q ? 'Picked' : 'Pick') + '</button>';
    } else {
      var no = banned(c, state);
      control = '<div class="stepper small" role="group" aria-label="' + esc(c.name) + ' quantity">' +
        '<button type="button" data-action="card-dec" data-id="' + esc(c.id) + '" aria-label="Remove one ' + esc(c.name) + '"' + (q ? '' : ' disabled') + '>−</button>' +
        '<span class="qty">' + q + '</span>' +
        '<button type="button" data-action="card-inc" data-id="' + esc(c.id) + '" aria-label="Add one ' + esc(c.name) + '"' + (no || q >= (MAXC[c.type] || 1) ? ' disabled' : '') + '>+</button></div>';
    }
    var tag = c.type === 'intervention' ? ((c.roles || []).length ? c.roles[0] === 'assault' ? 'Assaulting force only' : 'Defending force only' : '') : (c.ep + ' EP' + (c.attrs && c.attrs.length ? ' · ' + c.attrs.join(', ') : ''));
    return '<div class="game-card' + (q ? ' picked' : '') + '">' +
      '<div class="card-type"><span>' + esc(CARD_TYPES[c.type] || c.type) + '</span><span>' + esc(c.type === 'intervention' ? '' : c.ep + ' EP') + '</span></div>' +
      '<div class="card-name">' + esc(c.name) + '</div>' +
      (c.notes ? '<div class="card-notes">' + esc(c.notes) + '</div>' : '') +
      '<div class="card-foot"><span class="count only">' + esc(c.type === 'intervention' ? tag : (c.attrs || []).join(' · ')) + '</span>' + control + '</div>' +
      '</div>';
  }

  function dtg(d) {
    var mon = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'][d.getUTCMonth()];
    function p(n) { return (n < 10 ? '0' : '') + n; }
    return p(d.getUTCDate()) + p(d.getUTCHours()) + p(d.getUTCMinutes()) + 'Z ' + mon + ' ' + String(d.getUTCFullYear()).slice(-2);
  }

  function forceLabel(s) {
    var f = FACTIONS[s.faction];
    return f ? f.name : 'No faction';
  }

  function meterHtml(name, used, limit, unit, minor) {
    var over = used > limit;
    var pct = Math.min(100, limit ? (used / limit) * 100 : 0);
    var left = limit - used;
    return '<div class="meter' + (over ? ' over' : '') + (minor ? ' minor' : '') + '">' +
      '<div class="meter-name">' + esc(name) + '</div>' +
      '<div class="meter-nums"><span class="mono big">' + used + '</span><span class="mono">/ ' + limit + ' ' + unit + '</span>' +
      '<span class="meter-left">' + (left >= 0 ? left + ' left' : Math.abs(left) + ' over') + '</span></div>' +
      '<div class="meter-track"><div class="meter-fill" style="width:' + pct + '%"></div></div></div>';
  }

  function renderSummary() {
    var m = modeOf(state);
    $('#h-summary').textContent = state.name || 'Untitled force';
    $('#sheet-meta').innerHTML = '<span class="sheet-emblems">' + (state.faction ? emblem(state.faction, 'emblem-sm') : '') + '</span><span>' + esc(m.name + ' · ' + forceLabel(state)) + '</span>';
    $('#dtg').textContent = dtg(new Date());

    var ep = epPool(state);
    $('#budgets').innerHTML = meterHtml('Ground force', cpUsed(state), state.points, PL, false) +
      (ep ? meterHtml(ep.name, epUsed(state), ep.limit, 'EP', true) : '');

    var iss = issues(state);
    $('#issues').innerHTML = iss.map(function (i) { return '<li class="issue ' + i.level + '">' + esc(i.text) + '</li>'; }).join('');

    var rows = cpRows(state);
    $('#sheet-units').innerHTML = '<h3 class="sheet-h">Team</h3><ul class="sheet-list">' +
      (rows.length ? rows.map(function (r) {
        return '<li><span class="q">' + r.q + '×</span><span class="n">' + esc(r.u.name) + '</span><span class="p">' + (r.u.cct ? '' : r.cost) + '</span></li>';
      }).join('') : '<li><span class="none">No units yet</span></li>') + '</ul>';

    var cctHtml = '';
    rows.filter(function (r) { return r.u.cct; }).forEach(function (r) {
      for (var i = 0; i < r.q; i++) {
        var load = loadoutFor(state, r.u.id, i);
        cctHtml += '<li><span class="q">' + (r.q > 1 ? (i + 1) : '1') + '</span><span class="n">' + esc(r.u.name) +
          '<span class="sub">' + esc(loadoutLabel(r.u.chassis, load) || 'No modules') + '</span></span><span class="p">' + loadoutMove(r.u.chassis, load) + '"</span></li>';
      }
    });
    $('#sheet-cct').innerHTML = cctHtml ? '<h3 class="sheet-h">CCT load-outs</h3><ul class="sheet-list">' + cctHtml + '</ul>' : '';

    var il = interventionLimit(state);
    var ic = pickedCards(state, 'intervention');
    $('#sheet-intervention').innerHTML = ic.length ? ic.map(function (r) {
      return '<li><span class="q">1×</span><span class="n">' + esc(r.c.name) + '</span><span class="p"></span></li>';
    }).join('') : '<li><span class="none">None picked (hand of ' + il + ')</span></li>';

    ['munition', 'emplacement'].forEach(function (t) {
      var picked = pickedCards(state, t);
      $('#sheet-' + t + '-wrap').hidden = !picked.length;
      $('#sheet-' + t).innerHTML = picked.map(function (r) {
        return '<li><span class="q">' + r.q + '×</span><span class="n">' + esc(r.c.name) + '</span><span class="p">' + (r.c.ep * r.q) + ' EP</span></li>';
      }).join('');
    });

    var errors = iss.filter(function (i) { return i.level === 'error'; }).length;
    var bar = $('#mobile-bar');
    bar.classList.toggle('over', errors > 0);
    $('#mb-used').textContent = cpUsed(state);
    $('#mb-limit').textContent = state.points;
    $('#mb-ep').textContent = ep ? ' · ' + epUsed(state) + '/' + ep.limit + ' EP' : '';
    $('#mb-status').textContent = errors ? plural(errors, 'problem') : plural(modelCount(state), 'model') + ' · ' + pickedCount(state, 'intervention') + ' Int';

    var nameInput = $('#roster-name');
    if (document.activeElement !== nameInput) nameInput.value = state.name;
  }

  function renderSaved() {
    var saved = storage.get(LS_SAVED, []) || [];
    $('#saved-count').textContent = saved.length ? String(saved.length) : '';
    var listEl = $('#saved-list');
    if (!saved.length) {
      listEl.innerHTML = '<li class="saved-empty">No saved forces yet. Press Save to keep the current one on this device.</li>';
      return;
    }
    listEl.innerHTML = saved.slice().sort(function (a, b) { return (b.savedAt || 0) - (a.savedAt || 0); }).map(function (r) {
      var s = sanitize(r.state);
      var when = r.savedAt ? new Date(r.savedAt).toLocaleString() : '';
      var confirming = ui.pendingDelete === s.id;
      return '<li><span class="saved-name">' + esc(s.name || 'Untitled force') + '</span>' +
        '<span class="saved-meta">' + esc(modeOf(s).name + ' · ' + forceLabel(s) + ' · ' + when) + '</span>' +
        '<button type="button" class="btn" data-action="load-saved" data-id="' + esc(s.id) + '">Open</button>' +
        '<button type="button" class="btn danger" data-action="delete-saved" data-id="' + esc(s.id) + '">' + (confirming ? 'Confirm delete' : 'Delete') + '</button></li>';
    }).join('');
  }

  function renderSwitch() {
    var a = $('#switch-game');
    var o = D.otherGame;
    if (!a || !o || !o.url) return;
    a.href = o.url;
    a.title = 'Open the ' + o.name + ' force builder';
    a.innerHTML = '<span class="sw-long">Switch to </span>' + esc(o.name);
    a.hidden = false;
    // Inside an embedded frame, open the other tool in the full window.
    if (EMBEDDED) a.target = '_top';
  }

  function renderFooter() {
    var links = [];
    links.push('<a href="mailto:skirmishgames.app@gmail.com">Contact: skirmishgames.app@gmail.com</a>');
    links.push('<a href="https://skirmishgames.app/" rel="noopener">More tools at skirmishgames.app</a>');
    links.push('<a href="https://buymeacoffee.com/skirmishgames" target="_blank" rel="noopener">Buy me a coffee</a>');
    links.push('Data version ' + esc(D.version || ''));
    $('#footer-links').innerHTML = links.join(' · ');
  }

  function render() {
    if (state.faction) document.documentElement.setAttribute('data-faction', state.faction);
    else document.documentElement.removeAttribute('data-faction');
    renderMode();
    renderFaction();
    renderTeam();
    renderCards();
    renderSummary();
    storage.set(LS_CURRENT, state);
    storage.set(LS_UI, { cardTab: ui.cardTab });
  }

  // ---------- views ----------
  var VIEWS = ['build', 'intro', 'starters', 'reference', 'rules', 'factions', 'about'];
  function setView(v, keepScroll) {
    if (VIEWS.indexOf(v) === -1) v = 'build';
    ui.view = v;
    VIEWS.forEach(function (id) {
      $('#view-' + id).hidden = id !== v;
      $('#nav-' + id).setAttribute('aria-selected', String(id === v));
    });
    document.body.setAttribute('data-view', v);
    if (v === 'intro') { renderIntro(); storage.set(LS_INTRO, true); }
    if (v === 'starters') renderStarters();
    if (v === 'reference') renderReference();
    if (v === 'rules') renderRulesIndex();
    if (v === 'factions') renderFactionRef();
    try { history.replaceState(null, '', location.pathname + location.search + (v === 'build' ? '' : '#' + v)); } catch (e) { /* ignore */ }
    if (!keepScroll) window.scrollTo(0, 0);
  }

  function highlight(text, q) {
    var safe = esc(text);
    if (!q) return safe;
    var i = text.toLowerCase().indexOf(q);
    if (i === -1) return safe;
    return esc(text.slice(0, i)) + '<mark>' + esc(text.slice(i, i + q.length)) + '</mark>' + esc(text.slice(i + q.length));
  }

  function renderReference() {
    var box = $('#ref-body');
    if (!R) { box.innerHTML = '<div class="empty">Reference data is missing (data/reference.js).</div>'; return; }
    var q = ($('#ref-search').value || '').trim().toLowerCase();
    var html = '';
    if (!q) {
      html += '<section class="ref-strip" aria-label="Turn sequence"><ol class="phase-seq">' +
        R.phases.map(function (p, i) { return '<li><span class="mono">' + (i < 4 ? i + 1 : '') + '</span>' + esc(p) + '</li>'; }).join('') +
        '</ol><div class="turn-limits">' + R.turnLimits.map(function (t) {
          return '<span class="turn-chip' + (t.mode === state.mode ? ' on' : '') + '">' + esc(t.label) + ' <b class="mono">' + t.turns + '</b> turns</span>';
        }).join('') + '</div></section>';
    }
    var shown = 0;
    html += '<div class="ref-grid">' + R.sections.map(function (sec) {
      var items = sec.items.filter(function (it) { return !q || (it.term + ' ' + it.text).toLowerCase().indexOf(q) !== -1; });
      var leadHit = sec.lead && (!q || sec.lead.toLowerCase().indexOf(q) !== -1 || sec.title.toLowerCase().indexOf(q) !== -1);
      if (q && !items.length && !leadHit) return '';
      shown += items.length + (leadHit ? 1 : 0);
      return '<section class="ref-card' + (sec.number ? ' phase' : '') + '" id="ref-' + esc(sec.id) + '">' +
        '<header><h2>' + (sec.number ? '<span class="phase-num">' + sec.number + '</span>' : '') + esc(sec.title) + '</h2>' +
        (sec.kicker ? '<span class="ref-kicker">' + esc(sec.kicker) + '</span>' : '') +
        (sec.pages ? '<span class="ref-pages">Core Book pp. ' + esc(sec.pages) + '</span>' : '') + '</header>' +
        (sec.lead && leadHit ? '<p class="ref-lead">' + highlight(sec.lead, q) + '</p>' : '') +
        (items.length ? '<dl>' + items.map(function (it) { return '<div><dt>' + highlight(it.term, q) + '</dt><dd>' + highlight(it.text, q) + '</dd></div>'; }).join('') + '</dl>' : '') +
        '</section>';
    }).join('') + '</div>';
    if (q && !shown) html = '<div class="empty">No rules mention "' + esc(q) + '".</div>';
    box.innerHTML = html;
  }

  // ---------- introduction ----------
  function renderIntro() {
    var box = $('#intro-body');
    if (!box) return;
    if (!IN || !IN.sections) { box.innerHTML = '<div class="empty">Introduction content is missing (data/intro.js).</div>'; return; }
    $('#intro-lead').textContent = IN.lead || '';

    function dl(items) {
      return '<dl>' + items.map(function (it) { return '<div><dt>' + esc(it.term) + '</dt><dd>' + esc(it.text) + '</dd></div>'; }).join('') + '</dl>';
    }
    function blocs() {
      var list = (R && R.blocs) || [];
      return '<div class="intro-blocs">' + list.map(function (b) {
        return '<div class="bloc-col"><h3>' + esc(b.name) + '</h3><ul class="intro-factions">' +
          b.factions.filter(function (fid) { return FACTIONS[fid]; }).map(function (fid) {
            var f = FACTIONS[fid];
            return '<li>' + emblem(fid, 'emblem-md') + '<div><b>' + esc(f.name) + '</b><span>' + esc((IN.factions && IN.factions[fid]) || f.tagline || '') + '</span></div></li>';
          }).join('') + '</ul><p>' + esc(b.note || '') + '</p></div>';
      }).join('') + '</div>';
    }

    var hero = '';
    var withArt = D.factions.filter(function (f) { return f.art; });
    if (withArt.length) {
      hero = '<figure class="hero-split">' + withArt.map(function (f, i) {
        return (i ? '<span class="hero-vs" aria-hidden="true">VS</span>' : '') +
          '<button type="button" class="hero-panel' + tone(f.id) + '" data-action="jump-faction" data-id="' + esc(f.id) + '">' +
          artImg(f.art, 'hero-img', '(max-width: 640px) 100vw, 620px', true) +
          '<span class="hero-label">' + emblem(f.id, 'emblem-sm') + '<span><b>' + esc(f.name) + '</b><small>' + esc(f.bloc || '') + '</small></span></span></button>';
      }).join('') + '<figcaption>' + esc(D.artCredit || '') + '</figcaption></figure>';
      if (D.videos && D.videos.length) hero += '<div class="video-links">' + D.videos.map(function (v) {
        return '<a class="video-link" href="' + esc(v.url) + '" target="_blank" rel="noopener"><span class="play" aria-hidden="true"></span><span><b>' + esc(v.title) + '</b><small>' + esc(v.sub) + '</small></span></a>';
      }).join('') + '</div>';
    }
    box.innerHTML = hero + '<div class="intro-stack">' + IN.sections.map(function (sec) {
      return '<section class="ref-card intro-card" id="intro-' + esc(sec.id) + '">' +
        '<header><h2>' + esc(sec.title) + '</h2>' + (sec.kicker ? '<span class="ref-kicker">' + esc(sec.kicker) + '</span>' : '') + '</header>' +
        (sec.paras || []).map(function (t) { return '<p class="intro-p">' + esc(t) + '</p>'; }).join('') +
        (D.pageArt && D.pageArt[sec.id] ? artFigure(D.pageArt[sec.id]) : '') +
        (sec.blocs ? blocs() : '') +
        (sec.items && sec.items.length ? dl(sec.items) : '') +
        (sec.steps && sec.steps.length ? '<ol class="intro-steps">' + sec.steps.map(function (st) {
          return '<li><div class="intro-step-body"><h3>' + esc(st.title) + '</h3><p>' + esc(st.text) + '</p>' + (st.items && st.items.length ? dl(st.items) : '') + '</div></li>';
        }).join('') + '</ol>' : '') +
        (sec.next && sec.next.length ? '<div class="intro-next">' + sec.next.map(function (n) {
          return '<button type="button" class="intro-link" data-action="set-view" data-id="' + esc(n.view) + '"><b>' + esc(n.label) + '</b><span>' + esc(n.text) + '</span></button>';
        }).join('') + '</div>' : '') +
        '</section>';
    }).join('') + '</div>';
  }

  // ---------- starter forces ----------
  function starterState(st) {
    var cards = {};
    (st.cards || []).forEach(function (id) { cards[id] = 1; });
    Object.keys(st.ep || {}).forEach(function (id) { cards[id] = st.ep[id]; });
    return sanitize({ name: st.name, mode: st.mode, points: st.points, faction: st.faction, units: st.units, loadouts: st.loadouts || {}, cards: cards });
  }

  function renderStarters() {
    var box = $('#starter-body');
    if (!box) return;
    if (!ST.length) { box.innerHTML = '<div class="empty">No starter forces yet (data/starters.js).</div>'; return; }
    var modeIds = D.modes.filter(function (m) { return ST.some(function (x) { return x.mode === m.id; }); });
    var banner = D.pageArt && D.pageArt.starters ? '<div class="page-banner">' + artImg(D.pageArt.starters, '', '(max-width: 1240px) 100vw, 1200px') + '</div>' : '';
    var chips = banner + '<div class="chips" role="group" aria-label="Filter by game type">' +
      '<button type="button" class="chip" aria-pressed="' + (ui.starterMode === 'all') + '" data-action="starter-mode" data-id="all">All game types</button>' +
      modeIds.map(function (m) {
        return '<button type="button" class="chip" aria-pressed="' + (ui.starterMode === m.id) + '" data-action="starter-mode" data-id="' + esc(m.id) + '">' + esc(m.name) + '</button>';
      }).join('') + '</div>' +
      '<div class="chips" role="group" aria-label="Filter by faction">' +
      '<button type="button" class="chip" aria-pressed="' + (ui.starterFaction === 'all') + '" data-action="starter-faction" data-id="all">All factions</button>' +
      D.factions.filter(function (f) { return ST.some(function (x) { return x.faction === f.id; }); }).map(function (f) {
        return '<button type="button" class="chip chip-emblem" aria-pressed="' + (ui.starterFaction === f.id) + '" data-action="starter-faction" data-id="' + esc(f.id) + '">' + emblem(f.id, 'emblem-xs') + esc(f.name) + '</button>';
      }).join('') + '</div>';

    var shown = ST.filter(function (x) { return (ui.starterFaction === 'all' || x.faction === ui.starterFaction) && (ui.starterMode === 'all' || x.mode === ui.starterMode); });
    var cards = shown.map(function (x) {
      var f = FACTIONS[x.faction];
      var st = starterState(x);
      var rows = cpRows(st);
      var cct = rows.filter(function (r) { return r.u.cct; });
      var cctLines = '';
      cct.forEach(function (r) {
        for (var i = 0; i < r.q; i++) cctLines += '<li><span class="n">' + esc(r.u.name) + (r.q > 1 ? ' ' + (i + 1) : '') + ': ' + esc(loadoutLabel(r.u.chassis, loadoutFor(st, r.u.id, i))) + '</span><span class="p mono">' + loadoutMove(r.u.chassis, loadoutFor(st, r.u.id, i)) + '"</span></li>';
      });
      var ep = epPool(st);
      var epRows = pickedCards(st, 'munition').concat(pickedCards(st, 'emplacement'));
      return '<article class="starter' + tone(x.faction) + '" id="s-' + esc(x.id) + '">' +
        '<header>' + emblem(x.faction, 'emblem-lg') +
        '<div><span class="bloc-name">' + esc(f.name) + '</span><h2>' + esc(x.name) + '</h2></div></header>' +
        '<div class="starter-tags"><span class="turn-chip on">' + esc(x.style || '') + '</span>' +
        '<span class="turn-chip">' + esc(MODES[x.mode].name) + '</span>' +
        '<span class="turn-chip"><b class="mono">' + cpUsed(st) + '</b> / ' + st.points + ' ' + PL + '</span>' +
        (ep ? '<span class="turn-chip"><b class="mono">' + epUsed(st) + '</b> / ' + ep.limit + ' EP</span>' : '') +
        '<span class="turn-chip"><b class="mono">' + modelCount(st) + '</b> models</span></div>' +
        '<p class="starter-blurb">' + esc(x.blurb) + '</p>' +
        '<div class="starter-cols"><div><h3>Units</h3><ul class="starter-list">' +
        rows.map(function (r) { return '<li><span class="q">' + r.q + '×</span><span class="n">' + esc(r.u.name) + '</span><span class="p mono">' + (r.u.cct ? '' : r.cost + ' ' + PL) + '</span></li>'; }).join('') +
        '</ul>' + (cctLines ? '<h3>CCT load-outs</h3><ul class="starter-list">' + cctLines + '</ul>' : '') + '</div>' +
        '<div><h3>Intervention hand</h3><ul class="starter-list">' +
        pickedCards(st, 'intervention').map(function (r) { return '<li><span class="n">' + esc(r.c.name) + '</span><span class="p">' + esc(r.c.notes || '') + '</span></li>'; }).join('') +
        '</ul>' + (epRows.length ? '<h3>' + esc(ep.name) + '</h3><ul class="starter-list">' + epRows.map(function (r) { return '<li><span class="q">' + r.q + '×</span><span class="n">' + esc(r.c.name) + '</span><span class="p mono">' + (r.c.ep * r.q) + ' EP</span></li>'; }).join('') + '</ul>' : '') +
        '</div></div>' +
        ((x.tips || []).length ? '<h3>Playing it</h3><ul class="starter-tips">' + x.tips.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' : '') +
        '<div class="starter-actions"><button type="button" class="btn primary" data-action="load-starter" data-id="' + esc(x.id) + '">Open in builder</button></div>' +
        '</article>';
    }).join('');

    box.innerHTML = chips + (shown.length ? '<div class="starter-grid">' + cards + '</div>' : '<div class="empty">No starter forces match that filter.</div>');
  }

  // ---------- rules index ----------
  function normKey(t) { return String(t || '').toLowerCase().replace(/[^a-z0-9+ ]+/g, ' ').replace(/\s+/g, ' ').trim(); }

  function renderRulesIndex() {
    var box = $('#rules-body');
    if (!box) return;
    if (!RI || !RI.entries || !RI.entries.length) { box.innerHTML = '<div class="empty">Rules index data is missing (data/rules-index.js).</div>'; return; }
    var q = normKey($('#rules-search').value);
    var words = q ? q.split(' ') : [];
    var books = {};
    RI.books.forEach(function (b) { books[b.id] = b; });

    $('#rules-books').innerHTML = RI.books.length > 1 ? [{ id: 'all', short: 'All books' }].concat(RI.books).map(function (b) {
      return '<button type="button" class="chip" aria-pressed="' + (ui.ruleBook === b.id) + '" data-action="rules-book" data-id="' + esc(b.id) + '">' + esc(b.id === 'all' ? b.short : b.name) + '</button>';
    }).join('') : '';

    var rows = RI.entries.map(function (e) {
      var refs = e.refs.filter(function (r) { return ui.ruleBook === 'all' || r.book === ui.ruleBook; });
      if (!refs.length) return null;
      var hay = normKey([e.term].concat(e.aliases || [], [e.note || '']).join(' '));
      var head = normKey([e.term].concat(e.aliases || []).join(' '));
      var ok = words.every(function (w) { return hay.indexOf(w) !== -1; });
      if (!ok) return null;
      var score = 0;
      if (words.length) {
        var t = normKey(e.term);
        score = t === q ? 0 : t.indexOf(q) === 0 ? 1 : head.indexOf(q) !== -1 ? 2 : words.every(function (w) { return head.indexOf(w) !== -1; }) ? 3 : 4;
      }
      return { e: e, refs: refs, score: score };
    }).filter(Boolean);

    rows.sort(function (a, b) { return a.score - b.score || a.e.term.localeCompare(b.e.term); });
    $('#rules-count').textContent = rows.length + ' of ' + RI.entries.length + ' keywords';
    if (!rows.length) { box.innerHTML = '<div class="empty">No keyword matches "' + esc($('#rules-search').value.trim()) + '". Try a shorter word.</div>'; return; }

    function rowHtml(r) {
      var e = r.e;
      return '<li class="ri-row"><div class="ri-main"><span class="ri-term">' + highlight(e.term, q) + '</span>' +
        (e.aliases && e.aliases.length ? '<span class="ri-alias">also: ' + esc(e.aliases.join(', ')) + '</span>' : '') +
        (e.note ? '<span class="ri-note">' + highlight(e.note, q) + '</span>' : '') + '</div>' +
        '<div class="ri-refs">' + r.refs.map(function (x) {
          var b = books[x.book];
          return '<span class="ri-ref ri-' + esc(x.book) + '" title="' + esc(b ? b.name : x.book) + '"><b>' + esc(b ? b.short : x.book) + '</b> p. ' + esc(x.pages) + '</span>';
        }).join('') + '</div></li>';
    }

    var html = '';
    if (words.length) {
      html = '<ul class="ri-list">' + rows.map(rowHtml).join('') + '</ul>';
    } else {
      var letter = '';
      rows.forEach(function (r) {
        var L = r.e.term.charAt(0).toUpperCase();
        if (L !== letter) { if (letter) html += '</ul>'; letter = L; html += '<h2 class="ri-letter" id="ri-' + esc(L) + '">' + esc(L) + '</h2><ul class="ri-list">'; }
        html += rowHtml(r);
      });
      html += '</ul>';
    }
    html += '<p class="ri-coverage">Indexed pages: ' + RI.books.filter(function (b) { return b.coverage; }).map(function (b) { return esc(b.short) + ' ' + esc(b.coverage.replace(/^Pages /, '')); }).join('. ') + '.</p>';
    box.innerHTML = html;
  }

  function moduleListHtml(ch) {
    var mods = D.modules.filter(function (m) { return m.chassis === ch.id; });
    if (!mods.length) return '';
    var slotLabel = function (m) { return m.slots.map(function (id) { return slotName(ch, id); }).join(' or '); };
    return '<h3 class="sheet-h">' + esc(ch.name) + ' modules</h3><dl class="ability-list">' + mods.map(function (m) {
      var mv = m.move ? ' (' + (m.move > 0 ? '+' : '') + m.move + '" move)' : ' (no move penalty)';
      return '<div><dt>' + esc(m.name) + '<span class="u-lim">' + esc(slotLabel(m) + mv) + '</span></dt><dd>' + esc(m.text) + '</dd></div>';
    }).join('') + '</dl>';
  }

  function renderFactionRef() {
    var box = $('#faction-body');
    var html = '';
    if (R && R.war) html += '<section class="war"><h2>The war</h2><p>' + esc(R.war) + '</p></section>';
    if (R && R.blocs) {
      html += '<section class="bloc-map" aria-label="Sides">' + R.blocs.map(function (b, i) {
        return (i ? '<div class="vs" aria-hidden="true">VS</div>' : '') +
          '<div class="bloc-col"><h2>' + esc(b.name) + '</h2><div class="bloc-row">' +
          b.factions.map(function (fid) {
            var f = FACTIONS[fid];
            return f ? '<a class="bloc-faction' + tone(fid) + '" href="#f-' + esc(fid) + '" data-action="jump-faction" data-id="' + esc(fid) + '">' + emblem(fid, 'emblem-md') + '<span>' + esc(f.name) + '</span></a>' : '';
          }).join('') + '</div><p>' + esc(b.note || '') + '</p></div>';
      }).join('') + '</section>';
    }
    if (R && R.restriction) html += '<aside class="restriction"><h2>' + esc(R.restriction.title) + '</h2><p>' + esc(R.restriction.text) + '</p></aside>';

    html += D.factions.map(function (f) {
      var units = D.units.filter(function (u) { return u.faction === f.id; });
      var ch = D.chassis.filter(function (c) { return c.faction === f.id; })[0];
      return '<article class="faction-ref' + tone(f.id) + '" id="f-' + esc(f.id) + '">' +
        (f.art ? '<div class="faction-banner">' + artImg(f.art, '', '(max-width: 1240px) 100vw, 1200px') + '</div>' : '') +
        '<header>'  + emblem(f.id, 'emblem-xl') + '<div><span class="bloc-name">' + esc(f.bloc || '') + '</span>' +
        '<h2>' + esc(f.name) + ' <span class="faction-sub">' + esc(f.subtitle || '') + '</span></h2>' +
        (f.tagline ? '<p class="tagline">' + esc(f.tagline) + '</p>' : '') + '</div></header>' +
        (f.lore ? '<p class="lore">' + esc(f.lore) + '</p>' : '') +
        (f.note ? '<div class="faction-facts"><p class="fact-note">' + esc(f.note) + '</p></div>' : '') +
        (units.some(function (u) { return u.portrait; }) ? '<div class="portrait-strip" role="list" aria-label="' + esc(f.name) + ' warfighters">' + units.filter(function (u) { return u.portrait; }).map(function (u) {
          return '<figure class="portrait" role="listitem"><img src="' + esc(u.portrait) + '" alt="' + esc(u.name) + ' card art" loading="lazy" decoding="async" width="360" height="600"><figcaption>' + esc(u.name) + ' · ' + (u.cost || 0) + ' ' + PL + '</figcaption></figure>';
        }).join('') + '</div><p class="art-credit">Unit art: Echelon Software.</p>' : '') +
        '<div class="unit-table-wrap"><table class="unit-table"><thead><tr><th>Unit</th><th>CP</th><th>Move</th><th class="lim-col">Role and abilities</th></tr></thead><tbody>' +
        units.map(function (u) {
          return '<tr><td>' + esc(u.name) + '<span class="u-lim">' + esc((u.abilities || []).map(function (a) { return a.name; }).join(' · ')) + '</span></td><td class="mono">' + (u.cct ? 'free' : u.cost) + '</td><td class="mono">' + (u.move ? u.move + '"' : '') + '</td><td class="lim-col">' + esc(u.notes || '') + ((u.abilities || []).length ? '<span class="u-abil">' + esc(u.abilities.map(function (a) { return a.name; }).join(' · ')) + '</span>' : '') + '</td></tr>';
        }).join('') + '</tbody></table></div>' +
        '<p class="book-pointer">Attack and save profiles and full ability rules are on the unit cards and in the Core Book.</p>' +
        (ch ? '<h3 class="sheet-h">' + esc(ch.name) + ' chassis</h3>' +
          '<div class="chassis-block' + (f.cctPhoto ? ' has-photo' : '') + '"><ul class="intro-steps-list">' + ch.stats.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' +
          (f.cctPhoto ? '<figure class="cct-photo">' + artImg(f.cctPhoto, '', '(max-width: 760px) 100vw, 480px') + '<figcaption>' + esc(f.cctPhoto.caption || '') + '. Photo: Echelon Software.</figcaption></figure>' : '') +
          '</div>' + moduleListHtml(ch) : '') +
        '<button type="button" class="btn primary" data-action="build-with" data-id="' + esc(f.id) + '">Build ' + (/^[aeiou]/i.test(f.name) ? 'an ' : 'a ') + esc(f.name) + ' force</button>' +
        '</article>';
    }).join('');
    box.innerHTML = html;
  }

  // ---------- toast and undo ----------
  var toastTimer = null;
  function toast(msg, undoState) {
    ui.undo = undoState || null;
    $('#toast-msg').textContent = msg;
    $('#toast-undo').hidden = !undoState;
    $('#toast').hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { $('#toast').hidden = true; ui.undo = null; }, undoState ? 7000 : 3500);
  }

  // ---------- force code / text ----------
  function b64encode(str) {
    var bytes = new TextEncoder().encode(str);
    var bin = '';
    for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function b64decode(s) {
    s = s.replace(/-/g, '+').replace(/_/g, '/');
    while (s.length % 4) s += '=';
    var bin = atob(s);
    var bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }
  function encodeRoster(s) {
    var compact = { v: 1, n: s.name, m: s.mode, p: s.points, f: s.faction, u: s.units, l: s.loadouts, c: s.cards };
    return CODE_PREFIX + b64encode(JSON.stringify(compact));
  }
  function decodeRoster(code) {
    code = String(code || '').trim();
    var m = code.match(/NP1\.([A-Za-z0-9_-]+)/);
    if (!m) throw new Error('That does not look like a force code. Codes start with NP1.');
    var o = JSON.parse(b64decode(m[1]));
    return sanitize({ name: o.n, mode: o.m, points: o.p, faction: o.f, units: o.u, loadouts: o.l, cards: o.c });
  }
  function rosterText(s) {
    var m = modeOf(s);
    var lines = [];
    lines.push((s.name || 'Untitled force').toUpperCase());
    lines.push(m.name + ' | ' + forceLabel(s));
    lines.push('Ground force: ' + cpUsed(s) + '/' + s.points + ' ' + PL);
    var ep = epPool(s);
    if (ep) lines.push(ep.name + ': ' + epUsed(s) + '/' + ep.limit + ' EP');
    lines.push('');
    lines.push('TEAM');
    var rows = cpRows(s);
    if (!rows.length) lines.push('  none');
    rows.forEach(function (r) { lines.push('  ' + r.q + 'x ' + r.u.name + (r.u.cct ? '' : ' [' + r.cost + ']')); });
    rows.filter(function (r) { return r.u.cct; }).forEach(function (r) {
      for (var i = 0; i < r.q; i++) lines.push('  ' + r.u.name + (r.q > 1 ? ' ' + (i + 1) : '') + ': ' + (loadoutLabel(r.u.chassis, loadoutFor(s, r.u.id, i)) || 'no modules') + ' (move ' + loadoutMove(r.u.chassis, loadoutFor(s, r.u.id, i)) + '")');
    });
    lines.push('');
    lines.push('INTERVENTION');
    var ic = pickedCards(s, 'intervention');
    if (!ic.length) lines.push('  none');
    ic.forEach(function (r) { lines.push('  ' + r.c.name); });
    ['munition', 'emplacement'].forEach(function (t) {
      var picked = pickedCards(s, t);
      if (!picked.length) return;
      lines.push('');
      lines.push(t === 'munition' ? 'MUNITIONS' : 'EMPLACEMENTS');
      picked.forEach(function (r) { lines.push('  ' + r.q + 'x ' + r.c.name + ' [' + (r.c.ep * r.q) + ' EP]'); });
    });
    return lines.join('\n');
  }

  function copy(text, okMsg) {
    function fallback() {
      var box = $('#import-box');
      var ta = $('#import-code');
      box.hidden = false;
      ta.value = text;
      ta.focus();
      ta.select();
      toast('Copy was blocked. The text is selected in the box below; copy it from there.');
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { toast(okMsg); }, fallback);
    } else fallback();
  }

  function replaceState(next, msg) {
    var prev = clone(state);
    state = next;
    render();
    toast(msg, prev);
  }

  // Re-run sanitize after a structural change and report what was dropped.
  function reshape(next, prev, why) {
    var before = modelCount(prev) + sum(Object.keys(prev.cards), function (id) { return prev.cards[id]; });
    state = sanitize(next);
    var after = modelCount(state) + sum(Object.keys(state.cards), function (id) { return state.cards[id]; });
    render();
    if (after < before) toast('Removed ' + plural(before - after, 'item') + ' ' + why + '.', prev);
  }

  // ---------- theme ----------
  var THEMES = ['auto', 'light', 'dark'];
  var THEME_ICONS = {
    auto: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/></svg>',
    light: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    dark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>'
  };
  var THEME_LABELS = { auto: 'Theme: match device', light: 'Theme: light', dark: 'Theme: dark' };
  function currentTheme() {
    var t = document.documentElement.getAttribute('data-theme');
    return t === 'light' || t === 'dark' ? t : 'auto';
  }
  function applyTheme(t) {
    if (t === 'auto') document.documentElement.removeAttribute('data-theme');
    else document.documentElement.setAttribute('data-theme', t);
    try { window.localStorage.setItem(LS_THEME, t); } catch (e) { /* ignore */ }
    var btn = $('#theme-btn');
    btn.innerHTML = THEME_ICONS[t];
    btn.setAttribute('aria-label', THEME_LABELS[t]);
    btn.title = THEME_LABELS[t];
  }

  // ---------- actions ----------
  function bumpUnit(unitId, delta) {
    var v = (state.units[unitId] || 0) + delta;
    if (v > 0) state.units[unitId] = v; else delete state.units[unitId];
    var u = UNITS[unitId];
    if (u && u.cct) {
      var arr = state.loadouts[unitId] || [];
      while (arr.length < (state.units[unitId] || 0)) arr.push({});
      arr.length = state.units[unitId] || 0;
      if (arr.length) state.loadouts[unitId] = arr; else delete state.loadouts[unitId];
    }
  }

  var actions = {
    'set-mode': function (id) {
      if (!MODES[id] || id === state.mode) return;
      var prev = clone(state);
      var next = clone(state);
      var m = MODES[id];
      next.mode = id;
      var wasPreset = MODES[prev.mode].presets.some(function (p) { return p.points === prev.points; });
      if (wasPreset || !m.presets.some(function (p) { return p.points === next.points; })) next.points = m.defaultPoints;
      reshape(next, prev, 'not available in ' + m.name);
    },
    'set-points': function (_, el) {
      var v = parseInt(el.getAttribute('data-value'), 10);
      if (v > 0) { state.points = v; render(); }
    },
    'set-faction': function (id) {
      if (!FACTIONS[id] || id === state.faction) return;
      var prev = clone(state);
      var next = clone(state);
      next.faction = id;
      reshape(next, prev, 'that ' + FACTIONS[id].name + ' cannot field');
    },
    'unit-inc': function (id) {
      var u = UNITS[id];
      if (!u) return;
      if (u.cct && qty(state, id) >= cctCap(state, u)) return;
      bumpUnit(id, 1);
      render();
    },
    'unit-dec': function (id) {
      if (!qty(state, id)) return;
      bumpUnit(id, -1);
      render();
    },
    'card-inc': function (id) {
      var c = CARDS[id];
      if (!c || !epAllowed(c, state)) return;
      var q = cardQty(state, id);
      if (q >= (MAXC[c.type] || 1)) return;
      state.cards[id] = q + 1;
      render();
    },
    'card-dec': function (id) {
      var q = cardQty(state, id);
      if (!q) return;
      if (q === 1) delete state.cards[id]; else state.cards[id] = q - 1;
      render();
    },
    'card-tab': function (id) { ui.cardTab = id; render(); },
    'set-view': function (id) { setView(id); },
    'jump-faction': function (id, el, e) {
      if (e) e.preventDefault();
      if (ui.view !== 'factions') setView('factions');
      var t = document.getElementById('f-' + id);
      if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
    'rules-book': function (id) { ui.ruleBook = id; renderRulesIndex(); },
    'starter-faction': function (id) { ui.starterFaction = id; renderStarters(); },
    'starter-mode': function (id) { ui.starterMode = id; renderStarters(); },
    'load-starter': function (id) {
      var x = ST.filter(function (z) { return z.id === id; })[0];
      if (!x) return;
      replaceState(starterState(x), 'Opened "' + x.name + '". Change anything you like.');
      setView('build');
    },
    'build-with': function (id) {
      setView('build');
      if (id !== state.faction) actions['set-faction'](id);
      var t = $('#step-faction');
      if (t) t.scrollIntoView({ block: 'start' });
    },
    'card-toggle': function (id) {
      var c = CARDS[id];
      if (!c || c.type !== 'intervention') return;
      if (state.cards[id]) delete state.cards[id];
      else {
        if (pickedCount(state, 'intervention') >= interventionLimit(state)) return;
        state.cards[id] = 1;
      }
      render();
    },
    'new-roster': function () {
      var next = blankState();
      next.mode = state.mode;
      next.points = state.points;
      replaceState(next, 'Started a new force.');
    },
    'save-roster': function () {
      var saved = storage.get(LS_SAVED, []) || [];
      var i = saved.findIndex(function (r) { return r.state && r.state.id === state.id; });
      var entry = { savedAt: Date.now(), state: clone(state) };
      if (i === -1) saved.push(entry); else saved[i] = entry;
      if (storage.set(LS_SAVED, saved)) toast('Saved "' + (state.name || 'Untitled force') + '" on this device.');
      else toast('This browser blocked saving. Use Copy force code to keep it.');
      renderSaved();
    },
    'toggle-saved': function (_, el) {
      var p = $('#saved-panel');
      p.hidden = !p.hidden;
      el.setAttribute('aria-expanded', String(!p.hidden));
      ui.pendingDelete = null;
      renderSaved();
    },
    'load-saved': function (id) {
      var saved = storage.get(LS_SAVED, []) || [];
      var r = saved.filter(function (x) { return x.state && x.state.id === id; })[0];
      if (!r) return;
      $('#saved-panel').hidden = true;
      replaceState(sanitize(r.state), 'Opened "' + (r.state.name || 'Untitled force') + '".');
    },
    'delete-saved': function (id) {
      if (ui.pendingDelete !== id) { ui.pendingDelete = id; renderSaved(); return; }
      var saved = (storage.get(LS_SAVED, []) || []).filter(function (x) { return !(x.state && x.state.id === id); });
      storage.set(LS_SAVED, saved);
      ui.pendingDelete = null;
      renderSaved();
      toast('Deleted.');
    },
    'copy-text': function () { copy(rosterText(state), 'Force copied as text.'); },
    'copy-code': function () { copy(encodeRoster(state), 'Force code copied. Paste it into NearPresent Force Builder to load it.'); },
    'toggle-import': function () {
      var box = $('#import-box');
      box.hidden = !box.hidden;
      if (!box.hidden) { $('#import-code').value = ''; $('#import-code').focus(); }
    },
    'load-code': function () {
      try {
        var next = decodeRoster($('#import-code').value);
        next.id = uid();
        $('#import-box').hidden = true;
        replaceState(next, 'Loaded "' + (next.name || 'Untitled force') + '".');
      } catch (e) {
        toast(e && e.message && e.message.indexOf('NP1') !== -1 ? e.message : 'That code could not be read. Check you copied all of it.');
      }
    },
    'share-link': function () {
      copy(location.href.split('#')[0] + '#' + encodeRoster(state), 'Share link copied.');
    },
    'export-json': function () {
      var blob = new Blob([JSON.stringify({ app: 'nearpresent-force-builder', dataVersion: D.version, force: state }, null, 2)], { type: 'application/json' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = (state.name || 'nearpresent-force').replace(/[^\w\- ]+/g, '').trim().replace(/\s+/g, '-').toLowerCase() + '.json';
      document.body.appendChild(a);
      a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 0);
    },
    'print': function () { window.print(); },
    'cycle-theme': function () {
      var next = THEMES[(THEMES.indexOf(currentTheme()) + 1) % THEMES.length];
      applyTheme(next);
      toast(THEME_LABELS[next] + '.');
    },
    'jump-summary': function () { $('#summary').scrollIntoView({ behavior: 'smooth', block: 'start' }); },
    'to-top': function () { window.scrollTo({ top: 0, behavior: 'smooth' }); },
    'undo': function () {
      if (!ui.undo) return;
      state = ui.undo;
      ui.undo = null;
      $('#toast').hidden = true;
      render();
    }
  };

  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-action]');
    if (!el || el.disabled) return;
    var fn = actions[el.getAttribute('data-action')];
    if (fn) fn(el.getAttribute('data-id'), el, e);
  });

  // CCT module selects.
  document.addEventListener('change', function (e) {
    var t = e.target;
    if (!t.matches || !t.matches('[data-loadout]')) return;
    var p = t.getAttribute('data-loadout').split('|');
    var unitId = p[0], i = parseInt(p[1], 10), slot = p[2], k = parseInt(p[3], 10);
    var arr = (state.loadouts[unitId] = state.loadouts[unitId] || []);
    while (arr.length <= i) arr.push({});
    var cur = (arr[i][slot] || []).slice();
    if (t.value) cur[k] = t.value; else cur.splice(k, 1);
    cur = cur.filter(Boolean);
    if (cur.length) arr[i][slot] = cur; else delete arr[i][slot];
    if (!tubeSize(arr[i])) delete arr[i].tube;
    render();
  });

  $('#roster-name').addEventListener('input', function (e) {
    state.name = e.target.value.slice(0, 60);
    renderSummary();
    storage.set(LS_CURRENT, state);
  });

  $('#custom-points').addEventListener('change', function (e) {
    var v = parseInt(e.target.value, 10);
    if (v > 0 && v <= 5000) { state.points = v; render(); }
    else if (e.target.value !== '') { toast('Enter a points limit between 5 and 5000.'); e.target.value = ''; }
  });

  $('#import-file').addEventListener('change', function (e) {
    var file = e.target.files && e.target.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var o = JSON.parse(reader.result);
        var next = sanitize(o.force || o.roster || o);
        next.id = uid();
        replaceState(next, 'Imported "' + (next.name || 'Untitled force') + '".');
      } catch (err) {
        toast('That file is not a NearPresent Force Builder export.');
      }
      e.target.value = '';
    };
    reader.readAsText(file);
  });

  // Hide features the embedded preview frame cannot use.
  if (EMBEDDED) {
    Array.prototype.forEach.call(document.querySelectorAll('[data-standalone]'), function (el) { el.hidden = true; });
  }

  // Load a force from a share link (#NP1.xxxx).
  if (location.hash.indexOf('NP1.') !== -1) {
    try {
      var fromLink = decodeRoster(decodeURIComponent(location.hash.slice(1)));
      fromLink.id = uid();
      var prev = clone(state);
      state = fromLink;
      setTimeout(function () { toast('Loaded a shared force.', prev); }, 0);
    } catch (e) { /* ignore a bad link */ }
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* ignore */ }
  }

  applyTheme(currentTheme());
  $('#ref-search').addEventListener('input', renderReference);
  $('#rules-search').addEventListener('input', renderRulesIndex);
  var startView = (location.hash || '').replace('#', '');
  if (VIEWS.indexOf(startView) === -1) startView = (IN && !storage.get(LS_INTRO, false) && !modelCount(state)) ? 'intro' : 'build';
  setView(startView, true);
  window.addEventListener('hashchange', function () {
    var h = (location.hash || '').replace('#', '');
    if (VIEWS.indexOf(h) !== -1 && h !== ui.view) setView(h);
  });
  renderSwitch();
  renderFooter();
  renderSaved();
  render();

  var topBtn = $('#to-top');
  function syncTop() { topBtn.hidden = window.scrollY < 900; }
  window.addEventListener('scroll', syncTop, { passive: true });
  syncTop();

  // Small API for tests and the console.
  window.NearPresent = {
    getState: function () { return clone(state); },
    setState: function (raw) { state = sanitize(raw); render(); },
    encode: function () { return encodeRoster(state); },
    decode: decodeRoster,
    text: function () { return rosterText(state); },
    issues: function () { return issues(state); },
    budgets: function () { return { cp: cpUsed(state), cpLimit: state.points, ep: epPool(state) ? epUsed(state) : null, epLimit: epPool(state) ? epPool(state).limit : null }; },
    starter: function (id) { var x = ST.filter(function (z) { return z.id === id; })[0]; return x ? starterState(x) : null; }
  };
})();
