import React, { useMemo } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SPECIAL_ENDINGS } from '../../content/endingTexts';
import type { Profile } from '../../engine/achievements';
import { endingId, endingSubtitle, endingTitle, TOTAL_ENDINGS } from '../../engine/endings';
import { DEATH_CAUSES, LEGACIES, PATHS } from '../../engine/types';
import { Header } from '../components';
import { useT } from '../i18n';
import { C, hand, serif } from '../theme';

const ALL_IDS = [...SPECIAL_ENDINGS.map((e) => e.id), ...PATHS.flatMap((p) => DEATH_CAUSES.flatMap((c) => LEGACIES.map((l) => endingId(p, c, l))))];

export function BookScreen({ profile, onBack }: { profile: Profile; onBack: () => void }) {
  const { t, lang } = useT();
  // Found endings first, then the unknown ones.
  const ids = useMemo(() => [...ALL_IDS.filter((id) => profile.endings[id]), ...ALL_IDS.filter((id) => !profile.endings[id])], [profile]);
  const found = Object.keys(profile.endings).length;
  return (
    <View style={{ flex: 1 }}>
      <Header title={t('book')} onBack={onBack} backLabel={t('back')} />
      <Text style={st.count}>{t('endingsFound', { found, total: TOTAL_ENDINGS })}</Text>
      <FlatList
        data={ids}
        keyExtractor={(id) => id}
        initialNumToRender={30}
        renderItem={({ item: id, index }) => {
          const e = profile.endings[id];
          return (
            <View style={st.row}>
              <Text style={st.num}>{index + 1}</Text>
              {e ? (
                <View style={{ flex: 1 }}>
                  <Text style={[st.title, id.startsWith('special.') && { color: C.gold }]}>{endingTitle(id, lang, 'm')}</Text>
                  <Text style={st.sub}>{e.name} · {endingSubtitle(id, lang, 'm', e.age)}</Text>
                </View>
              ) : (
                <Text style={st.unknown}>{t('unknownEnding')}</Text>
              )}
            </View>
          );
        }}
      />
    </View>
  );
}

const st = StyleSheet.create({
  count: { fontFamily: serif, fontSize: 14, color: C.inkSoft, textAlign: 'center', marginVertical: 10 },
  row: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 18, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: C.line },
  num: { width: 44, fontFamily: serif, fontSize: 12, color: C.inkSoft },
  title: { fontFamily: hand, fontSize: 18, color: C.accent },
  sub: { fontFamily: serif, fontSize: 12, color: C.inkSoft },
  unknown: { fontFamily: hand, fontSize: 18, color: C.line },
});
