import { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, TextInput, Alert } from 'react-native';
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

const features = [
  {
    icon: 'trending-down' as const,
    title: 'Threshold Replenishment',
    desc: 'Automatically reorders when items hit your custom minimum level.',
  },
  {
    icon: 'pricetag' as const,
    title: 'Multi-Retailer Comparison',
    desc: 'Compares prices across Amazon, Esselunga, Carrefour & more.',
  },
  {
    icon: 'swap-horizontal' as const,
    title: 'Smart Substitutions',
    desc: 'Suggests budget or dietary alternatives when preferred items are unavailable.',
  },
  {
    icon: 'shield-checkmark' as const,
    title: 'Full Control',
    desc: 'Choose Full-Auto, One-Tap Approve, or Manual Review for every order.',
  },
];

const mockOrder = [
  { name: 'Whole Milk 1L', qty: 2, price: '€1.89', store: 'Esselunga' },
  { name: 'Eggs (12)', qty: 1, price: '€2.49', store: 'Carrefour' },
  { name: 'Spinach 200g', qty: 3, price: '€1.29', store: 'Esselunga' },
  { name: 'Chicken Breast 500g', qty: 1, price: '€4.99', store: 'Amazon Fresh' },
  { name: 'Brown Rice 1kg', qty: 1, price: '€2.19', store: 'Carrefour' },
];

export default function AutoOrderScreen() {
  const [email, setEmail] = useState('');
  const [joined, setJoined] = useState(false);

  const handleJoin = () => {
    if (!email.includes('@')) {
      Alert.alert('Invalid Email', 'Please enter a valid email address.');
      return;
    }
    setJoined(true);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Badge */}
        <View style={styles.badgeRow}>
          <View style={styles.badge}>
            <Ionicons name="time" size={14} color={COLORS.amber} />
            <Text style={styles.badgeText}>Coming Soon — Q1 2025</Text>
          </View>
        </View>

        <Text style={styles.heading}>Agentic Auto-Order</Text>
        <Text style={styles.subheading}>
          Culina detects low stock and orders groceries on your behalf — with full control over every decision.
        </Text>

        {/* Features */}
        <View style={styles.featureGrid}>
          {features.map((f, i) => (
            <View key={i} style={styles.featureCard}>
              <View style={styles.featureIcon}>
                <Ionicons name={f.icon} size={20} color={COLORS.amber} />
              </View>
              <Text style={styles.featureTitle}>{f.title}</Text>
              <Text style={styles.featureDesc}>{f.desc}</Text>
            </View>
          ))}
        </View>

        {/* Mock Order */}
        <View style={styles.mockSection}>
          <Text style={styles.sectionTitle}>Preview: Smart Order</Text>
          {mockOrder.map((item, i) => (
            <View key={i} style={styles.orderRow}>
              <View style={styles.orderLeft}>
                <Text style={styles.orderName}>{item.name}</Text>
                <Text style={styles.orderMeta}>x{item.qty} · {item.store}</Text>
              </View>
              <Text style={styles.orderPrice}>{item.price}</Text>
            </View>
          ))}

          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Estimated Total</Text>
            <Text style={styles.totalPrice}>€12.85</Text>
          </View>

          <TouchableOpacity style={styles.disabledBtn} disabled>
            <Ionicons name="lock-closed" size={16} color={COLORS.textMuted} />
            <Text style={styles.disabledBtnText}>Approve & Order — Coming Soon</Text>
          </TouchableOpacity>
        </View>

        {/* Waitlist */}
        <View style={styles.waitlistSection}>
          <Text style={styles.sectionTitle}>Be the First to Know</Text>
          <Text style={styles.waitlistDesc}>
            Join the waitlist and get early access when auto-ordering launches.
          </Text>

          {joined ? (
            <View style={styles.successCard}>
              <Ionicons name="checkmark-circle" size={32} color={COLORS.green} />
              <Text style={styles.successText}>You're on the list! 🎉</Text>
              <Text style={styles.successSub}>We'll notify you when auto-order is live.</Text>
            </View>
          ) : (
            <View style={styles.inputRow}>
              <TextInput
                style={styles.input}
                placeholder="your@email.com"
                placeholderTextColor={COLORS.textMuted}
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
              />
              <TouchableOpacity style={styles.joinBtn} onPress={handleJoin}>
                <Text style={styles.joinBtnText}>Join</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  badgeRow: { alignItems: 'center', paddingTop: 16 },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.amberBg,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 99,
    borderWidth: 1,
    borderColor: 'rgba(245,158,11,0.2)',
  },
  badgeText: { fontSize: 12, fontWeight: '700', color: COLORS.amber },
  heading: {
    textAlign: 'center',
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.text,
    marginTop: 14,
    paddingHorizontal: 20,
  },
  subheading: {
    textAlign: 'center',
    fontSize: 14,
    color: COLORS.textMuted,
    lineHeight: 22,
    marginTop: 8,
    paddingHorizontal: 30,
    marginBottom: 24,
  },

  featureGrid: { paddingHorizontal: 20, gap: 10 },
  featureCard: {
    padding: 18,
    backgroundColor: COLORS.card,
    borderColor: COLORS.cardBorder,
    borderWidth: 1,
    borderRadius: 18,
  },
  featureIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: COLORS.amberBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  featureTitle: { fontSize: 15, fontWeight: '700', color: COLORS.text, marginBottom: 4 },
  featureDesc: { fontSize: 13, color: COLORS.textMuted, lineHeight: 20 },

  mockSection: {
    marginTop: 28,
    marginHorizontal: 20,
    padding: 18,
    backgroundColor: COLORS.card,
    borderColor: COLORS.cardBorder,
    borderWidth: 1,
    borderRadius: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 14,
  },
  orderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.04)',
  },
  orderLeft: { flex: 1 },
  orderName: { fontSize: 14, fontWeight: '600', color: COLORS.text },
  orderMeta: { fontSize: 12, color: COLORS.textMuted, marginTop: 2 },
  orderPrice: { fontSize: 14, fontWeight: '700', color: COLORS.green },

  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 14,
    marginTop: 6,
  },
  totalLabel: { fontSize: 15, fontWeight: '700', color: COLORS.text },
  totalPrice: { fontSize: 17, fontWeight: '800', color: COLORS.green },

  disabledBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 16,
    paddingVertical: 14,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
  },
  disabledBtnText: { fontSize: 14, fontWeight: '600', color: COLORS.textMuted },

  waitlistSection: {
    marginTop: 28,
    marginHorizontal: 20,
    padding: 18,
    backgroundColor: COLORS.card,
    borderColor: COLORS.cardBorder,
    borderWidth: 1,
    borderRadius: 20,
  },
  waitlistDesc: {
    fontSize: 13,
    color: COLORS.textMuted,
    lineHeight: 20,
    marginBottom: 16,
  },
  inputRow: { flexDirection: 'row', gap: 10 },
  input: {
    flex: 1,
    height: 48,
    paddingHorizontal: 16,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
    color: COLORS.text,
    fontSize: 14,
  },
  joinBtn: {
    height: 48,
    paddingHorizontal: 24,
    borderRadius: 14,
    backgroundColor: COLORS.amber,
    alignItems: 'center',
    justifyContent: 'center',
  },
  joinBtnText: { fontSize: 14, fontWeight: '700', color: '#020617' },

  successCard: {
    alignItems: 'center',
    paddingVertical: 20,
    gap: 6,
  },
  successText: { fontSize: 17, fontWeight: '700', color: COLORS.text },
  successSub: { fontSize: 13, color: COLORS.textMuted },
});
