import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import type { Gender } from '../../engine/types';
import { Header, PaperButton } from '../components';
import { useT } from '../i18n';
import { C, hand, serif } from '../theme';

export function NewLifeScreen({ onBack, onStart }: { onBack: () => void; onStart: (name: string, g: Gender) => void }) {
  const { t } = useT();
  const [name, setName] = useState('');
  const [gender, setGender] = useState<Gender>('m');
  return (
    <View style={{ flex: 1 }}>
      <Header title={t('newLife')} onBack={onBack} backLabel={t('back')} />
      <View style={st.body}>
        <Text style={st.label}>{t('name')}</Text>
        <TextInput value={name} onChangeText={setName} placeholder={t('namePlaceholder')} placeholderTextColor={C.inkSoft} style={st.input} maxLength={24} />
        <View style={st.row}>
          <PaperButton label={`👦  ${t('boy')}`} kind={gender === 'm' ? 'primary' : 'ghost'} onPress={() => setGender('m')} style={{ flex: 1, marginRight: 6 }} />
          <PaperButton label={`👧  ${t('girl')}`} kind={gender === 'f' ? 'primary' : 'ghost'} onPress={() => setGender('f')} style={{ flex: 1, marginLeft: 6 }} />
        </View>
        <PaperButton label={t('begin')} onPress={() => onStart(name, gender)} style={{ marginTop: 32 }} />
      </View>
    </View>
  );
}

const st = StyleSheet.create({
  body: { padding: 24 },
  label: { fontFamily: hand, fontSize: 22, color: C.ink, marginBottom: 8 },
  input: { borderBottomWidth: 1, borderBottomColor: C.accentSoft, fontFamily: hand, fontSize: 26, color: C.ink, paddingVertical: 8, marginBottom: 24 },
  row: { flexDirection: 'row' },
});
