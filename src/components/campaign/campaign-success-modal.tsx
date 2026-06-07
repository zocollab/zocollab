// src/components/campaign/campaign-success-modal.tsx
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { Colors } from '@/constants/colors';

type Props = { visible: boolean; onClose: () => void };

export function CampaignSuccessModal({ visible, onClose }: Props) {
  return (
    <Modal visible={visible} transparent animationType="fade" statusBarTranslucent onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <Pressable onPress={onClose} hitSlop={10} style={styles.close}>
            <Ionicons name="close" size={20} color={Colors.textMuted} />
          </Pressable>
          <LinearGradient colors={['#36D1DC', '#1E5BFF']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.badge}>
            <Ionicons name="checkmark" size={34} color="#fff" />
          </LinearGradient>
          <Text style={styles.title}>Campaign Published{'\n'}Successfully</Text>
          <Text style={styles.body}>
            Your campaign is now visible to eligible creators. Sit back as high-quality
            proposals start rolling into your dashboard.
          </Text>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.6)', padding: 24 },
  card: {
    width: '100%',
    maxWidth: 340,
    backgroundColor: '#15181E',
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  close: { position: 'absolute', top: 14, right: 14 },
  badge: { width: 64, height: 64, borderRadius: 32, alignItems: 'center', justifyContent: 'center', marginTop: 8, marginBottom: 16 },
  title: { color: Colors.textPrimary, fontSize: 20, fontWeight: '800', textAlign: 'center' },
  body: { color: Colors.textMuted, fontSize: 13, textAlign: 'center', marginTop: 10, lineHeight: 20 },
});
