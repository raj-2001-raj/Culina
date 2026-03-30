import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const COLORS = {
  bg: '#020617',
  card: 'rgba(255,255,255,0.03)',
  cardBorder: 'rgba(255,255,255,0.05)',
  green: '#22c55e',
  greenBg: 'rgba(34,197,94,0.1)',
  amber: '#f59e0b',
  amberBg: 'rgba(245,158,11,0.1)',
  blue: '#3b82f6',
  blueBg: 'rgba(59,130,246,0.1)',
  purple: '#a855f7',
  purpleBg: 'rgba(168,85,247,0.1)',
  red: '#ef4444',
  redBg: 'rgba(239,68,68,0.1)',
  text: '#ffffff',
  textSecondary: '#94a3b8',
  textMuted: '#64748b',
  border: 'rgba(255,255,255,0.05)',
};

export default function Dashboard() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good morning! 👋</Text>
            <Text style={styles.subtitle}>Your kitchen report for today</Text>
          </View>
          <View style={styles.aiBadge}>
            <Ionicons name="sparkles" size={14} color={COLORS.green} />
            <Text style={styles.aiBadgeText}>AI Active</Text>
          </View>
        </View>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          {[
            { icon: 'cube', label: 'Items Tracked', value: '47', sub: '+3 today', color: COLORS.green, bgColor: COLORS.greenBg },
            { icon: 'alarm', label: 'Expiring Soon', value: '3', sub: 'within 2 days', color: COLORS.amber, bgColor: COLORS.amberBg },
            { icon: 'wallet', label: 'Waste Saved', value: '€23', sub: 'this week', color: COLORS.blue, bgColor: COLORS.blueBg },
            { icon: 'restaurant', label: 'Meal Plan', value: '5/7', sub: 'days planned', color: COLORS.purple, bgColor: COLORS.purpleBg },
          ].map((stat, i) => (
            <View key={i} style={styles.statCard}>
              <View style={[styles.statIcon, { backgroundColor: stat.bgColor }]}>
                <Ionicons name={stat.icon as any} size={18} color={stat.color} />
              </View>
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
              <Text style={[styles.statSub, { color: stat.color }]}>{stat.sub}</Text>
            </View>
          ))}
        </View>

        {/* Expiring Items */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>⚠️ Use These First</Text>
          {[
            { item: '🥬 Spinach', exp: 'Expires tomorrow', urgent: true },
            { item: '🍅 Tomatoes (4)', exp: 'Expires in 2 days', urgent: false },
            { item: '🥛 Oat Milk', exp: 'Expires in 3 days', urgent: false },
          ].map((item, i) => (
            <View key={i} style={styles.listItem}>
              <Text style={styles.listItemText}>{item.item}</Text>
              <Text style={[styles.listItemSub, item.urgent && { color: COLORS.red }]}>
                {item.exp}
              </Text>
            </View>
          ))}
        </View>

        {/* AI Meal Suggestion */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🍽️ Tonight&apos;s AI Suggestion</Text>
          <View style={styles.mealCard}>
            <Text style={styles.mealTitle}>Spinach & Tomato Pesto Pasta</Text>
            <Text style={styles.mealSub}>Uses 2 expiring items · 25 min · 520 kcal</Text>
            <View style={styles.macroRow}>
              <Text style={styles.macro}>🥦 Protein: 22g</Text>
              <Text style={styles.macro}>🍞 Carbs: 65g</Text>
              <Text style={styles.macro}>🥑 Fat: 18g</Text>
            </View>
            <TouchableOpacity style={styles.cookBtn}>
              <Ionicons name="play" size={16} color={COLORS.green} />
              <Text style={styles.cookBtnText}>Start Cooking Guide</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionsRow}>
            <TouchableOpacity
              style={styles.actionBtn}
              onPress={() => router.push('/camera-setup')}
            >
              <Ionicons name="camera" size={24} color={COLORS.green} />
              <Text style={styles.actionLabel}>Camera Setup</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.actionBtn}
              onPress={() => router.push('/auto-order')}
            >
              <Ionicons name="cart" size={24} color={COLORS.amber} />
              <Text style={styles.actionLabel}>Auto-Order</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionBtn}>
              <Ionicons name="bar-chart" size={24} color={COLORS.blue} />
              <Text style={styles.actionLabel}>Reports</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 20,
  },
  greeting: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.text,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.textMuted,
    marginTop: 4,
  },
  aiBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: COLORS.greenBg,
  },
  aiBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.green,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    gap: 10,
  },
  statCard: {
    width: '47.5%',
    backgroundColor: COLORS.card,
    borderColor: COLORS.cardBorder,
    borderWidth: 1,
    borderRadius: 20,
    padding: 16,
  },
  statIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  statValue: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.text,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  statSub: {
    fontSize: 11,
    marginTop: 4,
    fontWeight: '600',
  },
  section: {
    paddingHorizontal: 20,
    marginTop: 28,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 12,
  },
  listItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    backgroundColor: COLORS.card,
    borderRadius: 16,
    marginBottom: 8,
    borderColor: COLORS.cardBorder,
    borderWidth: 1,
  },
  listItemText: {
    fontSize: 14,
    color: COLORS.text,
    fontWeight: '500',
  },
  listItemSub: {
    fontSize: 12,
    color: COLORS.textMuted,
  },
  mealCard: {
    backgroundColor: COLORS.greenBg,
    borderColor: 'rgba(34,197,94,0.15)',
    borderWidth: 1,
    borderRadius: 20,
    padding: 20,
  },
  mealTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 4,
  },
  mealSub: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginBottom: 12,
  },
  macroRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 16,
  },
  macro: {
    fontSize: 12,
    color: COLORS.textMuted,
  },
  cookBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    borderRadius: 14,
    backgroundColor: 'rgba(34,197,94,0.15)',
  },
  cookBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.green,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  actionBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 20,
    backgroundColor: COLORS.card,
    borderColor: COLORS.cardBorder,
    borderWidth: 1,
    borderRadius: 20,
  },
  actionLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
});
