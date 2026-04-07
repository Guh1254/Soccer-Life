import React, { useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useGame } from '../context/GameContext';
import { useLanguage } from '../context/LanguageContext';
import StatCard from '../components/StatCard';

export default function GameScreen({ navigation }) {
  const { state, startStory, chooseOption, resetGame } = useGame();
  const { t } = useLanguage();
  const {
    player,
    currentEvent,
    loadingStory,
    history,
    chapter,
    year,
    money,
    fame,
    morale,
    discipline,
    confidence,
    finishing,
    dribbling,
    passing,
    physical,
    groupChemistry,
    aiSource,
  } = state;

  useEffect(() => {
    if (player && !currentEvent && !loadingStory) {
      startStory();
    }
  }, [player, currentEvent, loadingStory, startStory]);

  if (!player) {
    return (
      <LinearGradient colors={['#020617', '#0f172a']} style={styles.emptyGradient}>
        <SafeAreaView style={styles.emptyWrap}>
          <Ionicons name="football-outline" size={44} color="#10b981" />
          <Text style={styles.emptyTitle}>{t('noEvent')}</Text>
          <TouchableOpacity style={styles.primaryBtn} onPress={() => navigation.replace('Splash')} activeOpacity={0.85}>
            <Text style={styles.primaryBtnText}>{t('continue')}</Text>
          </TouchableOpacity>
        </SafeAreaView>
      </LinearGradient>
    );
  }

  function confirmReset() {
    Alert.alert('Reiniciar carreira?', 'Isso apaga seu progresso salvo.', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Reiniciar',
        style: 'destructive',
        onPress: async () => {
          await resetGame();
          navigation.replace('Splash');
        },
      },
    ]);
  }

  return (
    <LinearGradient colors={['#020617', '#0f172a', '#052e16']} style={styles.gradient}>
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <View style={styles.headerTextWrap}>
              <Text style={styles.name}>{player.name}</Text>
              <Text style={styles.sub}>
                {player.countryName} · {player.region} · {player.currentClub}
              </Text>
              <Text style={styles.subLight}>
                {player.position} · {player.style} · {t('age')} {player.age}
              </Text>
            </View>
            <View style={styles.turnBadge}>
              <Text style={styles.turnLabel}>{t('chapter')}</Text>
              <Text style={styles.turnValue}>{chapter}</Text>
            </View>
          </View>

          <View style={styles.metaRow}>
            <View style={styles.metaPill}>
              <Text style={styles.metaPillText}>{t('year')} {year}</Text>
            </View>
            <View style={[styles.metaPill, aiSource === 'gemini' ? styles.metaPillAi : styles.metaPillFallback]}>
              <Text style={[styles.metaPillText, aiSource !== 'gemini' && styles.metaPillTextDim]}>
                {aiSource === 'gemini' ? t('aiOnline') : t('aiFallback')}
              </Text>
            </View>
          </View>

          <View style={styles.statsGrid}>
            <StatCard icon="cash-outline" label={t('moneyStat')} value={money} color="#34d399" />
            <StatCard icon="flame-outline" label={t('fameStat')} value={fame} color="#fbbf24" />
            <StatCard icon="happy-outline" label={t('moraleStat')} value={morale} color="#22d3ee" />
            <StatCard icon="ribbon-outline" label={t('disciplineStat')} value={discipline} color="#60a5fa" />
            <StatCard icon="sparkles-outline" label={t('confidenceStat')} value={confidence} color="#f472b6" />
            <StatCard icon="football-outline" label={t('finishingStat')} value={finishing} color="#fb7185" />
            <StatCard icon="walk-outline" label={t('dribblingStat')} value={dribbling} color="#f97316" />
            <StatCard icon="shuffle-outline" label={t('passingStat')} value={passing} color="#a78bfa" />
            <StatCard icon="barbell-outline" label={t('physicalStat')} value={physical} color="#2dd4bf" />
            <StatCard icon="people-outline" label={t('chemistryStat')} value={groupChemistry} color="#38bdf8" />
          </View>

          <TouchableOpacity
            style={styles.openPanelBtn}
            onPress={() => navigation.navigate('CareerPanel')}
            activeOpacity={0.85}
          >
            <Text style={styles.openPanelText}>{t('openCareerPanel')}</Text>
            <Ionicons name="chevron-forward" size={18} color="#10b981" />
          </TouchableOpacity>

          <View style={styles.storyCard}>
            <Text style={styles.storyTitle}>{currentEvent ? currentEvent.title : t('storyTitle')}</Text>
            <Text style={styles.storyNarration}>{currentEvent ? currentEvent.narration : t('noEvent')}</Text>

            {loadingStory ? (
              <View style={styles.loadingWrap}>
                <ActivityIndicator color="#34d399" />
                <Text style={styles.loadingText}>Gerando cena anual...</Text>
              </View>
            ) : null}

            {currentEvent ? (
              <View style={styles.choicesWrap}>
                {currentEvent.choices.map((choice) => (
                  <TouchableOpacity
                    key={choice.id}
                    style={styles.choiceCard}
                    onPress={() => chooseOption(choice)}
                    activeOpacity={0.85}
                  >
                    <Text style={styles.choiceText}>{choice.label}</Text>
                    <Text style={styles.choiceEffects}>{formatEffects(choice.effects, t)}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            ) : null}
          </View>

          <View style={styles.timelineCard}>
            <Text style={styles.timelineTitle}>{t('timeline')}</Text>
            {history.length ? history.slice(-3).reverse().map((item) => (
              <View key={`${item.chapter}-${item.choice}`} style={styles.timelineItem}>
                <Text style={styles.timelineTurn}>{t('chapter')} {item.chapter}</Text>
                <Text style={styles.timelineText}>{item.title} · {item.choice}</Text>
              </View>
            )) : (
              <Text style={styles.timelineEmpty}>Sua carreira ainda esta comecando.</Text>
            )}
          </View>

          <TouchableOpacity style={styles.resetBtn} onPress={confirmReset} activeOpacity={0.85}>
            <Text style={styles.resetText}>{t('restart')}</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

function formatEffects(effects = {}, t) {
  const entries = [
    ['money', t('moneyStat')],
    ['fame', t('fameStat')],
    ['morale', t('moraleStat')],
    ['discipline', t('disciplineStat')],
    ['confidence', t('confidenceStat')],
    ['finishing', t('finishingStat')],
    ['dribbling', t('dribblingStat')],
    ['passing', t('passingStat')],
    ['physical', t('physicalStat')],
    ['groupChemistry', t('chemistryStat')],
  ];

  return entries
    .map(([key, label]) => {
      const value = Number(effects[key] || 0);
      if (!value) return null;
      return `${label} ${value > 0 ? '+' : ''}${value}`;
    })
    .filter(Boolean)
    .join(' · ');
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  emptyGradient: { flex: 1 },
  emptyWrap: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  emptyTitle: {
    color: '#f8fafc',
    fontSize: 18,
    fontWeight: '900',
    marginTop: 10,
    marginBottom: 18,
  },
  container: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  scroll: {
    padding: 16,
    paddingBottom: 34,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    backgroundColor: '#0b1220',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1e293b',
    padding: 16,
    marginBottom: 12,
  },
  headerTextWrap: {
    flex: 1,
    paddingRight: 12,
  },
  name: {
    color: '#f8fafc',
    fontSize: 22,
    fontWeight: '900',
    marginBottom: 4,
  },
  sub: {
    color: '#cbd5e1',
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 2,
  },
  subLight: {
    color: '#94a3b8',
    fontSize: 12,
  },
  turnBadge: {
    minWidth: 82,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#334155',
    alignItems: 'center',
    backgroundColor: '#0f172a',
  },
  turnLabel: {
    fontSize: 10,
    color: '#94a3b8',
    fontWeight: '800',
    letterSpacing: 1,
  },
  turnValue: {
    fontSize: 19,
    color: '#facc15',
    fontWeight: '900',
  },
  metaRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 12,
  },
  metaPill: {
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#334155',
    backgroundColor: '#0b1220',
  },
  metaPillAi: {
    borderColor: '#10b981',
    backgroundColor: '#052e16',
  },
  metaPillFallback: {
    borderColor: '#475569',
    backgroundColor: '#111827',
  },
  metaPillText: {
    color: '#10b981',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0.8,
  },
  metaPillTextDim: {
    color: '#cbd5e1',
  },
  clubCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0b1220',
    borderWidth: 1,
    borderColor: '#1e293b',
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
  },
  clubStrip: {
    width: 16,
    height: 38,
    borderRadius: 999,
    marginRight: 12,
  },
  clubContent: {
    flex: 1,
  },
  clubTitle: {
    color: '#f8fafc',
    fontSize: 15,
    fontWeight: '900',
    marginBottom: 3,
  },
  clubSub: {
    color: '#94a3b8',
    fontSize: 12,
  },
  clubDot: {
    width: 18,
    height: 18,
    borderRadius: 999,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 12,
  },
  openPanelBtn: {
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#1e293b',
    backgroundColor: '#0b1220',
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  openPanelText: {
    color: '#e2e8f0',
    fontSize: 13,
    fontWeight: '800',
  },
  storyCard: {
    backgroundColor: '#0b1220',
    borderWidth: 1,
    borderColor: '#1e293b',
    borderRadius: 16,
    padding: 16,
    marginVertical: 10,
  },
  storyTitle: {
    color: '#f8fafc',
    fontSize: 17,
    fontWeight: '900',
    marginBottom: 6,
  },
  storyNarration: {
    color: '#cbd5e1',
    fontSize: 14,
    lineHeight: 21,
    marginBottom: 14,
  },
  loadingWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 12,
  },
  loadingText: {
    color: '#94a3b8',
    fontSize: 12,
  },
  choicesWrap: {
    gap: 10,
  },
  choiceCard: {
    backgroundColor: '#111827',
    borderWidth: 1,
    borderColor: '#1e293b',
    borderRadius: 16,
    padding: 14,
  },
  choiceText: {
    color: '#f8fafc',
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 6,
  },
  choiceEffects: {
    color: '#34d399',
    fontSize: 12,
    fontWeight: '700',
  },
  timelineCard: {
    backgroundColor: '#0b1220',
    borderWidth: 1,
    borderColor: '#1e293b',
    borderRadius: 16,
    padding: 16,
    marginTop: 6,
  },
  timelineTitle: {
    color: '#f8fafc',
    fontSize: 14,
    fontWeight: '900',
    marginBottom: 10,
  },
  timelineItem: {
    marginBottom: 10,
  },
  timelineTurn: {
    color: '#facc15',
    fontSize: 11,
    fontWeight: '900',
    marginBottom: 2,
  },
  timelineText: {
    color: '#cbd5e1',
    fontSize: 12,
    lineHeight: 18,
  },
  timelineEmpty: {
    color: '#94a3b8',
    fontSize: 12,
  },
  resetBtn: {
    marginTop: 16,
    alignSelf: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  resetText: {
    color: '#94a3b8',
    textDecorationLine: 'underline',
    fontSize: 12,
    fontWeight: '700',
  },
  primaryBtn: {
    backgroundColor: '#10b981',
    borderWidth: 1,
    borderColor: '#6ee7b7',
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 18,
    alignItems: 'center',
  },
  primaryBtnText: {
    color: '#052e16',
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 1.2,
  },
});
