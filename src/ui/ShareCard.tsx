import React, { forwardRef } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { CAREERS } from '../content/careers';
import { COUNTRY_DEFS, money } from '../content/countries';
import { EVENT_MAP } from '../content/events';
import { endingSubtitle, endingTitle, type EndingResult } from '../engine/endings';
import type { DiaryEntry, LifeState } from '../engine/types';
import { txt, type Lang } from '../i18n/lang';
import { ui } from '../i18n/ui';
import { dailySetup } from '../engine/daily';
import { goalText, renderEntry } from './i18n';
import { C, hand, serif } from './theme';

/** The 3 biggest moments of a life: choices that changed the most, plus memories. */
export function lifeMoments(life: LifeState, lang: Lang, n = 5): { age: number; text: string }[] {
  const scored: { age: number; i: number; score: number; e: DiaryEntry }[] = [];
  life.diary.forEach((page) =>
    page.entries.forEach((e, i) => {
      if (!('e' in e) || e.c === undefined) return;
      const d = e.d ?? {};
      let score = Object.entries(d).reduce((sum, [k, v]) => sum + Math.abs(k === 'money' ? v / 500 : v), 0);
      if (EVENT_MAP[e.e]?.echo) score += 8;
      scored.push({ age: page.age, i, score, e });
    }),
  );
  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, n)
    .sort((a, b) => a.age - b.age || a.i - b.i)
    .map((m) => ({ age: m.age, text: renderEntry(m.e, lang, life.gender, life.country).outcome ?? '' }))
    .filter((m) => m.text);
}

/** A 9:16 card for stories (TikTok, Instagram), captured as an image at 1080×1920. */
export type CardRef = React.ComponentRef<typeof View>;

export const ShareCard = forwardRef<CardRef, { life: LifeState; ending: EndingResult; lang: Lang }>(function ShareCard({ life, ending, lang }, ref) {
  const t = ui(lang);
  const goal = life.daily ? dailySetup(life.daily).goal : null;
  const def = COUNTRY_DEFS[life.country];
  const career = life.career ?? life.lastCareer;
  const prisonYears = Math.round(life.prison.totalMonths / 12);
  const facts = [
    career ? `💼 ${txt(CAREERS[career].name, lang, life.gender)}` : null,
    life.rel.marriages ? `💍 ${life.rel.marriages}` : null,
    life.rel.children.length ? `👶 ${life.rel.children.length}` : null,
    prisonYears ? `⛓ ${prisonYears}` : null,
    `💵 ${money(life.money, life.country)}`,
  ].filter(Boolean);
  return (
    <View ref={ref} collapsable={false} style={st.card}>
      <Text style={st.brand}>{t.title.toUpperCase()}</Text>
      <Text style={st.name}>{def.flag} {life.name}</Text>
      <Text style={st.years}>0 — {life.death?.age ?? life.age}</Text>
      <View style={st.rule} />
      <Text style={st.title}>{endingTitle(ending.id, lang, life.gender)}</Text>
      <Text style={st.sub}>{endingSubtitle(ending.id, lang, life.gender, life.death?.age)}</Text>
      {goal && (
        <Text style={[st.sub, { color: goal.check(life) ? C.green : C.red, marginTop: 8 }]}>
          📅 {goalText(goal, lang, life.gender, life.country)} {goal.check(life) ? '✓' : '✗'}
        </Text>
      )}
      <Text style={st.head}>{t.moments}</Text>
      {lifeMoments(life, lang, goal ? 4 : 5).map((m, i) => (
        <Text key={i} style={st.moment} numberOfLines={3}>
          <Text style={st.age}>{m.age}  </Text>
          {m.text}
        </Text>
      ))}
      <View style={{ flex: 1 }} />
      <Text style={st.facts}>{facts.join('   ')}</Text>
      <View style={st.rule} />
      <Text style={st.footer}>{t.shareFooter}</Text>
    </View>
  );
});

const st = StyleSheet.create({
  card: { width: 324, height: 576, backgroundColor: C.paper, borderRadius: 16, padding: 24, borderWidth: 1, borderColor: C.line },
  brand: { fontFamily: serif, fontSize: 12, letterSpacing: 4, color: C.accentSoft, textAlign: 'center' },
  name: { fontFamily: hand, fontSize: 26, color: C.ink, textAlign: 'center', marginTop: 14 },
  years: { fontFamily: serif, fontSize: 15, color: C.inkSoft, textAlign: 'center', marginTop: 2 },
  rule: { height: 1, backgroundColor: C.line, marginVertical: 14 },
  title: { fontFamily: hand, fontSize: 28, color: C.accent, textAlign: 'center', lineHeight: 34 },
  sub: { fontFamily: serif, fontSize: 14, color: C.inkSoft, textAlign: 'center', marginTop: 4 },
  head: { fontFamily: serif, fontSize: 11, letterSpacing: 2, color: C.accentSoft, marginTop: 22, marginBottom: 6, textTransform: 'uppercase' },
  moment: { fontFamily: hand, fontSize: 15, color: C.ink, lineHeight: 21, marginBottom: 8 },
  age: { fontFamily: serif, fontSize: 13, color: C.accent },
  facts: { fontFamily: serif, fontSize: 14, color: C.ink, textAlign: 'center' },
  footer: { fontFamily: serif, fontSize: 13, color: C.inkSoft, textAlign: 'center', fontStyle: 'italic' },
});
