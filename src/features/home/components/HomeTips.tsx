import React from 'react';
import { StyleSheet, View } from 'react-native';

import AppText from '@/src/components/common/AppText';
import { radius, spacing } from '@/src/theme';

const TIPS = [
  {
    icon: '🎟️',
    title: 'Reserva dining',
    desc: 'Asegura tu lugar antes de llegar.',
  },
  {
    icon: '🧳',
    title: 'Actualiza preferencias',
    desc: 'Personaliza tu experiencia.',
  },
  {
    icon: '⭐',
    title: 'Gana recompensas',
    desc: 'Cada estadía suma puntos.',
  },
];

export default function HomeTips() {
  return (
    <View style={styles.grid}>
      {TIPS.map((tip) => (
        <View key={tip.title} style={styles.item}>
          <View style={styles.card}>
            <AppText style={styles.icon}>{tip.icon}</AppText>
            <AppText style={styles.title}>{tip.title}</AppText>
            <AppText style={styles.desc}>{tip.desc}</AppText>
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -6,
    marginBottom: spacing.md ?? 16,
  },
  item: {
    width: '33.3333%',
    paddingHorizontal: 6,
    paddingBottom: 12,
  },
  card: {
    minHeight: 120,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
    borderRadius: radius.lg ?? 16,
    padding: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 28,
    marginBottom: 8,
  },
  title: {
    fontSize: 13,
    fontWeight: '800',
    color: '#1F2937',
    textAlign: 'center',
  },
  desc: {
    marginTop: 6,
    fontSize: 11,
    lineHeight: 16,
    color: '#9CA3AF',
    textAlign: 'center',
  },
});