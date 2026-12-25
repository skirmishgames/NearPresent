#!/usr/bin/env node
// Checks data/*.js for broken references, duplicate ids and starter forces that break the rules.
// Usage: node tools/validate-data.mjs
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import vm from 'node:vm';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
function load(file, key) {
  const p = join(root, 'data', file);
  if (!existsSync(p)) return null;
  const sandbox = { window: {} };
  vm.runInNewContext(readFileSync(p, 'utf8'), sandbox, { filename: 'data/' + file });
  return sandbox.window[key] || null;
}

const D = load('data.js', 'NEARPRESENT_DATA');
if (!D) {
  console.error('data/data.js did not set window.NEARPRESENT_DATA');
  process.exit(1);
}

const errors = [];
const warnings = [];
const err = (m) => errors.push(m);
const warn = (m) => warnings.push(m);
const isInt = (n, min = 0) => Number.isInteger(n) && n >= min;

function ids(list, label) {
  const seen = new Set();
  for (const x of list || []) {
    if (!x.id || typeof x.id !== 'string') err(`${label}: an entry has no id (${JSON.stringify(x).slice(0, 60)})`);
    else if (seen.has(x.id)) err(`${label}: duplicate id "${x.id}"`);
    else if (!/^[a-z0-9-]+$/.test(x.id)) err(`${label}: id "${x.id}" should be lowercase letters, numbers and hyphens`);
    seen.add(x.id);
    if (!x.name) err(`${label} "${x.id}": missing name`);
  }
  return seen;
}

const sets = ids(D.sets, 'sets');
ids(D.modes, 'modes');
const factions = ids(D.factions, 'factions');
const units = ids(D.units, 'units');
const cards = ids(D.cards, 'cards');
const chassis = ids(D.chassis, 'chassis');
const modules = ids(D.modules, 'modules');
const cardTypes = ['intervention', 'munition', 'emplacement'];

for (const m of D.modes || []) {
  if (!Array.isArray(m.presets) || !m.presets.length) err(`mode "${m.id}": presets must be a non-empty array`);
  for (const p of m.presets || []) if (!isInt(p.points, 1)) err(`mode "${m.id}": preset points must be positive whole numbers`);
  if (!(m.presets || []).some((p) => p.points === m.defaultPoints)) err(`mode "${m.id}": defaultPoints ${m.defaultPoints} is not one of its presets`);
  if (!['assault', 'defense', 'both'].includes(m.role)) err(`mode "${m.id}": role must be assault, defense or both`);
  if (!isInt(m.interventionLimit, 1)) err(`mode "${m.id}": interventionLimit must be a whole number`);
  if (m.ep) {
    if (!isInt(m.ep.limit, 1)) err(`mode "${m.id}": ep.limit must be a whole number`);
    for (const t of m.ep.allow || []) if (!cardTypes.includes(t) || t === 'intervention') err(`mode "${m.id}": ep.allow has bad type "${t}"`);
  }
}

for (const f of D.factions || []) {
  if (f.emblem && !existsSync(join(root, f.emblem))) err(`faction "${f.id}": emblem file "${f.emblem}" not found`);
  if (!f.emblem) warn(`faction "${f.id}" has no emblem`);
}

for (const c of D.chassis || []) {
  if (!factions.has(c.faction)) err(`chassis "${c.id}": unknown faction "${c.faction}"`);
  if (!isInt(c.move, 1)) err(`chassis "${c.id}": move must be a whole number`);
  if (!Array.isArray(c.slots) || !c.slots.length) err(`chassis "${c.id}": needs slots`);
}

for (const m of D.modules || []) {
  const ch = (D.chassis || []).find((c) => c.id === m.chassis);
  if (!ch) { err(`module "${m.id}": unknown chassis "${m.chassis}"`); continue; }
  const slotIds = new Set(ch.slots.map((s) => s.id));
  for (const s of m.slots || []) if (!slotIds.has(s)) err(`module "${m.id}": ${ch.name} has no slot "${s}"`);
  if (m.move != null && !Number.isInteger(m.move)) err(`module "${m.id}": move must be a whole number`);
}

