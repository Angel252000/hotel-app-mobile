import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Animated,
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { router } from 'expo-router';

import ScreenContainer from '@/src/components/common/ScreenContainer';
import AppText from '@/src/components/common/AppText';
import { RoomCard, RoomCategoryChip, RoomFilter } from '@/src/features/rooms';
import { spacing, radius } from '@/src/theme';
import { Room, RoomFilters } from '@/src/types/room';
import { filterRooms, getAvailableRooms } from '@/src/services/roomService';
import { ROOM_CATEGORIES } from '@/src/constants/mockData';

const DEFAULT_FILTERS: RoomFilters = {
  search: '',
  category: null,
  sortBy: 'featured',
  maxPrice: null,
  capacity: null,
};

function ExploreHeader() {
  const fade = useRef(new Animated.Value(0)).current;
  const slide = useRef(new Animated.Value(-12)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fade, { toValue: 1, duration: 500, useNativeDriver: true }),
      Animated.timing(slide, { toValue: 0, duration: 500, useNativeDriver: true }),
    ]).start();
  }, [fade, slide]);

  return (
    <Animated.View style={[styles.header, { opacity: fade, transform: [{ translateY: slide }] }]}>
      <View>
        <AppText style={styles.headerTitle}>Explorar</AppText>
        <AppText style={styles.headerSubtitle}>Encuentra tu habitación ideal</AppText>
      </View>
      <View style={styles.headerBadge}>
        <AppText style={styles.headerBadgeText}>🏨 Hotel</AppText>
      </View>
    </Animated.View>
  );
}

function SearchBar({
  value,
  onChange,
}: {
  value: string;
  onChange: (text: string) => void;
}) {
  return (
    <View style={styles.searchContainer}>
      <AppText style={styles.searchIcon}>🔍</AppText>
      <TextInput
        style={styles.searchInput}
        placeholder="Buscar habitaciones, amenidades..."
        placeholderTextColor="#9CA3AF"
        value={value}
        onChangeText={onChange}
        returnKeyType="search"
      />
      {value.length > 0 && (
        <Pressable onPress={() => onChange('')} style={styles.clearBtn}>
          <AppText style={styles.clearBtnText}>✕</AppText>
        </Pressable>
      )}
    </View>
  );
}

function EmptyState({ onClear }: { onClear: () => void }) {
  return (
    <View style={styles.emptyState}>
      <AppText style={styles.emptyIcon}>🔍</AppText>
      <AppText style={styles.emptyTitle}>Sin resultados</AppText>
      <AppText style={styles.emptyDesc}>
        No encontramos habitaciones con esos criterios. Intenta con otros filtros.
      </AppText>
      <Pressable style={styles.emptyBtn} onPress={onClear}>
        <AppText style={styles.emptyBtnText}>Limpiar filtros</AppText>
      </Pressable>
    </View>
  );
}

export default function ExploreScreen() {
  const [filters, setFilters] = useState<RoomFilters>(DEFAULT_FILTERS);
  const [filterVisible, setFilterVisible] = useState(false);
  const [listAnim] = useState(new Animated.Value(0));

  const allRooms = useMemo(() => getAvailableRooms(), []);

  const filtered = useMemo(() => filterRooms(allRooms, filters), [allRooms, filters]);

  useEffect(() => {
    listAnim.setValue(0);
    Animated.timing(listAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [filtered.length, listAnim]);

  function handleRoomPress(room: Room) {
    router.push(`/room/${room.id}` as any);
  }

  function handleCategoryPress(cat: string) {
    setFilters((prev) => ({
      ...prev,
      category: cat === 'Todos' ? null : cat === prev.category ? null : cat,
    }));
  }

  function handleClearFilters() {
    setFilters(DEFAULT_FILTERS);
  }

  const activeFilterCount = [
    filters.sortBy !== 'featured' ? 1 : 0,
    filters.maxPrice !== null ? 1 : 0,
    filters.capacity !== null ? 1 : 0,
  ].reduce((a, b) => a + b, 0);

  const activeCategory = filters.category ?? 'Todos';

  return (
    <ScreenContainer style={styles.screen}>
      <ExploreHeader />

      <SearchBar
        value={filters.search}
        onChange={(text) => setFilters((prev) => ({ ...prev, search: text }))}
      />

      {/* Categories + Filter button */}
      <View style={styles.controlsRow}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categories}
          style={styles.categoriesScroll}
        >
          {ROOM_CATEGORIES.map((cat) => (
            <RoomCategoryChip
              key={cat}
              label={cat}
              isActive={activeCategory === cat}
              onPress={() => handleCategoryPress(cat)}
            />
          ))}
        </ScrollView>

        <Pressable
          style={[styles.filterBtn, activeFilterCount > 0 && styles.filterBtnActive]}
          onPress={() => setFilterVisible(true)}
        >
          <AppText style={[styles.filterBtnText, activeFilterCount > 0 && styles.filterBtnTextActive]}>
            ⚙️ {activeFilterCount > 0 ? activeFilterCount : ''}
          </AppText>
        </Pressable>
      </View>

      {/* Stats */}
      <View style={styles.statsRow}>
        <AppText style={styles.statsText}>
          {filtered.length} habitación{filtered.length !== 1 ? 'es' : ''} disponible{filtered.length !== 1 ? 's' : ''}
        </AppText>
        {(filters.category || activeFilterCount > 0 || filters.search) && (
          <Pressable onPress={handleClearFilters}>
            <AppText style={styles.clearAllText}>Limpiar todo</AppText>
          </Pressable>
        )}
      </View>

      {/* Room List */}
      <Animated.View style={[styles.list, { opacity: listAnim }]}>
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <RoomCard room={item} onPress={handleRoomPress} />
          )}
          ListEmptyComponent={<EmptyState onClear={handleClearFilters} />}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
        />
      </Animated.View>

      <RoomFilter
        visible={filterVisible}
        filters={filters}
        onClose={() => setFilterVisible(false)}
        onChange={setFilters}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  screen: {
    padding: 0,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#111827',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
    marginTop: 2,
  },
  headerBadge: {
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: '#BFDBFE',
  },
  headerBadgeText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1D4ED8',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: radius.lg,
    marginHorizontal: spacing.md,
    marginBottom: spacing.md,
    paddingHorizontal: spacing.md,
    paddingVertical: 2,
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#111827',
    paddingVertical: 12,
  },
  clearBtn: {
    padding: 4,
  },
  clearBtnText: {
    fontSize: 13,
    color: '#9CA3AF',
    fontWeight: '700',
  },
  controlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  categoriesScroll: {
    flex: 1,
  },
  categories: {
    paddingLeft: spacing.md,
    paddingRight: spacing.sm,
    alignItems: 'center',
  },
  filterBtn: {
    marginRight: spacing.md,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: radius.md,
    backgroundColor: '#F3F4F6',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    minWidth: 44,
    alignItems: 'center',
  },
  filterBtnActive: {
    backgroundColor: '#1F4E78',
    borderColor: '#1F4E78',
  },
  filterBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#374151',
  },
  filterBtnTextActive: {
    color: '#FFFFFF',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.sm,
  },
  statsText: {
    fontSize: 13,
    color: '#6B7280',
    fontWeight: '600',
  },
  clearAllText: {
    fontSize: 13,
    color: '#2563EB',
    fontWeight: '600',
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xl,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 48,
    paddingHorizontal: 24,
    gap: 12,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 8,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1F2937',
  },
  emptyDesc: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 22,
  },
  emptyBtn: {
    marginTop: 8,
    backgroundColor: '#1F4E78',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: radius.md,
  },
  emptyBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
});
