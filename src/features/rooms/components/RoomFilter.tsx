import React from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import AppText from '@/src/components/common/AppText';
import { radius, spacing } from '@/src/theme';
import { RoomFilters, SortOption } from '@/src/types/room';

interface RoomFilterProps {
  visible: boolean;
  filters: RoomFilters;
  onClose: () => void;
  onChange: (filters: RoomFilters) => void;
}

const SORT_OPTIONS: { value: SortOption; label: string; icon: string }[] = [
  { value: 'featured', label: 'Destacados', icon: '⭐' },
  { value: 'price-asc', label: 'Precio: menor a mayor', icon: '↑' },
  { value: 'price-desc', label: 'Precio: mayor a menor', icon: '↓' },
  { value: 'rating', label: 'Mejor valorados', icon: '🏆' },
];

const PRICE_OPTIONS = [
  { max: null, label: 'Cualquier precio' },
  { max: 100, label: 'Hasta $100' },
  { max: 200, label: 'Hasta $200' },
  { max: 300, label: 'Hasta $300' },
  { max: 500, label: 'Hasta $500' },
];

const CAPACITY_OPTIONS = [
  { value: null, label: 'Cualquiera' },
  { value: 1, label: '1+' },
  { value: 2, label: '2+' },
  { value: 3, label: '3+' },
  { value: 4, label: '4+' },
];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={styles.section}>
      <AppText style={styles.sectionTitle}>{title}</AppText>
      <View style={styles.optionsRow}>{children}</View>
    </View>
  );
}

function OptionChip({
  label,
  active,
  onPress,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.optionChip, active && styles.optionChipActive]}
    >
      <AppText style={[styles.optionLabel, active && styles.optionLabelActive]}>
        {label}
      </AppText>
    </Pressable>
  );
}

export default function RoomFilter({ visible, filters, onClose, onChange }: RoomFilterProps) {
  function setSort(sortBy: SortOption) {
    onChange({ ...filters, sortBy });
  }

  function setMaxPrice(maxPrice: number | null) {
    onChange({ ...filters, maxPrice });
  }

  function setCapacity(capacity: number | null) {
    onChange({ ...filters, capacity });
  }

  function handleReset() {
    onChange({
      search: filters.search,
      category: filters.category,
      sortBy: 'featured',
      maxPrice: null,
      capacity: null,
    });
  }

  const activeCount = [
    filters.sortBy !== 'featured' ? 1 : 0,
    filters.maxPrice !== null ? 1 : 0,
    filters.capacity !== null ? 1 : 0,
  ].reduce((a, b) => a + b, 0);

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      <Pressable style={styles.overlay} onPress={onClose} />

      <View style={styles.sheet}>
        {/* Handle */}
        <View style={styles.handle} />

        {/* Header */}
        <View style={styles.header}>
          <AppText style={styles.headerTitle}>Filtrar y ordenar</AppText>
          <Pressable onPress={onClose} style={styles.closeBtn}>
            <AppText style={styles.closeBtnText}>✕</AppText>
          </Pressable>
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.body}>
          {/* Sort */}
          <Section title="Ordenar por">
            {SORT_OPTIONS.map((opt) => (
              <OptionChip
                key={opt.value}
                label={`${opt.icon} ${opt.label}`}
                active={filters.sortBy === opt.value}
                onPress={() => setSort(opt.value)}
              />
            ))}
          </Section>

          {/* Price */}
          <Section title="Precio máximo por noche">
            {PRICE_OPTIONS.map((opt) => (
              <OptionChip
                key={opt.label}
                label={opt.label}
                active={filters.maxPrice === opt.max}
                onPress={() => setMaxPrice(opt.max)}
              />
            ))}
          </Section>

          {/* Capacity */}
          <Section title="Capacidad mínima">
            {CAPACITY_OPTIONS.map((opt) => (
              <OptionChip
                key={opt.label}
                label={opt.label}
                active={filters.capacity === opt.value}
                onPress={() => setCapacity(opt.value)}
              />
            ))}
          </Section>
        </ScrollView>

        {/* Footer */}
        <View style={styles.footer}>
          {activeCount > 0 && (
            <Pressable style={styles.resetBtn} onPress={handleReset}>
              <AppText style={styles.resetText}>Limpiar filtros ({activeCount})</AppText>
            </Pressable>
          )}
          <Pressable style={styles.applyBtn} onPress={onClose}>
            <AppText style={styles.applyText}>Ver resultados</AppText>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  sheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '80%',
    paddingBottom: 32,
  },
  handle: {
    width: 40,
    height: 4,
    backgroundColor: '#D1D5DB',
    borderRadius: 999,
    alignSelf: 'center',
    marginTop: 12,
    marginBottom: 8,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#111827',
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 999,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeBtnText: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '700',
  },
  body: {
    padding: spacing.lg,
    gap: spacing.xl,
  },
  section: {
    gap: spacing.sm,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#374151',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  optionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  optionChip: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: radius.md,
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  optionChipActive: {
    backgroundColor: '#1F4E78',
    borderColor: '#1F4E78',
  },
  optionLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#374151',
  },
  optionLabelActive: {
    color: '#FFFFFF',
  },
  footer: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    gap: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  resetBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    alignItems: 'center',
  },
  resetText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
  },
  applyBtn: {
    flex: 2,
    paddingVertical: 14,
    borderRadius: radius.md,
    backgroundColor: '#1F4E78',
    alignItems: 'center',
  },
  applyText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
