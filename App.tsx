import { getLocales } from 'expo-localization';
import * as Haptics from 'expo-haptics';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Alert, Animated, Platform, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { ACHIEVEMENT_MAP, emptyProfile, Profile } from './src/engine/achievements';
import type { EndingResult } from './src/engine/endings';
import { makeChoice, nextYear, settle, StepResult } from './src/engine/game';
import { createLife } from './src/engine/life';
import type { Gender, LifeState } from './src/engine/types';
import type { Lang } from './src/i18n/lang';
import { UI } from './src/i18n/ui';
import { AchievementsScreen } from './src/ui/screens/Achievements';
import { BookScreen } from './src/ui/screens/Book';
import { DiaryScreen } from './src/ui/screens/Diary';
import { EndingScreen } from './src/ui/screens/Ending';
import { InventoryScreen } from './src/ui/screens/Inventory';
import { LanguageScreen } from './src/ui/screens/Language';
import { MenuScreen } from './src/ui/screens/Menu';
import { NewLifeScreen } from './src/ui/screens/NewLife';
import { LangContext } from './src/ui/i18n';
import { C, serif } from './src/ui/theme';
import * as Save from './src/storage/save';

type Screen = 'menu' | 'new' | 'diary' | 'inventory' | 'ending' | 'book' | 'ach' | 'lang';

function deviceLang(): Lang {
  const code = getLocales()[0]?.languageCode ?? 'en';
  return code === 'ru' ? 'ru' : code === 'uz' ? 'uz' : 'en';
}

const haptic = (kind: 'light' | 'heavy') => {
  if (Platform.OS === 'web') return;
  Haptics.impactAsync(kind === 'light' ? Haptics.ImpactFeedbackStyle.Light : Haptics.ImpactFeedbackStyle.Heavy).catch(() => {});
};

export default function App() {
  const [ready, setReady] = useState(false);
  const [lang, setLang] = useState<Lang>('en');
  const [screen, setScreen] = useState<Screen>('menu');
  const [life, setLife] = useState<LifeState | null>(null);
  const [profile, setProfile] = useState<Profile>(emptyProfile());
  const [end, setEnd] = useState<{ ending: EndingResult; newEndings: string[]; newAchievements: string[] } | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const toastA = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    (async () => {
      const [l, p, s] = await Promise.all([Save.loadLang(), Save.loadProfile(), Save.loadLife()]);
      setLang(l ?? deviceLang());
      setProfile(p);
      if (s?.alive) setLife(s);
      setReady(true);
    })();
  }, []);

  const showToast = (ids: string[]) => {
    if (!ids.length) return;
    const a = ACHIEVEMENT_MAP[ids[0]];
    setToast(`${a.icon}  ${UI[lang].achievementUnlocked}: ${a.title[lang]}`);
    toastA.setValue(0);
    Animated.sequence([
      Animated.timing(toastA, { toValue: 1, duration: 300, useNativeDriver: true }),
      Animated.delay(2200),
      Animated.timing(toastA, { toValue: 0, duration: 300, useNativeDriver: true }),
    ]).start(() => setToast(null));
  };

  const apply = (r: StepResult) => {
    setLife(r.state);
    setProfile(r.profile);
    Save.saveProfile(r.profile);
    if (r.ending) {
      Save.saveLife(null);
      haptic('heavy');
      setEnd({ ending: r.ending, newEndings: r.newEndings, newAchievements: r.newAchievements });
      setTimeout(() => setScreen('ending'), 1400);
    } else {
      Save.saveLife(r.state);
      showToast(r.newAchievements);
    }
  };

  const start = (name: string, gender: Gender) => {
    const s = createLife({ name, gender, lang });
    setEnd(null);
    apply(settle(s, profile));
    setScreen('diary');
  };

  const askNew = () => {
    if (!life?.alive) return setScreen('new');
    const t = UI[lang];
    Alert.alert(t.abandon, '', [
      { text: t.cancel, style: 'cancel' },
      { text: t.abandonYes, style: 'destructive', onPress: () => setScreen('new') },
    ]);
  };

  if (!ready)
    return (
      <View style={[st.root, { justifyContent: 'center' }]}>
        <ActivityIndicator color={C.accent} />
      </View>
    );

  return (
    <LangContext.Provider value={lang}>
      <SafeAreaProvider>
        <SafeAreaView style={st.root}>
          <StatusBar style="dark" />
          {screen === 'menu' && (
            <MenuScreen hasLife={!!life?.alive} profile={profile} onContinue={() => setScreen('diary')} onNew={askNew} onBook={() => setScreen('book')} onAch={() => setScreen('ach')} onLang={() => setScreen('lang')} />
          )}
          {screen === 'new' && <NewLifeScreen onBack={() => setScreen('menu')} onStart={start} />}
          {screen === 'diary' && life && (
            <DiaryScreen
              life={life}
              onChoose={(i) => { haptic('light'); apply(makeChoice(life, profile, i)); }}
              onNext={() => { haptic('light'); apply(nextYear(life, profile)); }}
              onInventory={() => setScreen('inventory')}
              onMenu={() => setScreen(life.alive ? 'menu' : 'ending')}
            />
          )}
          {screen === 'inventory' && life && (
            <InventoryScreen life={life} onBack={() => setScreen('diary')} onChange={(l) => { setLife(l); Save.saveLife(l); }} />
          )}
          {screen === 'ending' && life && end && (
            <EndingScreen life={life} {...end} onRead={() => setScreen('diary')} onAgain={() => setScreen('new')} onMenu={() => setScreen('menu')} />
          )}
          {screen === 'book' && <BookScreen profile={profile} onBack={() => setScreen('menu')} />}
          {screen === 'ach' && <AchievementsScreen profile={profile} onBack={() => setScreen('menu')} />}
          {screen === 'lang' && <LanguageScreen onBack={() => setScreen('menu')} onPick={(l) => { setLang(l); Save.saveLang(l); }} />}
          {toast && (
            <Animated.View pointerEvents="none" style={[st.toast, { opacity: toastA, transform: [{ translateY: toastA.interpolate({ inputRange: [0, 1], outputRange: [-20, 0] }) }] }]}>
              <Text style={st.toastText}>{toast}</Text>
            </Animated.View>
          )}
        </SafeAreaView>
      </SafeAreaProvider>
    </LangContext.Provider>
  );
}

const st = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.paper },
  toast: { position: 'absolute', top: 60, left: 20, right: 20, backgroundColor: C.night, borderRadius: 12, padding: 14 },
  toastText: { color: '#F3EBD8', fontFamily: serif, fontSize: 15, textAlign: 'center' },
});
