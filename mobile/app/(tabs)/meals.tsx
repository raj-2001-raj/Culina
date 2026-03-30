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
  amberBg: 'rgba(245,158,11,0.1)',
  text: '#ffffff',
  textSecondary: '#94a3b8',
  textMuted: '#64748b',
};

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const meals = [
  { day: 'Mon', meal: '🍝 Spinach Pesto Pasta', cals: '520 kcal', time: '25 min', uses: 'Uses: Spinach, Tomatoes' },
  { day: 'Tue', meal: '🥑 Avocado & Egg Toast', cals: '380 kcal', time: '15 min', uses: 'Uses: Avocado, Eggs, Bread' },
  { day: 'Wed', meal: '🍗 Grilled Chicken Salad', cals: '450 kcal', time: '20 min', uses: 'Uses: Chicken, Tomatoes' },
  { day: 'Thu', meal: '🧀 Parmesan Risotto', cals: '490 kcal', time: '30 min', uses: 'Uses: Parmesan, Olive Oil' },
  { day: 'Fri', meal: '🥚 Shakshuka', cals: '410 kcal', time: '25 min', uses: 'Uses: Eggs, Tomatoes' },
  { day: 'Sat', meal: '🍕 Homemade Pizza', cals: '650 kcal', time: '40 min', uses: 'AI Suggestion' },
  { day: 'Sun', meal: '🍲 Weekly Prep Soup', cals: '320 kcal', time: '35 min', uses: 'Uses leftover vegetables' },
];

export default function Meals() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Weekly Meal Plan</Text>
          <Text style={styles.subtitle}>AI-optimized for your inventory & goals</Text>
        </View>

        {/* Weekly Summary */}
        <View style={styles.summaryRow}>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryValue}>3,220</Text>
            <Text style={styles.summaryLabel}>Avg daily kcal</Text>
          </View>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryValue}>€47</Text>
            <Text style={styles.summaryLabel}>Est. cost</Text>
          </View>
          <View style={styles.summaryCard}>
            <Text style={[styles.summaryValue, { color: COLORS.green }]}>0</Text>
            <Text style={styles.summaryLabel}>Items wasted</Text>
          </View>
        </View>

        {/* Day Tabs */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.dayRow}>
          {days.map((day, i) => (
            <TouchableOpacity
              key={i}
              style={[styles.dayChip, i === 0 && styles.dayChipActive]}
            >
              <Text style={[styles.dayText, i === 0 && styles.dayTextActive]}>{day}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Meals */}
        <View style={styles.mealList}>
          {meals.map((meal, i) => (
            <TouchableOpacity key={i} style={styles.mealCard}>
              <View style={styles.mealHeader}>
                <Text style={styles.mealDay}>{meal.day}</Text>
                <Text style={styles.mealTime}>⏱️ {meal.time}</Text>
              </View>
              <Text style={styles.mealTitle}>{meal.meal}</Text>
              <View style={styles.mealFooter}>
                <Text style={styles.mealCals}>{meal.cals}</Text>
                <Text style={styles.mealUses}>{meal.uses}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Regenerate Button */}
        <View style={styles.regenSection}>
          <TouchableOpacity style={styles.regenBtn}>
            <Ionicons name="refresh" size={18} color={COLORS.green} />
            <Text style={styles.regenText}>Regenerate Meal Plan</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  header: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 16 },
  title: { fontSize: 24, fontWeight: '800', color: COLORS.text },
  subtitle: { fontSize: 13, color: COLORS.textMuted, marginTop: 4 },
  summaryRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    gap: 8,
    marginBottom: 16,
  },
  summaryCard: {
    flex: 1,
    padding: 14,
    backgroundColor: COLORS.card,
    borderColor: COLORS.cardBorder,
    borderWidth: 1,
    borderRadius: 16,
    alignItems: 'center',
  },
  summaryValue: { fontSize: 20, fontWeight: '800', color: COLORS.text },
  summaryLabel: { fontSize: 11, color: COLORS.textMuted, marginTop: 2 },
  dayRow: { paddingHorizontal: 16, marginBottom: 16 },
  dayChip: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: COLORS.card,
    borderColor: COLORS.cardBorder,
    borderWidth: 1,
    marginRight: 8,
  },
  dayChipActive: { backgroundColor: COLORS.greenBg, borderColor: 'rgba(34,197,94,0.3)' },
  dayText: { fontSize: 13, fontWeight: '600', color: COLORS.textMuted },
  dayTextActive: { color: COLORS.green },
  mealList: { paddingHorizontal: 20, gap: 10 },
  mealCard: {
    padding: 18,
    backgroundColor: COLORS.card,
    borderColor: COLORS.cardBorder,
    borderWidth: 1,
    borderRadius: 20,
  },
  mealHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  mealDay: { fontSize: 12, fontWeight: '700', color: COLORS.green, textTransform: 'uppercase', letterSpacing: 1 },
  mealTime: { fontSize: 12, color: COLORS.textMuted },
  mealTitle: { fontSize: 17, fontWeight: '700', color: COLORS.text, marginBottom: 8 },
  mealFooter: { flexDirection: 'row', justifyContent: 'space-between' },
  mealCals: { fontSize: 13, fontWeight: '600', color: COLORS.textSecondary },
  mealUses: { fontSize: 12, color: COLORS.textMuted },
  regenSection: { paddingHorizontal: 20, marginTop: 20 },
  regenBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 16,
    borderRadius: 18,
    backgroundColor: COLORS.greenBg,
  },
  regenText: { fontSize: 15, fontWeight: '600', color: COLORS.green },
});
