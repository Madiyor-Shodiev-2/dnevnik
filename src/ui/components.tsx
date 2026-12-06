import React, { useEffect, useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { C, serif, STAT_COLORS } from './theme';

export function PaperButton({ label, onPress, kind = 'primary', disabled, style }: { label: string; onPress: () => void; kind?: 'primary' | 'ghost' | 'choice'; disabled?: boolean; style?: ViewStyle }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [s.btn, kind === 'ghost' && s.ghost, kind === 'choice' && s.choice, disabled && { opacity: 0.4 }, pressed && { transform: [{ scale: 0.98 }], opacity: 0.85 }, style]}
    >
      <Text style={[s.btnText, kind !== 'primary' && { color: C.ink }, kind === 'choice' && { textAlign: 'left' }]}>{label}</Text>
    </Pressable>
  );
}

export function StatBar({ label, value, k }: { label: string; value: number; k: string }) {
  const w = useRef(new Animated.Value(value)).current;
  useEffect(() => {
    Animated.timing(w, { toValue: value, duration: 500, useNativeDriver: false }).start();
  }, [value]);
  return (
    <View style={s.stat}>
      <Text style={s.statLabel}>{label}</Text>
      <View style={s.statTrack}>
        <Animated.View style={[s.statFill, { backgroundColor: STAT_COLORS[k] ?? C.accent, width: w.interpolate({ inputRange: [0, 100], outputRange: ['0%', '100%'] }) }]} />
      </View>
    </View>
  );
}

export function FadeIn({ children, delay = 0, style }: { children: React.ReactNode; delay?: number; style?: ViewStyle | ViewStyle[] }) {
  const a = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(a, { toValue: 1, duration: 450, delay, useNativeDriver: true }).start();
  }, []);
  return <Animated.View style={[style, { opacity: a, transform: [{ translateY: a.interpolate({ inputRange: [0, 1], outputRange: [8, 0] }) }] }]}>{children}</Animated.View>;
}

export function Header({ title, onBack, backLabel, right }: { title: string; onBack?: () => void; backLabel?: string; right?: React.ReactNode }) {
  return (
    <View style={s.header}>
      {onBack ? (
        <Pressable onPress={onBack} hitSlop={12}>
          <Text style={s.back}>‹ {backLabel}</Text>
        </Pressable>
      ) : (
        <View style={{ width: 60 }} />
      )}
      <Text style={s.headerTitle} numberOfLines={1}>{title}</Text>
      <View style={{ minWidth: 60, alignItems: 'flex-end' }}>{right}</View>
    </View>
  );
}

export const s = StyleSheet.create({
  btn: { backgroundColor: C.accent, paddingVertical: 14, paddingHorizontal: 18, borderRadius: 10, marginVertical: 6, shadowColor: '#000', shadowOpacity: 0.12, shadowRadius: 4, shadowOffset: { width: 0, height: 2 } },
  ghost: { backgroundColor: 'transparent', borderWidth: 1, borderColor: C.line, shadowOpacity: 0 },
  choice: { backgroundColor: '#FBF6EA', borderWidth: 1, borderColor: C.line, shadowOpacity: 0.05 },
  btnText: { color: '#FFF8EE', fontFamily: serif, fontSize: 17, textAlign: 'center' },
  stat: { flexDirection: 'row', alignItems: 'center', marginVertical: 2 },
  statLabel: { width: 96, fontFamily: serif, fontSize: 12, color: C.inkSoft },
  statTrack: { flex: 1, height: 6, backgroundColor: C.paperDark, borderRadius: 3, overflow: 'hidden' },
  statFill: { height: 6, borderRadius: 3 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: C.line },
  headerTitle: { fontFamily: serif, fontSize: 20, color: C.ink, flex: 1, textAlign: 'center' },
  back: { fontFamily: serif, fontSize: 16, color: C.accent, minWidth: 60 },
});
