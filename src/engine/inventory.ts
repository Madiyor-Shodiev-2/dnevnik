import { item } from '../content/items';
import { BOTH_HANDS, InventoryState, WEAR_SLOTS, WearSlot } from './types';

/**
 * Slot-based inventory.
 * - Two hands are always there (max size 3 each; a size-4 item takes both).
 * - Every worn piece of clothing adds its own slots (jeans +4 pockets, jacket +4, backpack +10 ...).
 * - Taking off clothing spills what was in its pockets: into free hands, else home stash, else it is lost.
 */

export const HAND_SLOTS = ['hand.0', 'hand.1'] as const;
const HAND_MAX = 3;

export interface SlotInfo {
  id: string;
  maxSize: number;
  /** 'hands' or the wear slot that provides it */
  source: 'hands' | WearSlot;
  itemId: string | null;
}

export function emptyInventory(): InventoryState {
  return { worn: {}, slots: { 'hand.0': null, 'hand.1': null }, stash: [], confiscated: null };
}

const clone = (inv: InventoryState): InventoryState => JSON.parse(JSON.stringify(inv));

/** All slots that exist right now, in display order: hands first, then by clothing. */
export function slotList(inv: InventoryState): SlotInfo[] {
  const out: SlotInfo[] = HAND_SLOTS.map((id) => ({ id, maxSize: HAND_MAX, source: 'hands' as const, itemId: inv.slots[id] ?? null }));
  for (const ws of WEAR_SLOTS) {
    const worn = inv.worn[ws];
    if (!worn) continue;
    const p = item(worn).provides;
    if (!p) continue;
    for (let i = 0; i < p.count; i++) {
      const id = `${ws}.${i}`;
      out.push({ id, maxSize: p.maxSize, source: ws, itemId: inv.slots[id] ?? null });
    }
  }
  return out;
}

export function capacity(inv: InventoryState): { used: number; total: number } {
  const s = slotList(inv);
  return { used: s.filter((x) => x.itemId).length, total: s.length };
}

/** Items the hero carries (hands + pockets + bags), not counting clothes worn or the home stash. */
export function carried(inv: InventoryState): string[] {
  return slotList(inv)
    .map((s) => s.itemId)
    .filter((x): x is string => !!x && x !== BOTH_HANDS);
}

/** On the hero: carried or worn. */
export function hasOnHero(inv: InventoryState, itemId: string): boolean {
  return carried(inv).includes(itemId) || Object.values(inv.worn).includes(itemId);
}

export function owns(inv: InventoryState, itemId: string): boolean {
  return hasOnHero(inv, itemId) || inv.stash.includes(itemId);
}

function fits(inv: InventoryState, itemId: string, slot: SlotInfo): boolean {
  const size = item(itemId).size;
  if (slot.itemId) return false;
  if (slot.source === 'hands') {
    if (size === 4) return slot.id === 'hand.0' && !inv.slots['hand.1'];
    return size <= HAND_MAX;
  }
  return size <= slot.maxSize;
}

export function canPlace(inv: InventoryState, itemId: string, slotId: string): boolean {
  const slot = slotList(inv).find((s) => s.id === slotId);
  return !!slot && fits(inv, itemId, slot);
}

function put(inv: InventoryState, itemId: string, slotId: string) {
  inv.slots[slotId] = itemId;
  if (slotId === 'hand.0' && item(itemId).size === 4) inv.slots['hand.1'] = BOTH_HANDS;
}

function free(inv: InventoryState, slotId: string) {
  const it = inv.slots[slotId];
  inv.slots[slotId] = null;
  if (slotId === 'hand.0' && it && it !== BOTH_HANDS && item(it).size === 4) inv.slots['hand.1'] = null;
}

/**
 * Best free slot: the tightest container that fits (a key goes to a pocket, not the backpack),
 * hands only as a last resort.
 */
export function bestSlot(inv: InventoryState, itemId: string): string | null {
  const candidates = slotList(inv).filter((s) => fits(inv, itemId, s));
  if (!candidates.length) return null;
  candidates.sort((a, b) => {
    const ha = a.source === 'hands' ? 1 : 0;
    const hb = b.source === 'hands' ? 1 : 0;
    return ha - hb || a.maxSize - b.maxSize;
  });
  return candidates[0].id;
}

export type Placement = { where: 'slot'; slot: string } | { where: 'worn'; slot: WearSlot } | { where: 'stash' } | { where: 'lost' };

/**
 * Give the hero an item. Clothing is put on if that body slot is free.
 * Otherwise: best slot -> home stash (if hasHome) -> lost.
 */
export function addItem(inv0: InventoryState, itemId: string, hasHome: boolean): { inv: InventoryState; placed: Placement } {
  const inv = clone(inv0);
  const def = item(itemId);
  if (def.wear && !inv.worn[def.wear] && !inv.confiscated) {
    inv.worn[def.wear] = itemId;
    return { inv, placed: { where: 'worn', slot: def.wear } };
  }
  const slot = bestSlot(inv, itemId);
  if (slot) {
    put(inv, itemId, slot);
    return { inv, placed: { where: 'slot', slot } };
  }
  if (hasHome) {
    inv.stash.push(itemId);
    return { inv, placed: { where: 'stash' } };
  }
  return { inv, placed: { where: 'lost' } };
}

