// src/app/(app)/profile.tsx
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { SocialStatCard } from '@/components/profile/social-stat-card';
import { StatCard } from '@/components/profile/stat-card';
import { WalletCard } from '@/components/profile/wallet-card';
import { Colors } from '@/constants/colors';
import { PROFILE, SAVED_COLLAB, SOCIAL_STATS } from '@/data/profile';

const STAT_ICONS = [
  { color: Colors.primary, icon: <Ionicons name="people" size={16} color="#fff" /> },
  { color: '#00B182', icon: <MaterialCommunityIcons name="handshake" size={16} color="#fff" /> },
  { color: '#CB30E0', icon: <Ionicons name="videocam" size={16} color="#fff" /> },
];

export default function Profile() {
  const insets = useSafeAreaInsets();

  return (
    <SafeAreaView style={styles.fill} edges={['top']}>
      {/* Fixed header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profile</Text>
        <Pressable style={styles.gear} hitSlop={8} onPress={() => router.push('/settings')}>
          <Ionicons name="settings-sharp" size={20} color="#fff" />
        </Pressable>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 80 }]}
      >
        {/* Identity */}
        <View style={styles.identityRow}>
          <LinearGradient
            colors={['#FFD600', '#FF4D6D', '#C13584', '#7C5CFF']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.ring}
          >
            <Image source={{ uri: PROFILE.avatar }} style={styles.avatar} contentFit="cover" />
          </LinearGradient>

          <View style={styles.identity}>
            <View style={styles.identityText}>
              <Text style={styles.name}>{PROFILE.name}</Text>
              <Text style={styles.role}>{PROFILE.role}</Text>
              <Text style={styles.location}>{PROFILE.location}</Text>
            </View>
            <Pressable style={({ pressed }) => [styles.postCampaign, pressed && styles.pressed]}>
              <Text style={styles.postCampaignText}>Post Campaign</Text>
            </Pressable>
          </View>
        </View>

        {/* Quick stats */}
        <View style={styles.statsRow}>
          {PROFILE.stats.map((stat, i) => (
            <StatCard key={stat.id} badgeColor={STAT_ICONS[i].color} icon={STAT_ICONS[i].icon} label={stat.label} value={stat.value} />
          ))}
        </View>

        {/* Wallet */}
        <View style={[styles.sectionHead, styles.section]}>
          <Text style={styles.sectionTitle}>Wallet</Text>
          <Pressable style={styles.linkRow} hitSlop={8} onPress={() => router.push('/transactions')}>
            <Text style={styles.sectionAction}>Transaction History</Text>
            <Ionicons name="chevron-forward" size={14} color="#fff" />
          </Pressable>
        </View>
        <WalletCard />

        {/* Social media */}
        <Text style={[styles.sectionTitle, styles.section]}>Social Media</Text>
        <View style={styles.socialRow}>
          {SOCIAL_STATS.map((stat) => (
            <SocialStatCard key={stat.id} stat={stat} />
          ))}
        </View>

        {/* Saved collab */}
        <View style={[styles.sectionHead, styles.section]}>
          <Text style={styles.sectionTitle}>Saved Collab</Text>
          <Pressable style={styles.linkRow} hitSlop={8} onPress={() => router.push('/saved-collab')}>
            <Text style={styles.sectionAction}>View All</Text>
            <Ionicons name="chevron-forward" size={14} color="#fff" />
          </Pressable>
        </View>
        <View style={styles.grid}>
          {SAVED_COLLAB.map((uri) => (
            <Image key={uri} source={{ uri }} style={styles.collabImage} contentFit="cover" transition={150} />
          ))}
        </View>

        {/* Portfolio */}
        <View style={[styles.sectionHead, styles.section]}>
          <Text style={styles.sectionTitle}>Portfolio</Text>
          <Pressable hitSlop={8}>
            <Text style={styles.saveLink}>Save</Text>
          </Pressable>
        </View>
        <View style={styles.uploadRow}>
          {[0, 1].map((i) => (
            <View key={i} style={styles.uploadCol}>
              <Pressable style={({ pressed }) => [styles.uploadBox, pressed && styles.pressed]}>
                <Ionicons name="add" size={40} color={Colors.textFaint} />
              </Pressable>
              <Pressable style={({ pressed }) => [styles.uploadBtn, pressed && styles.pressed]}>
                <Text style={styles.uploadText}>Upload</Text>
              </Pressable>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, backgroundColor: Colors.bgBase },

  // Header
  header: { height: 56, justifyContent: 'center', alignItems: 'center' },
  headerTitle: { color: '#fff', fontSize: 20, fontWeight: '700' },
  gear: { position: 'absolute', right: 16, width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },

  content: { paddingHorizontal: 16, paddingTop: 4 },

  // Identity
  identityRow: { flexDirection: 'row', gap: 20, alignItems: 'center' },
  ring: { width: 126, height: 126, borderRadius: 63, alignItems: 'center', justifyContent: 'center' },
  avatar: { width: 119, height: 119, borderRadius: 60, borderWidth: 3, borderColor: '#000', backgroundColor: Colors.card },
  identity: { flex: 1, height: 128, justifyContent: 'space-between' },
  identityText: { alignItems: 'center', gap: 6 },
  name: { color: '#fff', fontSize: 24, fontWeight: '700', letterSpacing: -1 },
  role: { color: '#fff', fontSize: 12, fontWeight: '500', letterSpacing: 1 },
  location: { color: '#fff', fontSize: 12, letterSpacing: 1 },
  postCampaign: { height: 38, borderRadius: 24, borderWidth: 1, borderColor: Colors.primary, alignItems: 'center', justifyContent: 'center' },
  postCampaignText: { color: '#fff', fontSize: 16, fontWeight: '700' },

  // Stats
  statsRow: { flexDirection: 'row', gap: 12, marginTop: 19 },

  // Sections
  section: { marginTop: 24 },
  sectionHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  sectionTitle: { color: '#F7F7F7', fontSize: 20, fontWeight: '700' },
  sectionAction: { color: '#fff', fontSize: 12, fontWeight: '700' },
  linkRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  saveLink: { color: Colors.primary, fontSize: 14, fontWeight: '700', textDecorationLine: 'underline' },

  // Social
  socialRow: { flexDirection: 'row', gap: 12, marginTop: 16 },

  // Saved collab
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 12, marginTop: 16 },
  collabImage: { width: '31.5%', height: 142, borderRadius: 8, backgroundColor: Colors.card },

  // Portfolio
  uploadRow: { flexDirection: 'row', gap: 16, marginTop: 16 },
  uploadCol: { flex: 1, gap: 12 },
  uploadBox: {
    height: 278,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: Colors.textFaint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  uploadBtn: { height: 32, borderRadius: 999, borderWidth: 1, borderColor: Colors.primary, alignItems: 'center', justifyContent: 'center' },
  uploadText: { color: Colors.primary, fontSize: 16, fontWeight: '600' },

  pressed: { opacity: 0.85 },
});
