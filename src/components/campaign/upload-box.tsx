// src/components/campaign/upload-box.tsx
import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Colors } from '@/constants/colors';

type Props = {
  uri: string | null;
  fileName: string | null;
  onPick: () => void;
  onRemove: () => void;
};

export function UploadBox({ uri, fileName, onPick, onRemove }: Props) {
  if (uri) {
    return (
      <View style={styles.fileRow}>
        <View style={styles.thumb}>
          <Ionicons name="image" size={20} color={Colors.textMuted} />
        </View>
        <View style={styles.fileInfo}>
          <Text style={styles.fileName} numberOfLines={1}>{fileName ?? 'image'}</Text>
          <Text style={styles.fileMeta}>Completed</Text>
        </View>
        <Pressable onPress={onRemove} hitSlop={10}>
          <Ionicons name="close" size={20} color={Colors.textMuted} />
        </Pressable>
      </View>
    );
  }
  return (
    <Pressable onPress={onPick} style={styles.drop}>
      <View style={styles.cloud}>
        <Ionicons name="cloud-upload-outline" size={22} color={Colors.textMuted} />
      </View>
      <Text style={styles.dropTitle}>Drop images here</Text>
      <Text style={styles.dropSub}>Support JPG, PNG up to 10MB</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  drop: {
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: 'rgba(255,255,255,0.2)',
    borderRadius: 16,
    paddingVertical: 28,
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(255,255,255,0.03)',
  },
  cloud: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.card },
  dropTitle: { color: Colors.textPrimary, fontSize: 14, fontWeight: '600' },
  dropSub: { color: Colors.textMuted, fontSize: 12 },
  fileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: 16,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.inputBorder,
  },
  thumb: { width: 40, height: 40, borderRadius: 8, alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.inputBg },
  fileInfo: { flex: 1 },
  fileName: { color: Colors.textPrimary, fontSize: 13, fontWeight: '600' },
  fileMeta: { color: Colors.textMuted, fontSize: 11 },
});
