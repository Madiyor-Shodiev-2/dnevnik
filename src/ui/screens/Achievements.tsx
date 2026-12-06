import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { ACHIEVEMENTS, Profile } from '../../engine/achievements';
import { txt } from '../../i18n/lang';
import { Header } from '../components';
import { useT } from '../i18n';
import { C, hand, serif } from '../theme';

export function AchievementsScreen({ profile, onBack }: { profile: Profile; onBack: () => void }) {
  const { t, lang } = useT();
  const n = Object.keys(profile.achievements).length;
  return (
    <View style={{ flex: 1 }}>
      <Header title={t('achievements')} onBack={onBack} backLabel={t('back')} />
      <Text style={st.count}>{t('unlockedCount', { n, total: ACHIEVEMENTS.length })}</Text>
      <FlatList
        data={ACHIEVEMENTS}
        keyExtractor={(a) => a.id}
        renderItem={({ item: a }) => {
          const got = !!profile.achievements[a.id];
          return (
            <View style={[st.row, !got && { opacity: 0.45 }]}>
              <Text style={st.icon}>{got ? a.icon : '🔒'}</Text>
              <View style={{ flex: 1 }}>
                <Text style={st.title}>{txt(a.title, lang)}</Text>
                <Text style={st.desc}>{txt(a.desc, lang)}</Text>
              </View>
            </View>
          );
        }}
      />
    </View>
  );
}

const st = StyleSheet.create({
  count: { fontFamily: serif, fontSize: 14, color: C.inkSoft, textAlign: 'center', marginVertical: 10 },
  row: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 18, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: C.line },
  icon: { fontSize: 28, width: 48 },
  title: { fontFamily: hand, fontSize: 19, color: C.ink },
  desc: { fontFamily: serif, fontSize: 13, color: C.inkSoft },
});
