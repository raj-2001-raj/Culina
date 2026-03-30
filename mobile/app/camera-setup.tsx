import { useState } from 'react';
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
  blue: '#3b82f6',
  text: '#ffffff',
  textSecondary: '#94a3b8',
  textMuted: '#64748b',
};

const steps = [
  {
    title: 'Choose Your Camera',
    icon: 'camera' as const,
    content: [
      { icon: 'hardware-chip' as const, title: 'USB Webcam — €15-40', desc: 'Simple USB webcam mounted inside fridge. Best for beginners. Plug & play setup.' },
      { icon: 'wifi' as const, title: 'IP Camera (WiFi) — €25-60', desc: 'Wireless camera connecting over WiFi. No cable routing needed. Supports remote viewing.' },
      { icon: 'phone-portrait' as const, title: 'Old Smartphone — Free', desc: 'Repurpose an old phone as a fridge camera using our companion app. Zero cost!' },
    ],
  },
  {
    title: 'Mount Your Camera',
    icon: 'build' as const,
    content: [
      { icon: 'snow' as const, title: 'Fridge Interior (Primary)', desc: 'Top shelf, angled 45° down. Use 3M adhesive strip. Route cable through door gasket.' },
      { icon: 'storefront' as const, title: 'Pantry / Shelf (Secondary)', desc: 'Eye-level shelf facing main storage. Use wide-angle lens. Add LED strip if needed.' },
      { icon: 'alert-circle' as const, title: 'Tips', desc: 'Avoid blocking fridge light or cooling vent. Ensure WiFi signal reaches camera location.' },
    ],
  },
  {
    title: 'Connect to Culina',
    icon: 'qr-code' as const,
    content: [
      { icon: 'qr-code' as const, title: 'QR Code Pairing (10 seconds)', desc: 'Open Culina → Add Camera → Scan QR Code → Point at camera display → Connected!' },
      { icon: 'wifi' as const, title: 'WiFi Direct Setup', desc: 'Connect camera to WiFi → Open app → WiFi Search → Select camera → Confirm pairing.' },
      { icon: 'information-circle' as const, title: 'USB Users', desc: 'USB webcam on Raspberry Pi? Culina auto-detects when plugged in. Just select device.' },
    ],
  },
  {
    title: 'AI Calibration',
    icon: 'eye' as const,
    content: [
      { icon: 'grid' as const, title: 'Auto Zone Detection', desc: 'AI identifies shelf zones automatically. You\'ll see colored overlays for each zone.' },
      { icon: 'hand-left' as const, title: 'Adjust & Confirm', desc: 'Drag zone boundaries to adjust. Label custom zones like "Snack Shelf" or "Kids Section".' },
      { icon: 'sparkles' as const, title: 'AI Improves Over Time', desc: 'The system learns and improves. Better accuracy every week as it learns your kitchen.' },
    ],
  },
  {
    title: 'You\'re Live! 🎉',
    icon: 'checkmark-circle' as const,
    content: [
      { icon: 'videocam' as const, title: 'Camera Active', desc: 'Monitoring your inventory in real-time. Items detected within seconds.' },
      { icon: 'bulb' as const, title: 'AI Learning', desc: 'Identifying and cataloging all items. Building your kitchen knowledge graph.' },
      { icon: 'analytics' as const, title: 'First Report in 24 Hours', desc: 'Your first inventory report and meal suggestions arrive tomorrow morning!' },
    ],
  },
];

export default function CameraSetupScreen() {
  const [currentStep, setCurrentStep] = useState(0);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Progress */}
        <View style={styles.progressRow}>
          {steps.map((_, i) => (
            <View
              key={i}
              style={[
                styles.progressDot,
                i <= currentStep && { backgroundColor: COLORS.green },
              ]}
            />
          ))}
        </View>

        <Text style={styles.stepLabel}>Step {currentStep + 1} of {steps.length}</Text>
        <Text style={styles.title}>{steps[currentStep].title}</Text>

        {/* Content */}
        <View style={styles.contentSection}>
          {steps[currentStep].content.map((item, i) => (
            <View key={i} style={styles.contentCard}>
              <View style={styles.contentIcon}>
                <Ionicons name={item.icon} size={22} color={COLORS.green} />
              </View>
              <View style={styles.contentText}>
                <Text style={styles.contentTitle}>{item.title}</Text>
                <Text style={styles.contentDesc}>{item.desc}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Navigation */}
        <View style={styles.navRow}>
          <TouchableOpacity
            onPress={() => setCurrentStep(Math.max(0, currentStep - 1))}
            style={[styles.navBtn, currentStep === 0 && { opacity: 0.3 }]}
            disabled={currentStep === 0}
          >
            <Ionicons name="arrow-back" size={20} color={COLORS.text} />
            <Text style={styles.navBtnText}>Back</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setCurrentStep(Math.min(steps.length - 1, currentStep + 1))}
            style={[styles.navBtn, styles.navBtnPrimary]}
          >
            <Text style={styles.navBtnPrimaryText}>
              {currentStep === steps.length - 1 ? 'Done!' : 'Next'}
            </Text>
            {currentStep < steps.length - 1 && (
              <Ionicons name="arrow-forward" size={20} color="#020617" />
            )}
          </TouchableOpacity>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  progressRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
    paddingTop: 16,
    paddingBottom: 20,
  },
  progressDot: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  stepLabel: {
    textAlign: 'center',
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.green,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  title: {
    textAlign: 'center',
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.text,
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  contentSection: { paddingHorizontal: 20, gap: 12 },
  contentCard: {
    flexDirection: 'row',
    gap: 14,
    padding: 18,
    backgroundColor: COLORS.card,
    borderColor: COLORS.cardBorder,
    borderWidth: 1,
    borderRadius: 20,
  },
  contentIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: COLORS.greenBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contentText: { flex: 1 },
  contentTitle: { fontSize: 15, fontWeight: '700', color: COLORS.text, marginBottom: 4 },
  contentDesc: { fontSize: 13, color: COLORS.textMuted, lineHeight: 20 },
  navRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: 30,
    gap: 12,
  },
  navBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 16,
    borderRadius: 18,
    backgroundColor: COLORS.card,
    borderColor: COLORS.cardBorder,
    borderWidth: 1,
  },
  navBtnText: { fontSize: 15, fontWeight: '600', color: COLORS.textSecondary },
  navBtnPrimary: { backgroundColor: COLORS.green, borderColor: COLORS.green },
  navBtnPrimaryText: { fontSize: 15, fontWeight: '700', color: '#020617' },
});