/** Remove one copy of an item from wherever it is (slots first, then worn, then stash). */
export function removeItem(inv0: InventoryState, itemId: string, hasHome = false): { inv: InventoryState; removed: boolean } {
  let inv = clone(inv0);
  const slot = slotList(inv).find((s) => s.itemId === itemId);
  if (slot) {
    free(inv, slot.id);
    return { inv, removed: true };
  }
  const ws = (Object.keys(inv.worn) as WearSlot[]).find((k) => inv.worn[k] === itemId);
  if (ws) {
    inv = unequip(inv, ws, hasHome, { dropGarment: true }).inv;
    return { inv, removed: true };
  }
  const i = inv.stash.indexOf(itemId);
  if (i >= 0) {
    inv.stash.splice(i, 1);
    return { inv, removed: true };
  }
  return { inv, removed: false };
}

/**
 * Take off clothing. Everything in its pockets spills: free hands -> stash -> lost.
 * The garment itself goes to the stash/hands unless dropGarment.
 */
export function unequip(
  inv0: InventoryState,
  ws: WearSlot,
  hasHome: boolean,
  opts: { dropGarment?: boolean } = {},
): { inv: InventoryState; lost: string[] } {
  const inv = clone(inv0);
  const garment = inv.worn[ws];
  const lost: string[] = [];
  if (!garment) return { inv, lost };
  const spilled: string[] = [];
  for (const key of Object.keys(inv.slots)) {
    if (key.startsWith(ws + '.')) {
      const it = inv.slots[key];
      if (it) spilled.push(it);
      delete inv.slots[key];
    }
  }
  delete inv.worn[ws];
  const toPlace = opts.dropGarment ? spilled : [...spilled, garment];
  for (const it of toPlace) {
    // Do not re-wear the garment that was just taken off.
    const slot = bestSlot(inv, it);
    if (slot) put(inv, it, slot);
    else if (hasHome) inv.stash.push(it);
    else lost.push(it);
  }
  return { inv, lost };
}

/** Put on a piece of clothing the hero carries or keeps at home. Swaps with what is worn there. */
export function equip(inv0: InventoryState, itemId: string, hasHome: boolean): { inv: InventoryState; lost: string[]; ok: boolean } {
  const def = item(itemId);
  if (!def.wear || inv0.confiscated) return { inv: inv0, lost: [], ok: false };
  let inv = clone(inv0);
  // take it out of where it is
  const slot = slotList(inv).find((s) => s.itemId === itemId);
  if (slot) free(inv, slot.id);
  else {
    const i = inv.stash.indexOf(itemId);
    if (i < 0) return { inv: inv0, lost: [], ok: false };
    inv.stash.splice(i, 1);
  }
  let lost: string[] = [];
  if (inv.worn[def.wear]) {
    const r = unequip(inv, def.wear, hasHome);
    inv = r.inv;
    lost = r.lost;
  }
  inv.worn[def.wear] = itemId;
  return { inv, lost, ok: true };
}

/** Move an item between two slots; swaps if the target is taken and both fit. */
export function moveItem(inv0: InventoryState, from: string, to: string): { inv: InventoryState; ok: boolean } {
  if (from === to) return { inv: inv0, ok: false };
  const inv = clone(inv0);
  const a = inv.slots[from];
  if (!a || a === BOTH_HANDS) return { inv: inv0, ok: false };
  const b = inv.slots[to] && inv.slots[to] !== BOTH_HANDS ? inv.slots[to]! : null;
  free(inv, from);
  if (b) free(inv, to);
  if (!canPlace(inv, a, to) || (b && !canPlace(inv, b, from))) return { inv: inv0, ok: false };
  put(inv, a, to);
  if (b) put(inv, b, from);
  return { inv, ok: true };
}

/** Move a carried item to the home stash, or back. */
export function toStash(inv0: InventoryState, slotId: string): InventoryState {
  const inv = clone(inv0);
  const it = inv.slots[slotId];
  if (!it || it === BOTH_HANDS) return inv0;
  free(inv, slotId);
  inv.stash.push(it);
  return inv;
}

export function fromStash(inv0: InventoryState, index: number): { inv: InventoryState; ok: boolean } {
  const it = inv0.stash[index];
  if (!it) return { inv: inv0, ok: false };
  const inv = clone(inv0);
  inv.stash.splice(index, 1);
  const def = item(it);
  if (def.wear && !inv.worn[def.wear]) {
    inv.worn[def.wear] = it;
    return { inv, ok: true };
  }
  const slot = bestSlot(inv, it);
  if (!slot) return { inv: inv0, ok: false };
  put(inv, it, slot);
  return { inv, ok: true };
}

/** Illegal items the hero carries (what a police search would find). */
export function contraband(inv: InventoryState): string[] {
  return carried(inv).filter((id) => item(id).illegal);
}

/** Prison gate: everything is taken and stored; the hero gets a uniform with 2 small pockets. */
export function confiscate(inv0: InventoryState): InventoryState {
  if (inv0.confiscated) return inv0;
  const inv = clone(inv0);
  const keep: Record<string, string | null> = {};
  for (const [k, v] of Object.entries(inv.slots)) {
    // Illegal items are not returned.
    keep[k] = v && v !== BOTH_HANDS && item(v).illegal ? null : v;
    if (keep[k] === BOTH_HANDS && keep['hand.0'] === null) keep[k] = null;
  }
  return {
    worn: { legs: 'prison_uniform' },
    slots: { 'hand.0': null, 'hand.1': null },
    stash: inv.stash,
    confiscated: { worn: inv.worn, slots: keep },
  };
}

/** Release: prison things are dropped, personal things come back. */
export function release(inv0: InventoryState): InventoryState {
  if (!inv0.confiscated) return inv0;
  return { worn: inv0.confiscated.worn, slots: inv0.confiscated.slots, stash: inv0.stash, confiscated: null };
}
