import { Platform } from 'react-native';

export const C = {
  paper: '#F3EBD8',
  paperDark: '#E8DCC0',
  line: '#D9C9A6',
  ink: '#3A2E26',
  inkSoft: '#6E5C4D',
  accent: '#8C4A2F',
  accentSoft: '#C9875F',
  green: '#5E7D4F',
  red: '#A8433A',
  gold: '#B8913A',
  night: '#2B2420',
};

export const serif = Platform.select({ ios: 'Georgia', android: 'serif', default: 'Georgia, serif' });
export const hand = Platform.select({ ios: 'Noteworthy', android: 'casual', default: '"Segoe Print", "Bradley Hand", cursive' });

export const STAT_COLORS: Record<string, string> = {
  health: '#A8433A',
  happiness: '#C9A13A',
  smarts: '#4F6F8C',
  looks: '#9A5E8C',
  morality: '#5E7D4F',
};