for (const u of D.units || []) {
  if (u.attack || u.save || (u.abilities || []).some((a) => a.text)) err(`unit "${u.id}": attack, save and ability text stay off the site`);
  if (!factions.has(u.faction)) err(`unit "${u.id}": unknown faction "${u.faction}"`);
  if (!sets.has(u.set)) err(`unit "${u.id}": unknown set "${u.set}"`);
  if (!isInt(u.cost)) err(`unit "${u.id}": cost must be a whole number`);
  if (u.move != null && typeof u.move !== 'number') err(`unit "${u.id}": move must be a number`);
  if (u.cct) {
    if (!chassis.has(u.chassis)) err(`unit "${u.id}": unknown chassis "${u.chassis}"`);
    if (!u.per || !isInt(u.per.points, 1) || !isInt(u.per.count, 1)) err(`unit "${u.id}": a CCT needs per: { points, count }`);
  } else {
    if (u.cost === 0) warn(`unit "${u.id}": costs 0 CP but is not a CCT`);
  }
}

for (const c of D.cards || []) {
  if (!cardTypes.includes(c.type)) err(`card "${c.id}": type must be one of ${cardTypes.join(', ')}`);
  if (!sets.has(c.set)) err(`card "${c.id}": unknown set "${c.set}"`);
  if (c.type !== 'intervention' && !isInt(c.ep, 1)) err(`card "${c.id}": a ${c.type} needs a whole-number ep cost`);
  if (c.attrs != null && !Array.isArray(c.attrs)) err(`card "${c.id}": attrs must be an array`);
  if (c.notes && c.notes.length > 100) warn(`card "${c.id}": notes are long. Keep them to a one-line hint.`);
  if (c.text || c.stats) err(`card "${c.id}": full card text and stats stay off the site`);
  for (const r of c.roles || []) if (!['assault', 'defense'].includes(r)) err(`card "${c.id}": bad role "${r}"`);
}
for (const t of cardTypes) if (!isInt((D.maxCopies || {})[t], 1)) err(`maxCopies.${t} must be a whole number`);

