import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { ACHIEVEMENT_MAP } from '../../engine/achievements';
import { EndingResult, endingEpilogue, endingSubtitle, endingTitle } from '../../engine/endings';
import type { LifeState } from '../../engine/types';
import { txt } from '../../i18n/lang';
import { FadeIn, PaperButton } from '../components';
import { useT } from '../i18n';
import { C, hand, serif } from '../theme';

export function EndingScreen(p: { life: LifeState; ending: EndingResult; newEndings: string[]; newAchievements: string[]; onRead: () => void; onAgain: () => void; onMenu: () => void }) {
  const { t, lang } = useT();
  const { life, ending } = p;
  return (
    <ScrollView contentContainerStyle={st.wrap}>
      <FadeIn>
        <Text style={st.end}>{t('theEnd')}</Text>
        <Text style={st.name}>{life.name} · {life.death?.age}</Text>
      </FadeIn>
      <FadeIn delay={600} style={st.card}>
        {p.newEndings.includes(ending.id) && <Text style={st.badge}>✦ {t('newEnding')}</Text>}
        <Text style={st.title}>{endingTitle(ending.id, lang, life.gender)}</Text>
        <Text style={st.sub}>{endingSubtitle(ending.id, lang, life.gender, life.death?.age)}</Text>
        <Text style={st.epi}>{endingEpilogue(ending, life, lang)}</Text>
      </FadeIn>
      {ending.specials.map((id, i) => (
        <FadeIn key={id} delay={1000 + i * 200} style={{ ...st.card, borderColor: C.gold }}>
          {p.newEndings.includes(id) && <Text style={st.badge}>✦ {t('newEnding')}</Text>}
          <Text style={st.title}>{endingTitle(id, lang, life.gender)}</Text>
          <Text style={st.sub}>{endingSubtitle(id, lang, life.gender)}</Text>
        </FadeIn>
      ))}
      {p.newAchievements.length > 0 && (
        <FadeIn delay={1400} style={st.card}>
          <Text style={st.sub}>{t('achievementUnlocked')}</Text>
          {p.newAchievements.map((id) => (
            <Text key={id} style={st.ach}>{ACHIEVEMENT_MAP[id]?.icon} {ACHIEVEMENT_MAP[id] ? txt(ACHIEVEMENT_MAP[id].title, lang) : id}</Text>
          ))}
        </FadeIn>
      )}
      <FadeIn delay={1600} style={{ width: '100%', marginTop: 12 }}>
        <PaperButton label={t('live')} onPress={p.onAgain} />
        <PaperButton kind="ghost" label={t('readDiary')} onPress={p.onRead} />
        <PaperButton kind="ghost" label={t('back')} onPress={p.onMenu} />
      </FadeIn>
    </ScrollView>
  );
}

const st = StyleSheet.create({
  wrap: { padding: 24, alignItems: 'center', paddingTop: 60 },
  end: { fontFamily: hand, fontSize: 44, color: C.ink, textAlign: 'center' },
  name: { fontFamily: serif, fontSize: 16, color: C.inkSoft, textAlign: 'center', marginBottom: 24 },
  card: { width: '100%', borderWidth: 1, borderColor: C.line, borderRadius: 12, padding: 18, marginBottom: 14, backgroundColor: '#FBF6EA' },
  badge: { fontFamily: serif, fontSize: 12, color: C.gold, marginBottom: 6, letterSpacing: 1 },
  title: { fontFamily: hand, fontSize: 26, color: C.accent },
  sub: { fontFamily: serif, fontSize: 15, color: C.inkSoft, marginTop: 4 },
  epi: { fontFamily: hand, fontSize: 17, color: C.ink, marginTop: 12, lineHeight: 25 },
  ach: { fontFamily: serif, fontSize: 16, color: C.ink, marginTop: 6 },
});
