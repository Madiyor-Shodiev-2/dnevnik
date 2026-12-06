import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { COUNTRY_DEFS } from '../../content/countries';
import { dailySetup, dailyStreak } from '../../engine/daily';
import { TOTAL_ENDINGS } from '../../engine/endings';
import type { Profile } from '../../engine/achievements';
import { FadeIn, PaperButton } from '../components';
import { goalText, useT } from '../i18n';
import { C, hand, serif } from '../theme';

export function MenuScreen(p: { hasLife: boolean; profile: Profile; onContinue: () => void; onNew: () => void; onBook: () => void; onAch: () => void; onLang: () => void; onDaily: () => void }) {
  const { t, lang } = useT();
  const d = dailySetup();
  const result = p.profile.daily?.[d.key];
  const streak = dailyStreak(p.profile.daily);
  return (
    <View style={st.wrap}>
      <FadeIn style={st.top}>
        <Text style={st.title}>{t('title')}</Text>
        <Text style={st.tag}>{t('tagline')}</Text>
      </FadeIn>
      <FadeIn delay={250} style={{ width: '100%' }}>
        {p.hasLife && <PaperButton label={t('continue')} onPress={p.onContinue} />}
        <PaperButton label={t('newLife')} onPress={p.onNew} kind={p.hasLife ? 'ghost' : 'primary'} />
        <Pressable onPress={p.onDaily} style={({ pressed }) => [st.daily, pressed && { opacity: 0.85, transform: [{ scale: 0.98 }] }]}>
          <View style={st.dailyRow}>
            <Text style={st.dailyTitle}>📅 {t('daily')}  {COUNTRY_DEFS[d.country].flag}</Text>
            {streak > 0 && <Text style={st.dailyTitle}>🔥 {streak}</Text>}
          </View>
          <Text style={st.dailyGoal}>{t('dailyGoal', { goal: goalText(d.goal, lang, d.gender, d.country) })}</Text>
          {result !== undefined && (
            <Text style={[st.dailyGoal, { color: result ? C.green : C.red }]}>
              {result ? `✓ ${t('dailyDone')} · ${t('dailyTomorrow')}` : `✗ ${t('dailyFail')}`}
            </Text>
          )}
        </Pressable>
        <PaperButton label={`${t('book')}  ·  ${Object.keys(p.profile.endings).length}/${TOTAL_ENDINGS}`} onPress={p.onBook} kind="ghost" />
        <PaperButton label={t('achievements')} onPress={p.onAch} kind="ghost" />
        <PaperButton label={t('settings')} onPress={p.onLang} kind="ghost" />
      </FadeIn>
      <Text style={st.foot}>{t('madeWith')}</Text>
    </View>
  );
}

const st = StyleSheet.create({
  wrap: { flex: 1, padding: 28, justifyContent: 'center', alignItems: 'center' },
  top: { alignItems: 'center', marginBottom: 48 },
  title: { fontFamily: hand, fontSize: 56, color: C.ink },
  tag: { fontFamily: serif, fontStyle: 'italic', fontSize: 16, color: C.inkSoft, marginTop: 8, textAlign: 'center' },
  daily: { width: '100%', borderWidth: 1, borderColor: C.gold, backgroundColor: '#F8F0DC', borderRadius: 12, paddingVertical: 12, paddingHorizontal: 16, marginVertical: 6 },
  dailyRow: { flexDirection: 'row', justifyContent: 'space-between' },
  dailyTitle: { fontFamily: serif, fontSize: 17, color: C.ink },
  dailyGoal: { fontFamily: serif, fontSize: 14, color: C.inkSoft, marginTop: 4 },
  foot: { position: 'absolute', bottom: 18, fontFamily: serif, fontSize: 12, color: C.inkSoft },
});
