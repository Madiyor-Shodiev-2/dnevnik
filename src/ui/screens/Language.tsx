import React from 'react';
import { ScrollView } from 'react-native';
import { Lang, LANG_NAMES, LANGS } from '../../i18n/lang';
import { Header, PaperButton } from '../components';
import { useT } from '../i18n';

export function LanguageScreen({ onPick, onBack }: { onPick: (l: Lang) => void; onBack: () => void }) {
  const { t, lang } = useT();
  return (
    <>
      <Header title={t('settings')} onBack={onBack} backLabel={t('back')} />
      <ScrollView contentContainerStyle={{ padding: 24 }}>
        {LANGS.map((l) => (
          <PaperButton key={l} label={LANG_NAMES[l]} kind={l === lang ? 'primary' : 'ghost'} onPress={() => onPick(l)} />
        ))}
      </ScrollView>
    </>
  );
}
