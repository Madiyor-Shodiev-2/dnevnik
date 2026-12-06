import * as Sharing from 'expo-sharing';
import React, { useRef } from 'react';
import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { captureRef } from 'react-native-view-shot';
import { ACHIEVEMENT_MAP } from '../../engine/achievements';
import { EndingResult, endingEpilogue, endingSubtitle, endingTitle } from '../../engine/endings';
import { childAge, heirs } from '../../engine/life';
import type { LifeState } from '../../engine/types';
import { txt } from '../../i18n/lang';
import { FadeIn, PaperButton } from '../components';
import { dailySetup } from '../../engine/daily';
import { CardRef, ShareCard } from '../ShareCard';
import { goalText, useT } from '../i18n';
import { C, hand, serif } from '../theme';

export function EndingScreen(p: { life: LifeState; ending: EndingResult; newEndings: string[]; newAchievements: string[]; onRead: () => void; onAgain: () => void; onMenu: () => void; onHeir: (child: number) => void }) {
  const { t, lang } = useT();
  const { life, ending } = p;
  const card = useRef<CardRef>(null);
  const canShare = Platform.OS !== 'web';
  const goal = life.daily ? dailySetup(life.daily).goal : null;
  const won = !!goal?.check(life);
  const share = async () => {
    try {
      const uri = await captureRef(card, { format: 'png', quality: 1, width: 1080, height: 1920 });
      if (await Sharing.isAvailableAsync()) await Sharing.shareAsync(uri, { mimeType: 'image/png', dialogTitle: t('share') });
    } catch {
      // Sharing was cancelled or is not available: nothing to do.
    }
  };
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
      {goal && (
        <FadeIn delay={800} style={{ ...st.card, borderColor: won ? C.green : C.red }}>
          <Text style={st.sub}>📅 {t('daily')} · {life.daily}</Text>
          <Text style={st.ach}>{goalText(goal, lang, life.gender, life.country)}</Text>
          <Text style={[st.title, { color: won ? C.green : C.red, fontSize: 22 }]}>{won ? `✓ ${t('dailyDone')}` : `✗ ${t('dailyFail')}`}</Text>
        </FadeIn>
      )}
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
      {(life.family?.length ?? 0) > 0 && (
        <FadeIn delay={1450} style={st.card}>
          <Text style={st.sub}>🌳 {t('familyTree')}</Text>
          <Text style={st.tree}>{[...life.family!, { name: life.name, age: life.death?.age ?? life.age }].map((a) => `${a.name} · ${a.age}`).join('  →  ')}</Text>
        </FadeIn>
      )}
      <FadeIn delay={1500} style={st.cardWrap}>
        <ShareCard ref={card} life={life} ending={ending} lang={lang} />
      </FadeIn>
      <FadeIn delay={1600} style={{ width: '100%', marginTop: 12 }}>
        {canShare && <PaperButton label={`📤  ${t('share')}`} onPress={share} />}
        {heirs(life).slice(0, 3).map((i) => (
          <PaperButton key={i} kind="ghost" label={`🌳  ${t('continueAs', { name: `${life.rel.children[i].name} (${childAge(life, i)})` })}`} onPress={() => p.onHeir(i)} />
        ))}
        <PaperButton kind={canShare ? 'ghost' : 'primary'} label={t('live')} onPress={p.onAgain} />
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
  cardWrap: { marginTop: 10, shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 12, shadowOffset: { width: 0, height: 4 } },
  tree: { fontFamily: hand, fontSize: 17, color: C.ink, marginTop: 8, lineHeight: 25 },
  ach: { fontFamily: serif, fontSize: 16, color: C.ink, marginTop: 6 },
});
