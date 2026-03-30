import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

const COLORS = {
  bg: '#020617',
  green: '#22c55e',
  greenBg: 'rgba(34,197,94,0.1)',
  text: '#ffffff',
  textSecondary: '#94a3b8',
  textMuted: '#64748b',
  card: 'rgba(255,255,255,0.03)',
  cardBorder: 'rgba(255,255,255,0.05)',
};

export default function Scan() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.scanArea}>
          <View style={styles.scanFrame}>
            <View style={[styles.corner, styles.topLeft]} />
            <View style={[styles.corner, styles.topRight]} />
            <View style={[styles.corner, styles.bottomLeft]} />
            <View style={[styles.corner, styles.bottomRight]} />

            <Ionicons name="scan-outline" size={80} color="rgba(34,197,94,0.3)" />
            <Text style={styles.scanText}>Point camera at barcode{'\n'}or grocery item</Text>
          </View>
        </View>

        <View style={styles.actions}>
          <Text style={styles.orText}>OR</Text>

          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="barcode-outline" size={24} color={COLORS.green} />
            <View>
              <Text style={styles.actionTitle}>Scan Barcode</Text>
              <Text style={styles.actionSub}>For packaged items</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="mic-outline" size={24} color={COLORS.green} />
            <View>
              <Text style={styles.actionTitle}>Voice Input</Text>
              <Text style={styles.actionSub}>&quot;I bought 2 kg of chicken&quot;</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="create-outline" size={24} color={COLORS.green} />
            <View>
              <Text style={styles.actionTitle}>Manual Entry</Text>
              <Text style={styles.actionSub}>Type item details</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  content: { flex: 1, paddingHorizontal: 20 },
  scanArea: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 20,
  },
  scanFrame: {
    width: 260,
    height: 260,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  corner: {
    position: 'absolute',
    width: 30,
    height: 30,
    borderColor: COLORS.green,
  },
  topLeft: { top: 0, left: 0, borderTopWidth: 3, borderLeftWidth: 3, borderTopLeftRadius: 12 },
  topRight: { top: 0, right: 0, borderTopWidth: 3, borderRightWidth: 3, borderTopRightRadius: 12 },
  bottomLeft: { bottom: 0, left: 0, borderBottomWidth: 3, borderLeftWidth: 3, borderBottomLeftRadius: 12 },
  bottomRight: { bottom: 0, right: 0, borderBottomWidth: 3, borderRightWidth: 3, borderBottomRightRadius: 12 },
  scanText: {
    color: COLORS.textMuted,
    textAlign: 'center',
    fontSize: 14,
    marginTop: 20,
    lineHeight: 22,
  },
  actions: { paddingBottom: 30, gap: 12 },
  orText: {
    textAlign: 'center',
    color: COLORS.textMuted,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 2,
    marginBottom: 4,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 16,
    backgroundColor: COLORS.card,
    borderColor: COLORS.cardBorder,
    borderWidth: 1,
    borderRadius: 18,
  },
  actionTitle: { fontSize: 15, fontWeight: '600', color: COLORS.text },
  actionSub: { fontSize: 12, color: COLORS.textMuted, marginTop: 2 },
});
