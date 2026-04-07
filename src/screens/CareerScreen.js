import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useGame } from '../context/GameContext';
import { useLanguage } from '../context/LanguageContext';

export default function CareerScreen({ navigation }) {
  const { state } = useGame();
  const { t } = useLanguage();
  const { player, achievements, relationships, history, retired } = state;

  if (!player) {
    return (
      <LinearGradient colors={['#020617', '#0f172a']} style={styles.gradient}>
        <SafeAreaView style={styles.center}>
          <Text style={styles.emptyText}>{t('noEvent')}</Text>
        </SafeAreaView>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient colors={['#020617', '#0f172a', '#052e16']} style={styles.gradient}>
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn} activeOpacity={0.85}>
            <Ionicons name="chevron-back" size={20} color="#10b981" />
          </TouchableOpacity>
          <Text style={styles.title}>{t('careerPanelTitle')}</Text>
          <View style={styles.backBtnPlaceholder} />
        </View>

        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{t('currentClub')}</Text>
            <Text style={styles.mainText}>{player.currentClub}</Text>
            <Text style={styles.metaText}>{t('favoriteClubLabel')}: {player.favoriteClubName}</Text>
            <Text style={styles.metaText}>{t('age')}: {player.age} · {t('year')}: {player.year}</Text>
            {retired ? <Text style={styles.retired}>{t('postCareer')}: {player.roleAfterRetirement || '-'}</Text> : null}
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{t('relationships')}</Text>
            <RelBar label={t('squadRel')} value={relationships.squad} color="#38bdf8" />
            <RelBar label={t('familyRel')} value={relationships.family} color="#fbbf24" />
            <RelBar label={t('fansRel')} value={relationships.fans} color="#10b981" />
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{t('achievements')}</Text>
            {achievements.length ? (
              achievements.map((item) => (
                <View key={item.id} style={styles.listRow}>
                  <Ionicons name="trophy-outline" size={16} color="#fbbf24" />
                  <Text style={styles.listText}>{item.label}</Text>
                </View>
              ))
            ) : (
              <Text style={styles.metaText}>{t('noAchievements')}</Text>
            )}
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{t('timeline')}</Text>
            {history.length ? (
              history.slice(-12).reverse().map((item, idx) => (
                <View key={`${item.chapter}-${idx}`} style={styles.timelineRow}>
                  <Text style={styles.timelineBadge}>{t('chapter')} {item.chapter}</Text>
                  <Text style={styles.timelineText}>{item.title} · {item.choice}</Text>
                </View>
              ))
            ) : (
              <Text style={styles.metaText}>-</Text>
            )}
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

function RelBar({ label, value, color }) {
  return (
    <View style={styles.relWrap}>
      <View style={styles.relTop}>
        <Text style={styles.relLabel}>{label}</Text>
        <Text style={styles.relValue}>{value}</Text>
      </View>
      <View style={styles.relTrack}>
        <View style={[styles.relFill, { width: `${value}%`, backgroundColor: color }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  container: { flex: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  emptyText: { color: '#94a3b8' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#1e293b',
    backgroundColor: '#0b1220',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backBtnPlaceholder: {
    width: 36,
    height: 36,
  },
  title: {
    color: '#f8fafc',
    fontSize: 16,
    fontWeight: '900',
  },
  scroll: {
    padding: 16,
    paddingBottom: 28,
  },
  section: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1e293b',
    backgroundColor: '#0b1220',
    padding: 18,
    marginBottom: 14,
  },
  sectionTitle: {
    color: '#10b981',
    fontSize: 14,
    fontWeight: '900',
    marginBottom: 12,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  mainText: {
    color: '#f8fafc',
    fontSize: 18,
    fontWeight: '900',
    marginBottom: 8,
  },
  metaText: {
    color: '#cbd5e1',
    fontSize: 13,
    marginBottom: 5,
    lineHeight: 18,
  },
  retired: {
    color: '#fbbf24',
    fontSize: 13,
    fontWeight: '800',
    marginTop: 6,
  },
  relWrap: {
    marginBottom: 14,
  },
  relTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  relLabel: {
    color: '#e2e8f0',
    fontSize: 13,
    fontWeight: '800',
  },
  relValue: {
    color: '#34d399',
    fontSize: 13,
    fontWeight: '900',
  },
  relTrack: {
    width: '100%',
    height: 10,
    borderRadius: 999,
    backgroundColor: '#1e293b',
    overflow: 'hidden',
  },
  relFill: {
    height: '100%',
    borderRadius: 999,
  },
  listRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 10,
    paddingVertical: 6,
  },
  listText: {
    color: '#e2e8f0',
    fontSize: 13,
    fontWeight: '700',
  },
  timelineRow: {
    marginBottom: 14,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#1e293b',
  },
  timelineBadge: {
    color: '#fbbf24',
    fontSize: 12,
    fontWeight: '900',
    marginBottom: 3,
  },
  timelineText: {
    color: '#cbd5e1',
    fontSize: 13,
    lineHeight: 19,
  },
});
