import { getLocales } from 'expo-localization';
import * as Haptics from 'expo-haptics';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Alert, Animated, Platform, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { ACHIEVEMENT_MAP, emptyProfile, Profile } from './src/engine/achievements';
import type { EndingResult } from './src/engine/endings';
import { dailySetup } from './src/engine/daily';
import { makeChoice, nextYear, settle, StepResult } from './src/engine/game';
import { applyForJob, createHeir, createLife, quitJob } from './src/engine/life';
import type { CountryId, Gender, LifeState } from './src/engine/types';
import { txt } from './src/i18n/lang';
import type { Lang } from './src/i18n/lang';
import { ui } from './src/i18n/ui';
import { AchievementsScreen } from './src/ui/screens/Achievements';
import { BookScreen } from './src/ui/screens/Book';
import { DiaryScreen } from './src/ui/screens/Diary';
import { EndingScreen } from './src/ui/screens/Ending';
import { InventoryScreen } from './src/ui/screens/Inventory';
import { JobsScreen } from './src/ui/screens/Jobs';
import { LanguageScreen } from './src/ui/screens/Language';
import { MenuScreen } from './src/ui/screens/Menu';
import { NewLifeScreen } from './src/ui/screens/NewLife';
import { LangContext } from './src/ui/i18n';
import { C, serif } from './src/ui/theme';
import * as Save from './src/storage/save';
import { playSfx, setSoundPrefs } from './src/ui/sound';

type Screen = 'menu' | 'new' | 'diary' | 'inventory' | 'jobs' | 'ending' | 'book' | 'ach' | 'lang';

function deviceLang(): Lang {
  const code = getLocales()[0]?.languageCode ?? 'en';
  return (['ru', 'uz', 'es', 'pt', 'de', 'tr', 'fr'] as Lang[]).includes(code as Lang) ? (code as Lang) : 'en';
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
  const [sound, setSound] = useState<Save.SoundPrefs>({ sfx: true, music: true });
  const toastA = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    (async () => {
      const [l, p, s, snd] = await Promise.all([Save.loadLang(), Save.loadProfile(), Save.loadLife(), Save.loadSound()]);
      setSound(snd);
      setSoundPrefs(snd);
      setLang(l ?? deviceLang());
      setProfile(p);
      if (s?.alive) setLife(s);
      setReady(true);
    })();
  }, []);

  const showToast = (ids: string[]) => {
    if (!ids.length) return;
    playSfx('chime');
    const a = ACHIEVEMENT_MAP[ids[0]];
    setToast(`${a.icon}  ${ui(lang).achievementUnlocked}: ${txt(a.title, lang)}`);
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
      playSfx('end');
      setEnd({ ending: r.ending, newEndings: r.newEndings, newAchievements: r.newAchievements });
      setTimeout(() => setScreen('ending'), 1400);
    } else {
      Save.saveLife(r.state);
      showToast(r.newAchievements);
    }
  };

  const start = (name: string, gender: Gender, country: CountryId) => {
    const s = createLife({ name, gender, country });
    setEnd(null);
    apply(settle(s, profile));
    setScreen('diary');
  };

  const startDaily = () => {
    const go = () => {
      const d = dailySetup();
      const s = createLife({ name: '', gender: d.gender, country: d.country, seed: d.seed, daily: d.key });
      setEnd(null);
      apply(settle(s, profile));
      setScreen('diary');
    };
    if (!life?.alive) return go();
    const t = ui(lang);
    Alert.alert(t.abandon, '', [
      { text: t.cancel, style: 'cancel' },
      { text: t.abandonYes, style: 'destructive', onPress: go },
    ]);
  };

  const continueAsHeir = (child: number) => {
    if (!life || !end) return;
    const s = createHeir(life, child, end.ending.id);
    setEnd(null);
    apply(settle(s, profile));
    setScreen('diary');
  };

  const askNew = () => {
    if (!life?.alive) return setScreen('new');
    const t = ui(lang);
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
            <MenuScreen hasLife={!!life?.alive} profile={profile} onContinue={() => setScreen('diary')} onNew={askNew} onBook={() => setScreen('book')} onAch={() => setScreen('ach')} onLang={() => setScreen('lang')} onDaily={startDaily} />
          )}
          {screen === 'new' && <NewLifeScreen onBack={() => setScreen('menu')} onStart={start} />}
          {screen === 'diary' && life && (
            <DiaryScreen
              life={life}
              onChoose={(i) => { haptic('light'); playSfx('tap'); apply(makeChoice(life, profile, i)); }}
              onNext={() => { haptic('light'); playSfx('page'); apply(nextYear(life, profile)); }}
              onInventory={() => setScreen('inventory')}
              onJobs={() => setScreen('jobs')}
              onMenu={() => setScreen(life.alive ? 'menu' : 'ending')}
            />
          )}
          {screen === 'inventory' && life && (
            <InventoryScreen life={life} onBack={() => setScreen('diary')} onChange={(l) => { setLife(l); Save.saveLife(l); }} />
          )}
          {screen === 'jobs' && life && (
            <JobsScreen
              life={life}
              onBack={() => setScreen('diary')}
              onQuit={() => { apply(settle(quitJob(life), profile)); setScreen('diary'); }}
              onApply={(id) => { const r = applyForJob(life, id); haptic(r.hired ? 'heavy' : 'light'); apply(settle(r.state, profile)); setScreen('diary'); }}
            />
          )}
          {screen === 'ending' && life && end && (
            <EndingScreen life={life} {...end} onRead={() => setScreen('diary')} onAgain={() => setScreen('new')} onMenu={() => setScreen('menu')} onHeir={continueAsHeir} />
          )}
          {screen === 'book' && <BookScreen profile={profile} onBack={() => setScreen('menu')} />}
          {screen === 'ach' && <AchievementsScreen profile={profile} onBack={() => setScreen('menu')} />}
          {screen === 'lang' && <LanguageScreen
              onBack={() => setScreen('menu')}
              onPick={(l) => { setLang(l); Save.saveLang(l); }}
              sound={sound}
              onSound={(snd) => { setSound(snd); setSoundPrefs(snd); Save.saveSound(snd); if (snd.sfx) playSfx('tap'); }}
            />}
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
