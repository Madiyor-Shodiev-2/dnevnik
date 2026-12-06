import React from 'react';
import { View } from 'react-native';
import type { Lang } from '../../i18n/lang';
import { Header, PaperButton } from '../components';
import { useT } from '../i18n';

const NAMES: Record<Lang, string> = { en: 'English', ru: 'Русский', uz: "O'zbekcha" };

export function LanguageScreen({ onPick, onBack }: { onPick: (l: Lang) => void; onBack: () => void }) {
  const { t, lang } = useT();
  return (
    <View style={{ flex: 1 }}>
      <Header title={t('settings')} onBack={onBack} backLabel={t('back')} />
      <View style={{ padding: 24 }}>
        {(Object.keys(NAMES) as Lang[]).map((l) => (
          <PaperButton key={l} label={NAMES[l]} kind={l === lang ? 'primary' : 'ghost'} onPress={() => onPick(l)} />
        ))}
      </View>
    </View>
  );
}
