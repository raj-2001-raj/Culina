import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

const COLORS = {
  bg: '#020617',
  card: 'rgba(255,255,255,0.03)',
  cardBorder: 'rgba(255,255,255,0.05)',
  green: '#22c55e',
  greenBg: 'rgba(34,197,94,0.1)',
  amber: '#f59e0b',
  red: '#ef4444',
  text: '#ffffff',
  textSecondary: '#94a3b8',
  textMuted: '#64748b',
};

const inventoryItems = [
  { emoji: '🥛', name: 'Semi-Skimmed Milk', qty: '800ml', location: 'Fridge', expiry: 'in 3 days', status: 'ok' },
  { emoji: '🥬', name: 'Spinach', qty: '200g', location: 'Fridge', expiry: 'Tomorrow!', status: 'urgent' },
  { emoji: '🍅', name: 'Tomatoes', qty: '4 pcs', location: 'Fridge', expiry: 'in 2 days', status: 'warning' },
  { emoji: '🥚', name: 'Free-Range Eggs', qty: '8/12', location: 'Fridge', expiry: 'in 5 days', status: 'ok' },
  { emoji: '🍗', name: 'Chicken Breast', qty: '500g', location: 'Freezer', expiry: 'in 14 days', status: 'ok' },
  { emoji: '🍝', name: 'Penne Pasta', qty: '400g', location: 'Pantry', expiry: 'in 60 days', status: 'ok' },
  { emoji: '🫒', name: 'Olive Oil', qty: '500ml', location: 'Pantry', expiry: 'in 90 days', status: 'ok' },
  { emoji: '🧀', name: 'Parmesan', qty: '150g', location: 'Fridge', expiry: 'in 7 days', status: 'ok' },
  { emoji: '🍞', name: 'Whole Wheat Bread', qty: '6 slices', location: 'Pantry', expiry: 'in 2 days', status: 'warning' },
  { emoji: '🥑', name: 'Avocados', qty: '2 pcs', location: 'Counter', expiry: 'in 3 days', status: 'ok' },
];

export default function Inventory() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Kitchen Inventory</Text>
          <Text style={styles.subtitle}>{inventoryItems.length} items tracked across all locations</Text>
        </View>

        {/* Location Filters */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterRow}>
          {['All', 'Fridge', 'Freezer', 'Pantry', 'Counter'].map((loc, i) => (
            <TouchableOpacity
              key={i}
              style={[styles.filterChip, i === 0 && styles.filterChipActive]}
            >
              <Text style={[styles.filterText, i === 0 && styles.filterTextActive]}>
                {loc}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Items */}
        <View style={styles.list}>
          {inventoryItems.map((item, i) => (
            <View key={i} style={styles.itemCard}>
              <Text style={styles.itemEmoji}>{item.emoji}</Text>
              <View style={styles.itemInfo}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemDetails}>
                  {item.qty} · {item.location}
                </Text>
              </View>
              <View style={styles.itemRight}>
                <Text
                  style={[
                    styles.itemExpiry,
                    item.status === 'urgent' && { color: COLORS.red },
                    item.status === 'warning' && { color: COLORS.amber },
                  ]}
                >
                  {item.expiry}
                </Text>
                {item.status === 'urgent' && (
                  <Ionicons name="alert-circle" size={16} color={COLORS.red} />
                )}
              </View>
            </View>
          ))}
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  header: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 12 },
  title: { fontSize: 24, fontWeight: '800', color: COLORS.text },
  subtitle: { fontSize: 13, color: COLORS.textMuted, marginTop: 4 },
  filterRow: { paddingHorizontal: 16, marginBottom: 16 },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
    backgroundColor: COLORS.card,
    borderColor: COLORS.cardBorder,
    borderWidth: 1,
    marginRight: 8,
  },
  filterChipActive: {
    backgroundColor: COLORS.greenBg,
    borderColor: 'rgba(34,197,94,0.3)',
  },
  filterText: { fontSize: 13, fontWeight: '600', color: COLORS.textMuted },
  filterTextActive: { color: COLORS.green },
  list: { paddingHorizontal: 20, gap: 8 },
  itemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: COLORS.card,
    borderColor: COLORS.cardBorder,
    borderWidth: 1,
    borderRadius: 18,
    gap: 12,
  },
  itemEmoji: { fontSize: 28 },
  itemInfo: { flex: 1 },
  itemName: { fontSize: 15, fontWeight: '600', color: COLORS.text },
  itemDetails: { fontSize: 12, color: COLORS.textMuted, marginTop: 2 },
  itemRight: { alignItems: 'flex-end', gap: 4 },
  itemExpiry: { fontSize: 12, fontWeight: '600', color: COLORS.textSecondary },
});
