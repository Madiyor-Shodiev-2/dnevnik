import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Lang } from '../i18n/lang';
import { emptyProfile, Profile } from '../engine/achievements';
import type { LifeState } from '../engine/types';

const K = { life: 'dnevnik.life.v1', profile: 'dnevnik.profile.v1', lang: 'dnevnik.lang' };

async function read<T>(key: string): Promise<T | null> {
  try {
    const raw = await AsyncStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export const loadLife = () => read<LifeState>(K.life);
export const saveLife = (s: LifeState | null) => (s ? AsyncStorage.setItem(K.life, JSON.stringify(s)) : AsyncStorage.removeItem(K.life));
export const loadProfile = async () => (await read<Profile>(K.profile)) ?? emptyProfile();
export const saveProfile = (p: Profile) => AsyncStorage.setItem(K.profile, JSON.stringify(p));
export const loadLang = () => AsyncStorage.getItem(K.lang) as Promise<Lang | null>;
export const saveLang = (l: Lang) => AsyncStorage.setItem(K.lang, l);
