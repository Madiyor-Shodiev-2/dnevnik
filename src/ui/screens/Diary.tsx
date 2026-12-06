import React, { useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { CAREERS } from '../../content/careers';
import { g } from '../../engine/endings';
import { capacity } from '../../engine/inventory';
import { choiceAvailable, currentEvent, hasItem, inPrison } from '../../engine/life';
import { LifeState, STAT_KEYS } from '../../engine/types';
import { fmt } from '../../i18n/lang';
import { FadeIn, Header, PaperButton, StatBar } from '../components';
import { itemName, renderEntry, useT } from '../i18n';
import { C, hand, serif } from '../theme';

interface Props {
  life: LifeState;
  onChoose: (index: number) => void;
  onNext: () => void;
  onInventory: () => void;
  onMenu: () => void;
}

export function DiaryScreen({ life, onChoose, onNext, onInventory, onMenu }: Props) {
  const { t, lang } = useT();
  const scroll = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const [showStats, setShowStats] = useState(false);
  const ev = currentEvent(life);
  const pages = life.diary.slice(-12);
  const cap = capacity(life.inv);

  useEffect(() => {
    const id = setTimeout(() => scroll.current?.scrollToEnd({ animated: true }), 60);
    return () => clearTimeout(id);
  }, [life.age, life.pending.length, life.diary[life.diary.length - 1]?.entries.length]);

  const job = inPrison(life)
    ? t('prison', { left: life.prison.yearsLeft })
    : life.career
      ? g(CAREERS[life.career].name, lang, life.gender)
      : life.flags.student
        ? t('student')
        : life.flags.retired
          ? t('retired')
          : t('jobless');

  return (
    <View style={{ flex: 1 }}>
      <Header
        title={`${life.name} · ${t('ageShort', { age: life.age })}`}
        onBack={onMenu}
        backLabel="☰"
        right={
          <Pressable onPress={onInventory} hitSlop={10}>
            <Text style={st.bag}>🎒 {cap.used}/{cap.total}</Text>
          </Pressable>
        }
      />
      <Pressable onPress={() => setShowStats((x) => !x)} style={st.statsBox}>
        <View style={st.statsRow}>
          <Text style={st.meta}>💵 ${life.money.toLocaleString('en-US')}</Text>
          <Text style={st.meta}>💼 {job}</Text>
          <Text style={st.meta}>{showStats ? '▴' : '▾'}</Text>
        </View>
        {showStats && (
          <View style={{ marginTop: 8 }}>
            {STAT_KEYS.map((k) => (
              <StatBar key={k} k={k} label={t(`stats_${k}` as any)} value={life.stats[k]} />
            ))}
            <Text style={st.meta}>
              ⭐ {t('fame')}: {life.fame}
              {life.rel.partner ? `   ❤️ ${life.rel.married ? t('married') : t('partner')}: ${life.rel.partner.name}` : ''}
              {life.rel.children.length ? `   👶 ${t('children')}: ${life.rel.children.length}` : ''}
            </Text>
          </View>
        )}
      </Pressable>

      <ScrollView ref={scroll} style={{ flex: 1 }} contentContainerStyle={st.pages}>
        {pages.map((p) => (
          <View key={p.age} style={st.page}>
            <Text style={st.ageTitle}>{t('age', { age: p.age })}</Text>
            {p.entries.map((e, i) => {
              const r = renderEntry(e, lang, life.gender);
              return (
                <FadeIn key={i} delay={i * 80}>
                  {r.event && <Text style={st.event}>{r.event}</Text>}
                  {r.choice && <Text style={st.choice}>— {r.choice}</Text>}
                  {r.outcome && <Text style={st.outcome}>{r.outcome}</Text>}
                  {r.line && <Text style={st.line}>{r.line}</Text>}
                </FadeIn>
              );
            })}
          </View>
        ))}
      </ScrollView>

      <View style={st.bottom}>
        {ev ? (
          <FadeIn key={ev.id + life.age}>
            <Text style={st.question}>{fmt(g(ev.text, lang, life.gender), { partner: life.rel.partner?.name ?? '', child: life.rel.children.at(-1)?.name ?? '', name: life.name })}</Text>
            {(ev.choices ?? []).map((c, i) => {
              const ok = choiceAvailable(c, life);
              // Choices that need an item are shown greyed out, so the inventory matters.
              if (!ok && !(c.item && (!c.req || c.req(life)) && !hasItem(life, c.item))) return null;
              const label = fmt(g(c.text, lang, life.gender), { partner: life.rel.partner?.name ?? '' });
              return <PaperButton key={i} kind="choice" disabled={!ok} label={ok ? label : `${label}  (${t('needs')}: ${itemName(c.item!, lang)})`} onPress={() => onChoose(i)} />;
            })}
          </FadeIn>
        ) : life.alive ? (
          <PaperButton label={`${t('nextYear')}  →`} onPress={onNext} />
        ) : null}
      </View>
    </View>
  );
}

const st = StyleSheet.create({
  bag: { fontFamily: serif, fontSize: 15, color: C.accent },
  statsBox: { paddingHorizontal: 16, paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: C.line, backgroundColor: '#EFE5CD' },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between' },
  meta: { fontFamily: serif, fontSize: 13, color: C.inkSoft, marginTop: 2 },
  pages: { padding: 18, paddingBottom: 30 },
  page: { marginBottom: 18, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: C.line, borderStyle: 'dashed' },
  ageTitle: { fontFamily: hand, fontSize: 24, color: C.accent, marginBottom: 6 },
  event: { fontFamily: hand, fontSize: 18, color: C.ink, lineHeight: 26 },
  choice: { fontFamily: hand, fontSize: 16, color: C.inkSoft, fontStyle: 'italic', marginLeft: 10, marginTop: 2 },
  outcome: { fontFamily: hand, fontSize: 18, color: C.ink, lineHeight: 26, marginBottom: 8 },
  line: { fontFamily: hand, fontSize: 17, color: C.inkSoft, lineHeight: 25, marginBottom: 6 },
  bottom: { padding: 14, borderTopWidth: 1, borderTopColor: C.line, backgroundColor: '#EFE5CD' },
  question: { fontFamily: serif, fontSize: 17, color: C.ink, marginBottom: 6, lineHeight: 24 },
});
