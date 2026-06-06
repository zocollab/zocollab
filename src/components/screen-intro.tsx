// src/components/screen-intro.tsx
import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import { Colors } from '@/constants/colors';

type Props = {
  /** Icon for the default blue-tint badge. Ignored when `badge` is provided. */
  icon?: keyof typeof Ionicons.glyphMap;
  eyebrow: string;
  title: string;
  description: string;
  /** Custom badge node (e.g. a gradient badge) replacing the default icon badge. */
  badge?: React.ReactNode;
};

/**
 * Shared intro block for the form screens: a left icon badge with the eyebrow +
 * title stacked beside it (horizontal row, matching Figma), then a full-width
 * description below.
 */
export function ScreenIntro({ icon, eyebrow, title, description, badge }: Props) {
  return (
    <View>
      <View style={styles.row}>
        {badge ?? (
          <View style={styles.badge}>
            <Ionicons name={icon ?? 'ellipse'} size={20} color={Colors.primary} />
          </View>
        )}
        <View style={styles.headingCol}>
          <Text style={styles.eyebrow}>{eyebrow}</Text>
          <Text style={styles.title}>{title}</Text>
        </View>
      </View>
      <Text style={styles.description}>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  badge: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary + '26',
  },
  headingCol: { flex: 1 },
  eyebrow: { color: Colors.textMuted, fontSize: 12, fontWeight: '700', letterSpacing: 1 },
  title: { color: Colors.textPrimary, fontSize: 22, fontWeight: '800', marginTop: 2 },
  description: { color: Colors.textMuted, fontSize: 14, marginTop: 14, lineHeight: 20 },
});