// ---- starter forces ----
const S = load('starters.js', 'NEARPRESENT_STARTERS');
if (S) {
  const unitById = new Map(D.units.map((u) => [u.id, u]));
  const cardById = new Map(D.cards.map((c) => [c.id, c]));
  const modById = new Map(D.modules.map((m) => [m.id, m]));
  const seen = new Set();
  for (const x of S) {
    const tag = `starter "${x.id}"`;
    if (!/^[a-z0-9-]+$/.test(x.id || '')) err(`${tag}: bad id`);
    if (seen.has(x.id)) err(`${tag}: duplicate id`);
    seen.add(x.id);
    const mode = (D.modes || []).find((m) => m.id === x.mode);
    const fac = (D.factions || []).find((f) => f.id === x.faction);
    if (!mode) { err(`${tag}: unknown mode "${x.mode}"`); continue; }
    if (!fac) { err(`${tag}: unknown faction "${x.faction}"`); continue; }
    if (!x.name || !x.blurb) err(`${tag}: needs a name and a blurb`);
    if (!mode.presets.some((p) => p.points === x.points)) warn(`${tag}: ${x.points} CP is not a preset for ${mode.name}`);

    let total = 0;
    for (const [id, q] of Object.entries(x.units || {})) {
      const u = unitById.get(id);
      if (!u) { err(`${tag}: unknown unit "${id}"`); continue; }
      if (u.faction !== x.faction) err(`${tag}: ${u.name} is not ${fac.name}`);
      if (!isInt(q, 1)) err(`${tag}: bad quantity for ${id}`);
      total += u.cost * q;
      if (u.cct) {
        const cap = u.per.count * Math.floor((mode.cctAsAt || x.points) / u.per.points);
        if (q > cap) err(`${tag}: ${u.name} x${q} is over the cap of ${cap} at ${x.points} CP`);
        const loads = (x.loadouts || {})[id] || [];
        if (loads.length !== q) err(`${tag}: ${u.name} needs ${q} load-out(s), has ${loads.length}`);
        const ch = D.chassis.find((c) => c.id === u.chassis);
        for (const load of loads) {
          const hasUp = Object.values(load).flat().some((mid) => modById.get(mid)?.extraBackpack);
          for (const [slot, list] of Object.entries(load)) {
            if (slot === 'tube') {
              const size = Math.max(0, ...Object.values(load).flat().map((mid) => modById.get(mid)?.tube || 0));
              if (!mode.ep) err(`${tag}: ${mode.name} has no Airspace, so no Launch Tube Munitions`);
              if (list.length > size) err(`${tag}: Launch Tube holds ${size} Munition(s) at most`);
              for (const cid of list) if (!(cardById.get(cid)?.attrs || []).includes('Launch Tube')) err(`${tag}: "${cid}" is not a Launch Tube Munition`);
              continue;
            }
            if (!ch.slots.some((s) => s.id === slot)) err(`${tag}: ${ch.name} has no slot "${slot}"`);
            const cap2 = slot === 'backpack' && hasUp ? 2 : 1;
            if (list.length > cap2) err(`${tag}: ${slot} holds ${cap2} module(s) at most`);
            for (const mid of list) {
              const mod = modById.get(mid);
              if (!mod) { err(`${tag}: unknown module "${mid}"`); continue; }
              if (mod.chassis !== u.chassis) err(`${tag}: ${mod.name} does not fit ${ch.name}`);
              else if ((mod.notIn || []).includes(x.mode)) err(`${tag}: ${mod.name} cannot be used in ${mode.name}`);
              else if (!mod.slots.includes(slot)) err(`${tag}: ${mod.name} cannot go in ${slot}`);
            }
          }
        }
      }
    }
    if (total > x.points) err(`${tag}: ground force is ${total} CP, over its ${x.points} CP limit`);
    if (total < x.points - 20) warn(`${tag}: uses only ${total} of ${x.points} CP`);

    const hand = x.cards || [];
    if (hand.length !== mode.interventionLimit) err(`${tag}: needs ${mode.interventionLimit} Intervention cards, has ${hand.length}`);
    if (new Set(hand).size !== hand.length) err(`${tag}: repeats an Intervention card`);
    for (const id of hand) {
      const c = cardById.get(id);
      if (!c) { err(`${tag}: unknown card "${id}"`); continue; }
      if (c.type !== 'intervention') err(`${tag}: "${id}" is not an Intervention card`);
      if (c.roles && mode.role !== 'both' && !c.roles.includes(mode.role)) err(`${tag}: "${id}" is not allowed for ${mode.role}`);
      if (c.airspace && mode.airspace === false) err(`${tag}: "${id}" is an Airspace card but ${mode.name} has no Airspace Phase`);
    }

    let ep = 0;
    for (const [id, q] of Object.entries(x.ep || {})) {
      const c = cardById.get(id);
      if (!c) { err(`${tag}: unknown EP card "${id}"`); continue; }
      if (!mode.ep) { err(`${tag}: ${mode.name} has no EP pool`); break; }
      if (!mode.ep.allow.includes(c.type)) err(`${tag}: ${mode.name} cannot take ${c.type} cards ("${id}")`);
      if (mode.ep.noOffensive && (c.attrs || []).includes('Offensive')) err(`${tag}: "${id}" is Offensive and the defender cannot take it`);
      if (!isInt(q, 1) || q > D.maxCopies[c.type]) err(`${tag}: bad quantity for "${id}"`);
      ep += c.ep * q;
    }
    if (mode.ep) {
      if (ep > mode.ep.limit) err(`${tag}: ${ep} EP is over the ${mode.ep.limit} EP limit`);
      if (ep < mode.ep.limit - 40) warn(`${tag}: uses only ${ep} of ${mode.ep.limit} EP`);
    }
  }
  for (const f of D.factions || []) for (const m of D.modes || []) if (!S.some((x) => x.faction === f.id && x.mode === m.id)) warn(`no starter force for ${f.name} / ${m.name}`);
  console.log(`${S.length} starter forces checked.`);
}

