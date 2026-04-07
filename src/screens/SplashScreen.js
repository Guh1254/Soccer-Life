import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useGame } from '../context/GameContext';
import { useLanguage } from '../context/LanguageContext';

export default function SplashScreen({ navigation }) {
  const { state } = useGame();
  const { t, language, languageLabel, supportedLanguages, setLanguage } = useLanguage();
  const hasSave = Boolean(state.player);

  function cycleLanguage() {
    const currentIndex = supportedLanguages.indexOf(language);
    const nextLanguage = supportedLanguages[(currentIndex + 1) % supportedLanguages.length];
    setLanguage(nextLanguage);
  }

  return (
    <LinearGradient colors={['#020617', '#0f172a', '#052e16']} style={styles.gradient}>
      <SafeAreaView style={styles.container}>
        <View style={styles.topRow}>
          <TouchableOpacity style={styles.langPill} onPress={cycleLanguage} activeOpacity={0.85}>
            <Text style={styles.langText}>{languageLabel}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          <Text style={styles.ball}>⚽</Text>
          <Text style={styles.title}>{t('appName')}</Text>
          <Text style={styles.sub}>
            Um RPG de vida global. Cada decisao muda sua carreira, sua cidade, seu clube e sua lenda.
          </Text>
        </View>

        {state.loadingSave ? (
          <View style={styles.loaderWrap}>
            <ActivityIndicator color="#34d399" size="small" />
            <Text style={styles.loaderText}>Carregando carreira...</Text>
          </View>
        ) : (
          <View style={styles.actions}>
            <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('Create')} activeOpacity={0.85}>
              <Text style={styles.btnText}>{t('newCareer')}</Text>
            </TouchableOpacity>

            {hasSave ? (
              <TouchableOpacity style={styles.secondaryBtn} onPress={() => navigation.replace('Game')} activeOpacity={0.85}>
                <Text style={styles.secondaryText}>{t('continueSave')}</Text>
              </TouchableOpacity>
            ) : null}
          </View>
        )}
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  container: {
    flex: 1,
    backgroundColor: 'transparent',
    padding: 24,
    justifyContent: 'space-between',
  },
  topRow: {
    alignItems: 'flex-end',
  },
  langPill: {
    borderRadius: 999,
    backgroundColor: '#0b1220',
    borderWidth: 1,
    borderColor: '#1e293b',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  langText: {
    color: '#e2e8f0',
    fontSize: 12,
    fontWeight: '800',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ball: {
    fontSize: 72,
    marginBottom: 20,
  },
  title: {
    fontSize: 52,
    fontWeight: '900',
    color: '#f8fafc',
    textAlign: 'center',
    letterSpacing: 4,
    marginBottom: 12,
  },
  sub: {
    fontSize: 15,
    lineHeight: 22,
    color: '#94a3b8',
    textAlign: 'center',
    maxWidth: 320,
  },
  actions: {
    gap: 10,
  },
  btn: {
    backgroundColor: '#10b981',
    borderRadius: 16,
    padding: 18,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#6ee7b7',
  },
  btnText: {
    color: '#052e16',
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 2,
  },
  secondaryBtn: {
    backgroundColor: '#0b1220',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#1e293b',
  },
  secondaryText: {
    color: '#cbd5e1',
    fontWeight: '800',
    letterSpacing: 1,
  },
  loaderWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 12,
  },
  loaderText: {
    marginTop: 8,
    color: '#94a3b8',
    fontSize: 12,
  },
});
