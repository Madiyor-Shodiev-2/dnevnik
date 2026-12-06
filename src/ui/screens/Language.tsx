import React from 'react';
import { ScrollView, View } from 'react-native';
import { Lang, LANG_NAMES, LANGS } from '../../i18n/lang';
import { Header, PaperButton } from '../components';
import { useT } from '../i18n';

import type { SoundPrefs } from '../../storage/save';

export function LanguageScreen({ onPick, onBack, sound, onSound }: { onPick: (l: Lang) => void; onBack: () => void; sound: SoundPrefs; onSound: (s: SoundPrefs) => void }) {
  const { t, lang } = useT();
  return (
    <>
      <Header title={t('settings')} onBack={onBack} backLabel={t('back')} />
      <ScrollView contentContainerStyle={{ padding: 24 }}>
        {LANGS.map((l) => (
          <PaperButton key={l} label={LANG_NAMES[l]} kind={l === lang ? 'primary' : 'ghost'} onPress={() => onPick(l)} />
        ))}
        <View style={{ height: 20 }} />
        <PaperButton kind="ghost" label={`🔊  ${t('sound')}: ${t(sound.sfx ? 'on' : 'off')}`} onPress={() => onSound({ ...sound, sfx: !sound.sfx })} />
        <PaperButton kind="ghost" label={`🎵  ${t('music')}: ${t(sound.music ? 'on' : 'off')}`} onPress={() => onSound({ ...sound, music: !sound.music })} />
      </ScrollView>
    </>
  );
}
