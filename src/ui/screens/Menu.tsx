import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { TOTAL_ENDINGS } from '../../engine/endings';
import type { Profile } from '../../engine/achievements';
import { FadeIn, PaperButton } from '../components';
import { useT } from '../i18n';
import { C, hand, serif } from '../theme';

export function MenuScreen(p: { hasLife: boolean; profile: Profile; onContinue: () => void; onNew: () => void; onBook: () => void; onAch: () => void; onLang: () => void }) {
  const { t } = useT();
  return (
    <View style={st.wrap}>
      <FadeIn style={st.top}>
        <Text style={st.title}>{t('title')}</Text>
        <Text style={st.tag}>{t('tagline')}</Text>
      </FadeIn>
      <FadeIn delay={250} style={{ width: '100%' }}>
        {p.hasLife && <PaperButton label={t('continue')} onPress={p.onContinue} />}
        <PaperButton label={t('newLife')} onPress={p.onNew} kind={p.hasLife ? 'ghost' : 'primary'} />
        <PaperButton label={`${t('book')}  ·  ${Object.keys(p.profile.endings).length}/${TOTAL_ENDINGS}`} onPress={p.onBook} kind="ghost" />
        <PaperButton label={t('achievements')} onPress={p.onAch} kind="ghost" />
        <PaperButton label={`${t('settings')}: EN · RU · UZ`} onPress={p.onLang} kind="ghost" />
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
  foot: { position: 'absolute', bottom: 18, fontFamily: serif, fontSize: 12, color: C.inkSoft },
});
