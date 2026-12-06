import { describe, expect, it } from 'vitest';
import * as Inv from '../src/engine/inventory';
import { BOTH_HANDS } from '../src/engine/types';

const give = (inv: ReturnType<typeof Inv.emptyInventory>, ...ids: string[]) => ids.reduce((i, id) => Inv.addItem(i, id, false).inv, inv);

describe('inventory slots', () => {
  it('a naked hero has only two hands', () => {
    const inv = Inv.emptyInventory();
    expect(Inv.slotList(inv).length).toBe(2);
  });

  it('jeans add 4 pockets, a jacket adds 4 more, a backpack 10 more', () => {
    let inv = give(Inv.emptyInventory(), 'jeans');
    expect(Inv.capacity(inv).total).toBe(6);
    inv = give(inv, 'jacket');
    expect(Inv.capacity(inv).total).toBe(10);
    inv = give(inv, 'backpack');
    expect(Inv.capacity(inv).total).toBe(20);
  });

  it('small things go to pockets before hands', () => {
    const inv = give(Inv.emptyInventory(), 'jeans', 'keys');
    expect(inv.slots['legs.0']).toBe('keys');
    expect(inv.slots['hand.0']).toBeNull();
  });

  it('a medium item does not fit a pocket and goes to hands', () => {
    const inv = give(Inv.emptyInventory(), 'jeans', 'book');
    expect(inv.slots['hand.0']).toBe('book');
  });

  it('a guitar takes both hands', () => {
    const inv = give(Inv.emptyInventory(), 'guitar');
    expect(inv.slots['hand.0']).toBe('guitar');
    expect(inv.slots['hand.1']).toBe(BOTH_HANDS);
    const r = Inv.addItem(inv, 'book', false);
    expect(r.placed.where).toBe('lost');
  });

  it('without space and without a home, items are lost; with a home they go to the stash', () => {
    const full = give(Inv.emptyInventory(), 'book', 'book');
    expect(Inv.addItem(full, 'phone', false).placed.where).toBe('lost');
    expect(Inv.addItem(full, 'phone', true).placed.where).toBe('stash');
  });

  it('taking off jeans spills the pockets into free hands, the rest is lost', () => {
    const inv = give(Inv.emptyInventory(), 'jeans', 'keys', 'phone', 'wallet', 'ring');
    const r = Inv.unequip(inv, 'legs', false);
    expect(Inv.carried(r.inv).length).toBe(2);
    // 4 pocket items + the jeans, only 2 hands
    expect(r.lost.length).toBe(3);
  });

  it('moving and swapping items respects sizes', () => {
    let inv = give(Inv.emptyInventory(), 'jeans', 'keys', 'book');
    const bad = Inv.moveItem(inv, 'hand.0', 'legs.1');
    expect(bad.ok).toBe(false);
    const ok = Inv.moveItem(inv, 'legs.0', 'hand.1');
    expect(ok.ok).toBe(true);
    inv = ok.inv;
    expect(inv.slots['hand.1']).toBe('keys');
  });

  it('prison confiscates everything and returns legal items on release', () => {
    const inv = give(Inv.emptyInventory(), 'jeans', 'jacket', 'phone', 'knife', 'keys');
    const jailed = Inv.confiscate(inv);
    expect(jailed.worn.legs).toBe('prison_uniform');
    expect(Inv.capacity(jailed).total).toBe(4);
    expect(Inv.carried(jailed)).toEqual([]);
    const out = Inv.release(jailed);
    expect(out.worn.outer).toBe('jacket');
    expect(Inv.carried(out)).toContain('phone');
    expect(Inv.carried(out)).not.toContain('knife');
  });

  it('equip swaps clothing and keeps pocket contents', () => {
    let inv = give(Inv.emptyInventory(), 'shorts', 'keys');
    inv = Inv.addItem(inv, 'jeans', true).inv; // shorts are worn, jeans go to hands
    expect(inv.slots['hand.0']).toBe('jeans');
    const r = Inv.equip(inv, 'jeans', true);
    expect(r.ok).toBe(true);
    expect(r.inv.worn.legs).toBe('jeans');
    expect(Inv.owns(r.inv, 'keys')).toBe(true);
    expect(Inv.owns(r.inv, 'shorts')).toBe(true);
  });
});
