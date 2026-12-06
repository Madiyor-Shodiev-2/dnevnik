import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { COUNTRY_DEFS } from '../../content/countries';
import { COUNTRIES, CountryId, Gender } from '../../engine/types';
import { Header, PaperButton } from '../components';
import { useT } from '../i18n';
import { C, hand, serif } from '../theme';

const DEFAULT_COUNTRY: Record<string, CountryId> = { en: 'us', ru: 'ru', uz: 'uz', tr: 'tr', de: 'de', pt: 'br', es: 'es', fr: 'fr' };

export function NewLifeScreen({ onBack, onStart }: { onBack: () => void; onStart: (name: string, g: Gender, c: CountryId) => void }) {
  const { t, lang } = useT();
  const [name, setName] = useState('');
  const [gender, setGender] = useState<Gender>('m');
  const [country, setCountry] = useState<CountryId>(DEFAULT_COUNTRY[lang] ?? 'us');
  return (
    <View style={{ flex: 1 }}>
      <Header title={t('newLife')} onBack={onBack} backLabel={t('back')} />
      <ScrollView contentContainerStyle={st.body}>
        <Text style={st.label}>{t('name')}</Text>
        <TextInput value={name} onChangeText={setName} placeholder={t('namePlaceholder')} placeholderTextColor={C.inkSoft} style={st.input} maxLength={24} />
        <View style={st.row}>
          <PaperButton label={`👦  ${t('boy')}`} kind={gender === 'm' ? 'primary' : 'ghost'} onPress={() => setGender('m')} style={{ flex: 1, marginRight: 6 }} />
          <PaperButton label={`👧  ${t('girl')}`} kind={gender === 'f' ? 'primary' : 'ghost'} onPress={() => setGender('f')} style={{ flex: 1, marginLeft: 6 }} />
        </View>
        <Text style={[st.label, { marginTop: 24 }]}>{t('country')}</Text>
        <View style={st.grid}>
          {COUNTRIES.map((id) => {
            const c = COUNTRY_DEFS[id];
            const on = id === country;
            return (
              <Pressable key={id} onPress={() => setCountry(id)} style={[st.country, on && st.countryOn]}>
                <Text style={st.flag}>{c.flag}</Text>
                <Text style={[st.cname, on && { color: C.accent }]} numberOfLines={1}>{c.name[lang]}</Text>
              </Pressable>
            );
          })}
        </View>
        <PaperButton label={t('begin')} onPress={() => onStart(name, gender, country)} style={{ marginTop: 28 }} />
      </ScrollView>
    </View>
  );
}

const st = StyleSheet.create({
  body: { padding: 24 },
  label: { fontFamily: hand, fontSize: 22, color: C.ink, marginBottom: 8 },
  input: { borderBottomWidth: 1, borderBottomColor: C.accentSoft, fontFamily: hand, fontSize: 26, color: C.ink, paddingVertical: 8, marginBottom: 24 },
  row: { flexDirection: 'row' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -4 },
  country: { width: '23%', margin: '1%', alignItems: 'center', paddingVertical: 10, borderRadius: 10, borderWidth: 1, borderColor: C.line, backgroundColor: '#FBF6EA' },
  countryOn: { borderColor: C.accent, borderWidth: 2 },
  flag: { fontSize: 28 },
  cname: { fontFamily: serif, fontSize: 11, color: C.inkSoft, marginTop: 2 },
});
