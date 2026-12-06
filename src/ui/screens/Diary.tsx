import React, { useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { CAREERS } from '../../content/careers';
import { COUNTRY_DEFS, localizeMoney, money } from '../../content/countries';
import { g } from '../../engine/endings';
import { capacity } from '../../engine/inventory';
import { canLookForJob, choiceAvailable, currentEvent, hasItem, inPrison } from '../../engine/life';
import { LifeState, STAT_KEYS } from '../../engine/types';
import { fmt } from '../../i18n/lang';
import { FadeIn, Header, PaperButton, StatBar } from '../components';
import { monthName } from '../../i18n/ui';
import { dailySetup } from '../../engine/daily';
import { goalText, itemName, renderEntry, traitDesc, traitName, useT, yearsText } from '../i18n';
import { C, hand, serif } from '../theme';

interface Props {
  life: LifeState;
  onChoose: (index: number) => void;
  onNext: () => void;
  onInventory: () => void;
  onJobs: () => void;
  onMenu: () => void;
}

export function DiaryScreen({ life, onChoose, onNext, onInventory, onJobs, onMenu }: Props) {
  const { t, lang } = useT();
  const scroll = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const [showStats, setShowStats] = useState(life.age === 0);
  const goal = life.daily ? dailySetup(life.daily).goal : null;
  const ev = currentEvent(life);
  const pages = life.diary.slice(-12);
  const cap = capacity(life.inv);

  useEffect(() => {
    const id = setTimeout(() => scroll.current?.scrollToEnd({ animated: true }), 60);
    return () => clearTimeout(id);
  }, [life.age, life.pending.length, life.diary[life.diary.length - 1]?.entries.length]);

  const job = inPrison(life)
    ? t('prison', { left: yearsText(Math.ceil(life.prison.monthsLeft / 12), lang) })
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
        title={`${life.name} · ${t('ageShort', { age: life.age })} · ${monthName(lang, life.month)}`}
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
          <Text style={st.meta}>💵 {money(life.money, life.country)}</Text>
          <Text style={st.meta}>💼 {job}</Text>
          <Text style={st.meta}>{showStats ? '▴' : '▾'}</Text>
        </View>
        {goal && <Text style={[st.meta, { marginTop: 4 }]}>🎯 {t('dailyGoal', { goal: goalText(goal, lang, life.gender, life.country) })}</Text>}
        {showStats && (
          <View style={{ marginTop: 8 }}>
            {STAT_KEYS.map((k) => (
              <StatBar key={k} k={k} label={t(`stats_${k}` as any)} value={life.stats[k]} />
            ))}
            <Text style={st.meta}>
              ⭐ {t('fame')}: {life.fame}
              {life.rel.partner ? `   ❤️ ${life.rel.married ? t('married') : t('partner')}: ${life.rel.partner.name}` : ''}
              {life.rel.children.length ? `   👶 ${t('children')}: ${life.rel.children.length}` : ''}
              {(life.gen ?? 1) > 1 ? `   🌳 ${t('generation', { n: life.gen! })}` : ''}
            </Text>
            {!!life.traits?.length && (
              <View style={{ marginTop: 6 }}>
                <Text style={st.meta}>{t('bornWith')}:</Text>
                {life.traits.map((id) => (
                  <Text key={id} style={st.meta}>
                    {traitName(id, lang, life.gender)} <Text style={{ fontStyle: 'italic' }}>— {traitDesc(id, lang, life.gender)}</Text>
                  </Text>
                ))}
              </View>
            )}
          </View>
        )}
      </Pressable>

      <ScrollView ref={scroll} style={{ flex: 1 }} contentContainerStyle={st.pages}>
        {pages.map((p) => (
          <View key={p.age} style={st.page}>
            <Text style={st.ageTitle}>{lang === 'ru' ? yearsText(p.age, lang) : t('age', { age: p.age })}</Text>
            {p.entries.map((e, i) => {
              const r = renderEntry(e, lang, life.gender, life.country);
              const showMonth = r.month !== undefined && r.month !== (i > 0 ? p.entries[i - 1].m : undefined);
              return (
                <FadeIn key={i} delay={i * 80}>
                  {showMonth && <Text style={st.month}>{monthName(lang, r.month!)}</Text>}
                  {r.event && <Text style={st.event}>{r.event}</Text>}
                  {r.choice && <Text style={st.choice}>— {r.choice}</Text>}
                  {r.outcome && <Text style={[st.outcome, r.delta ? { marginBottom: 2 } : null]}>{r.outcome}</Text>}
                  {r.delta && <Text style={st.delta}>{r.delta}</Text>}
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
            <Text style={st.question}>{ev.echo ? '↺ ' : ''}{localizeMoney(fmt(g(ev.text, lang, life.gender), { partner: life.rel.partner?.name ?? '', child: life.rel.children.at(-1)?.name ?? '', name: life.name, exam: COUNTRY_DEFS[life.country].exam }), life.country)}</Text>
            {(ev.choices ?? []).map((c, i) => {
              const ok = choiceAvailable(c, life);
              // Choices that need an item are shown greyed out, so the inventory matters.
              if (!ok && !(c.item && (!c.req || c.req(life)) && !hasItem(life, c.item))) return null;
              const label = localizeMoney(fmt(g(c.text, lang, life.gender), { partner: life.rel.partner?.name ?? '' }), life.country);
              return <PaperButton key={i} kind="choice" disabled={!ok} label={ok ? label : `${label}  (${t('needs')}: ${itemName(c.item!, lang)})`} onPress={() => onChoose(i)} />;
            })}
          </FadeIn>
        ) : life.alive ? (
          <View>
            <PaperButton label={`${t('nextYear')}  →`} onPress={onNext} />
            {canLookForJob(life) && <PaperButton kind="ghost" label={`💼  ${t('jobs')}`} onPress={onJobs} />}
          </View>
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
  month: { fontFamily: serif, fontSize: 12, color: C.accentSoft, textTransform: 'uppercase', letterSpacing: 1, marginTop: 6 },
  ageTitle: { fontFamily: hand, fontSize: 24, color: C.accent, marginBottom: 6 },
  event: { fontFamily: hand, fontSize: 18, color: C.ink, lineHeight: 26 },
  choice: { fontFamily: hand, fontSize: 16, color: C.inkSoft, fontStyle: 'italic', marginLeft: 10, marginTop: 2 },
  outcome: { fontFamily: hand, fontSize: 18, color: C.ink, lineHeight: 26, marginBottom: 8 },
  delta: { fontFamily: serif, fontSize: 13, color: C.accentSoft, marginBottom: 10, marginLeft: 10 },
  line: { fontFamily: hand, fontSize: 17, color: C.inkSoft, lineHeight: 25, marginBottom: 6 },
  bottom: { padding: 14, borderTopWidth: 1, borderTopColor: C.line, backgroundColor: '#EFE5CD' },
  question: { fontFamily: serif, fontSize: 17, color: C.ink, marginBottom: 6, lineHeight: 24 },
});