// ---- rules index ----
const R = load('rules-index.js', 'NEARPRESENT_RULES_INDEX');
if (R) {
  if (!Array.isArray(R.books) || !Array.isArray(R.entries)) err('rules index: needs books and entries');
  else {
    const bookIds = new Set(R.books.map((b) => b.id));
    const seen = new Set();
    const pageOk = /^\d+(-\d+)?(, \d+(-\d+)?)*$/;
    for (const e of R.entries) {
      const tag = `rules index "${e.term}"`;
      if (!e.term) { err('rules index: an entry has no term'); continue; }
      const key = e.term.toLowerCase();
      if (seen.has(key)) err(`${tag}: duplicate term`);
      seen.add(key);
      if (!Array.isArray(e.refs) || !e.refs.length) err(`${tag}: no refs`);
      for (const r of e.refs || []) {
        if (!bookIds.has(r.book)) err(`${tag}: unknown book "${r.book}"`);
        if (typeof r.pages !== 'string' || !pageOk.test(r.pages)) err(`${tag}: pages "${r.pages}" should look like "36" or "30-31, 38"`);
        else for (const m of r.pages.matchAll(/(\d+)-(\d+)/g)) if (+m[2] <= +m[1]) err(`${tag}: range "${m[0]}" runs backwards`);
      }
    }
    console.log(`${R.entries.length} rules index entries checked.`);
  }
} else warn('data/rules-index.js missing');

// ---- introduction ----
const I = load('intro.js', 'NEARPRESENT_INTRO');
if (I) {
  if (!Array.isArray(I.sections)) err('intro: needs sections');
  else {
    const seenIds = new Set();
    const views = ['build', 'intro', 'starters', 'reference', 'rules', 'factions'];
    const defs = (list, tag) => { for (const it of list || []) if (!it.term || !it.text) err(`intro ${tag}: every item needs a term and text`); };
    for (const sec of I.sections) {
      const tag = `"${sec.id || sec.title}"`;
      if (!sec.id || !sec.title) err(`intro: a section needs an id and a title (${tag})`);
      if (seenIds.has(sec.id)) err(`intro ${tag}: duplicate id`);
      seenIds.add(sec.id);
      defs(sec.items, tag);
      for (const st of sec.steps || []) { if (!st.title || !st.text) err(`intro ${tag}: every step needs a title and text`); defs(st.items, tag); }
      for (const n of sec.next || []) if (!views.includes(n.view) || !n.label) err(`intro ${tag}: bad link "${n.view}"`);
    }
    for (const fid of Object.keys(I.factions || {})) if (!factions.has(fid)) err(`intro: unknown faction "${fid}"`);
    for (const f of D.factions || []) if (!(I.factions || {})[f.id]) warn(`intro: no one-line summary for ${f.name}`);
    console.log(`${I.sections.length} introduction sections checked.`);
  }
}

// ---- reference ----
const REF = load('reference.js', 'NEARPRESENT_REFERENCE');
if (REF) {
  const seenIds = new Set();
  for (const s of REF.sections || []) {
    if (!s.id || !s.title) err('reference: a section needs an id and a title');
    if (seenIds.has(s.id)) err(`reference "${s.id}": duplicate id`);
    seenIds.add(s.id);
    for (const it of s.items || []) if (!it.term || !it.text) err(`reference "${s.id}": every item needs a term and text`);
  }
  for (const t of REF.turnLimits || []) if (!(D.modes || []).some((m) => m.id === t.mode)) err(`reference: turnLimits has unknown mode "${t.mode}"`);
  for (const b of REF.blocs || []) for (const f of b.factions || []) if (!factions.has(f)) err(`reference: bloc "${b.name}" has unknown faction "${f}"`);
  console.log(`${(REF.sections || []).length} reference sections checked.`);
}

for (const w of warnings) console.log('warn  ' + w);
for (const e of errors) console.log('ERROR ' + e);
const byType = (t) => (D.cards || []).filter((c) => c.type === t).length;
console.log(`\n${D.units.length} units, ${D.modules.length} modules, ${byType('intervention')} Intervention, ${byType('munition')} Munition and ${byType('emplacement')} Emplacement cards.`);
if (errors.length) {
  console.log(`${errors.length} error(s).`);
  process.exit(1);
}
console.log('Data OK.');
