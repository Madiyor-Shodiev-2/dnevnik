import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { CAREERS, salaryOf } from '../../content/careers';
import { money } from '../../content/countries';
import { JOBS } from '../../content/jobs';
import { g } from '../../engine/endings';
import { jobTriedThisMonth } from '../../engine/life';
import type { LifeState } from '../../engine/types';
import { txt } from '../../i18n/lang';
import { Header, PaperButton } from '../components';
import { useT } from '../i18n';
import { C, hand, serif } from '../theme';

export function JobsScreen({ life, onApply, onQuit, onBack }: { life: LifeState; onApply: (id: string) => void; onQuit: () => void; onBack: () => void }) {
  const { t, lang } = useT();
  const tried = jobTriedThisMonth(life);
  return (
    <View style={{ flex: 1 }}>
      <Header title={t('jobsTitle')} onBack={onBack} backLabel={t('back')} />
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        {life.career && (
          <View style={st.current}>
            <Text style={st.curText}>{t('currentJob', { job: g(CAREERS[life.career].name, lang, life.gender) })}</Text>
            <PaperButton kind="ghost" label={t('quitJob')} onPress={onQuit} />
          </View>
        )}
        {tried && <Text style={st.note}>{t('triedMonth')}</Text>}
        {JOBS.filter((j) => j.career !== life.career).map((j) => {
          const ok = !j.req || j.req(life);
          const p = Math.round(Math.min(1, j.chance(life)) * 100);
          return (
            <View key={j.id} style={[st.card, !ok && { opacity: 0.5 }]}>
              <Text style={st.title}>{g(CAREERS[j.career].name, lang, life.gender)}</Text>
              <Text style={st.place}>{txt(j.place, lang)} · {money(salaryOf(j.career, 0), life.country)}</Text>
              {ok ? <Text style={st.place}>{t('chance', { p })}</Text> : j.needs && <Text style={st.place}>{t('needsReq', { req: txt(j.needs, lang) })}</Text>}
              {ok && !tried && <PaperButton label={t('apply')} onPress={() => onApply(j.id)} style={{ marginTop: 6 }} />}
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}

const st = StyleSheet.create({
  current: { marginBottom: 12 },
  curText: { fontFamily: hand, fontSize: 19, color: C.ink },
  note: { fontFamily: serif, fontStyle: 'italic', fontSize: 14, color: C.red, marginBottom: 10 },
  card: { borderWidth: 1, borderColor: C.line, borderRadius: 12, padding: 14, marginBottom: 10, backgroundColor: '#FBF6EA' },
  title: { fontFamily: hand, fontSize: 20, color: C.accent },
  place: { fontFamily: serif, fontSize: 13, color: C.inkSoft, marginTop: 2 },
});
