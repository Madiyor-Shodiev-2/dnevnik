import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { item } from '../../content/items';
import * as Inv from '../../engine/inventory';
import { BOTH_HANDS, LifeState, WearSlot, WEAR_SLOTS } from '../../engine/types';
import { Header, PaperButton } from '../components';
import { itemName, useT } from '../i18n';
import { C, hand, serif } from '../theme';

export function InventoryScreen({ life, onChange, onBack }: { life: LifeState; onChange: (l: LifeState) => void; onBack: () => void }) {
  const { t, lang } = useT();
  const [sel, setSel] = useState<string | null>(null);
  const inv = life.inv;
  const slots = Inv.slotList(inv);
  const cap = Inv.capacity(inv);
  const update = (next: typeof inv) => onChange({ ...life, inv: next });
  const locked = !!inv.confiscated;

  const tapSlot = (id: string, itemId: string | null) => {
    if (itemId === BOTH_HANDS) return;
    if (sel && sel !== id) {
      const r = Inv.moveItem(inv, sel, id);
      if (r.ok) update(r.inv);
      setSel(null);
    } else setSel(itemId ? (sel === id ? null : id) : null);
  };

  const groups: { key: 'hands' | WearSlot; garment?: string }[] = [{ key: 'hands' }, ...WEAR_SLOTS.filter((w) => inv.worn[w]).map((w) => ({ key: w, garment: inv.worn[w] }))];
  const selItem = sel ? inv.slots[sel] : null;

  return (
    <View style={{ flex: 1 }}>
      <Header title={`${t('inventory')} · ${t('slots', cap)}`} onBack={onBack} backLabel={t('back')} />
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        {groups.map((gr) => {
          const its = slots.filter((s) => s.source === gr.key);
          return (
            <View key={gr.key} style={st.group}>
              <View style={st.groupHead}>
                <Text style={st.groupTitle}>
                  {gr.garment ? `${item(gr.garment).icon} ${itemName(gr.garment, lang)}` : `✋ ${t('hands')}`}
                  {gr.key !== 'hands' && its.length ? `  ·  ${t(`slotNames_${gr.key}` as any)}` : ''}
                </Text>
                {gr.garment && !locked && (
                  <Pressable onPress={() => update(Inv.unequip(inv, gr.key as WearSlot, life.hasHome).inv)}>
                    <Text style={st.action}>{t('takeOff')}</Text>
                  </Pressable>
                )}
              </View>
              <View style={st.grid}>
                {its.map((s) => (
                  <Pressable key={s.id} onPress={() => tapSlot(s.id, s.itemId)} style={[st.slot, sel === s.id && st.slotSel, s.itemId === BOTH_HANDS && { opacity: 0.4 }]}>
                    {s.itemId && s.itemId !== BOTH_HANDS ? (
                      <>
                        <Text style={st.icon}>{item(s.itemId).icon}</Text>
                        <Text style={st.itemName} numberOfLines={2}>{itemName(s.itemId, lang)}</Text>
                      </>
                    ) : (
                      <Text style={st.empty}>{s.itemId === BOTH_HANDS ? '⇠' : `≤${s.maxSize}`}</Text>
                    )}
                  </Pressable>
                ))}
              </View>
            </View>
          );
        })}

        {selItem && selItem !== BOTH_HANDS && (
          <View style={st.selBox}>
            <Text style={st.hint}>{t('move')}</Text>
            {item(selItem).wear && !locked && (
              <PaperButton label={t('wear')} onPress={() => { const r = Inv.equip(inv, selItem, life.hasHome); if (r.ok) update(r.inv); setSel(null); }} />
            )}
            {life.hasHome && !locked && <PaperButton kind="ghost" label={t('toStash')} onPress={() => { update(Inv.toStash(inv, sel!)); setSel(null); }} />}
          </View>
        )}

        <View style={st.group}>
          <Text style={st.groupTitle}>🏠 {t('stash')}</Text>
          {!life.hasHome && <Text style={st.hint}>{t('noHome')}</Text>}
          {life.hasHome && !locked &&
            inv.stash.map((id, i) => (
              <View key={i} style={st.stashRow}>
                <Text style={st.stashItem}>{item(id).icon}  {itemName(id, lang)}</Text>
                <Pressable onPress={() => { const r = Inv.fromStash(inv, i); if (r.ok) update(r.inv); }}>
                  <Text style={st.action}>{t('fromStash')}</Text>
                </Pressable>
              </View>
            ))}
        </View>
      </ScrollView>
    </View>
  );
}

const st = StyleSheet.create({
  group: { marginBottom: 18 },
  groupHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  groupTitle: { fontFamily: hand, fontSize: 19, color: C.ink, marginBottom: 8 },
  action: { fontFamily: serif, fontSize: 14, color: C.accent },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  slot: { width: 76, height: 76, margin: 4, borderRadius: 10, borderWidth: 1, borderColor: C.line, backgroundColor: '#FBF6EA', alignItems: 'center', justifyContent: 'center', padding: 4 },
  slotSel: { borderColor: C.accent, borderWidth: 2 },
  icon: { fontSize: 26 },
  itemName: { fontFamily: serif, fontSize: 10, color: C.inkSoft, textAlign: 'center' },
  empty: { fontFamily: serif, fontSize: 11, color: C.line },
  selBox: { marginBottom: 18 },
  hint: { fontFamily: serif, fontStyle: 'italic', fontSize: 13, color: C.inkSoft, marginBottom: 6 },
  stashRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6, borderBottomWidth: 1, borderBottomColor: C.line },
  stashItem: { fontFamily: serif, fontSize: 15, color: C.ink },
});
