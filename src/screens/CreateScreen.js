import React, { useEffect, useMemo, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useGame } from '../context/GameContext';
import { useLanguage } from '../context/LanguageContext';
import {
  BACKGROUNDS,
  COUNTRIES,
  POSITIONS,
  STYLES,
  getCountryByCode,
  getFavoriteClubs,
  getLeaguesByCountry,
} from '../data/worldData';

export default function CreateScreen({ navigation }) {
  const { createPlayer } = useGame();
  const { t, language, supportedLanguages, setLanguage } = useLanguage();

  const [name, setName] = useState('');
  const [countryCode, setCountryCode] = useState(COUNTRIES[0].code);
  const [region, setRegion] = useState(COUNTRIES[0].regions[0]);
  const [position, setPosition] = useState(POSITIONS[0].id);
  const [style, setStyle] = useState(STYLES[0].id);
  const [background, setBackground] = useState(BACKGROUNDS[0].id);

  const initialLeagues = getLeaguesByCountry(COUNTRIES[0].code);
  const [favoriteLeagueId, setFavoriteLeagueId] = useState(initialLeagues[0]?.id || '');
  const [favoriteClubName, setFavoriteClubName] = useState(initialLeagues[0]?.clubs?.[0] || '');

  const country = useMemo(() => getCountryByCode(countryCode), [countryCode]);
  const favorite = useMemo(
    () => getFavoriteClubs(countryCode, favoriteLeagueId),
    [countryCode, favoriteLeagueId]
  );

  useEffect(() => {
    setRegion(country.regions[0]);

    const leagues = getLeaguesByCountry(countryCode);
    const firstLeague = leagues[0];
    setFavoriteLeagueId(firstLeague?.id || '');
    setFavoriteClubName(firstLeague?.clubs?.[0] || '');
  }, [countryCode]);

  useEffect(() => {
    if (!favorite.selectedLeague) {
      return;
    }

    if (!favorite.clubs.includes(favoriteClubName)) {
      setFavoriteClubName(favorite.clubs[0] || '');
    }
  }, [favorite.selectedLeague, favorite.clubs, favoriteClubName]);

  function handleStart() {
    if (!name.trim()) {
      Alert.alert('Opa!', 'Digite seu nome.');
      return;
    }

    if (!favoriteClubName || !favorite.selectedLeague) {
      Alert.alert('Opa!', 'Escolha sua liga e seu time do coracao.');
      return;
    }

    createPlayer({
      name: name.trim(),
      city: region,
      countryCode,
      region,
      position,
      style,
      background,
      favoriteLeagueName: favorite.selectedLeague.name,
      favoriteClubName,
    });

    navigation.replace('Game');
  }

  return (
    <LinearGradient colors={['#020617', '#0f172a', '#052e16']} style={styles.gradient}>
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <View style={styles.headerTextWrap}>
              <Text style={styles.title}>{t('createTitle')}</Text>
              <Text style={styles.sub}>Voce nasce torcendo. O clube real da carreira vem depois das escolhas.</Text>
            </View>
            <TouchableOpacity
              style={styles.langPill}
              onPress={() =>
                setLanguage(
                  supportedLanguages[
                    (supportedLanguages.indexOf(language) + 1) % supportedLanguages.length
                  ]
                )
              }
              activeOpacity={0.85}
            >
              <Text style={styles.langText}>{language.toUpperCase()}</Text>
            </TouchableOpacity>
          </View>

          <SectionLabel text={t('name')} />
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Ex: Gustavo 'Guh'"
            placeholderTextColor="#475569"
            maxLength={24}
          />

          <SectionLabel text={t('country')} />
          <WrapRow>
            {COUNTRIES.map((item) => {
              const selected = countryCode === item.code;
              return (
                <Pill key={item.code} label={item.name} selected={selected} onPress={() => setCountryCode(item.code)} />
              );
            })}
          </WrapRow>

          <SectionLabel text={t('state')} />
          <WrapRow>
            {country.regions.map((item) => {
              const selected = region === item;
              return <Pill key={item} label={item} selected={selected} onPress={() => setRegion(item)} />;
            })}
          </WrapRow>

          <SectionLabel text={t('position')} />
          <View style={styles.cardGrid}>
            {POSITIONS.map((item) => {
              const selected = position === item.id;
              return (
                <TouchableOpacity
                  key={item.id}
                  style={[styles.optionCard, selected && styles.optionCardSelected]}
                  onPress={() => setPosition(item.id)}
                  activeOpacity={0.85}
                >
                  <Text style={styles.optionEmoji}>{item.emoji}</Text>
                  <Text style={[styles.optionText, selected && styles.optionTextSelected]}>
                    {item.label[language] || item.label.en}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <SectionLabel text={t('style')} />
          <CardList>
            {STYLES.map((item) => {
              const selected = style === item.id;
              return (
                <SelectCard
                  key={item.id}
                  title={item.label[language] || item.label.en}
                  subtitle={item.hint}
                  selected={selected}
                  color={item.color}
                  onPress={() => setStyle(item.id)}
                />
              );
            })}
          </CardList>

          <SectionLabel text={t('lifeOrigin')} />
          <CardList>
            {BACKGROUNDS.map((item) => {
              const selected = background === item.id;
              return (
                <SelectCard
                  key={item.id}
                  title={item.label[language] || item.label.en}
                  subtitle={item.hint}
                  selected={selected}
                  color={item.color}
                  onPress={() => setBackground(item.id)}
                />
              );
            })}
          </CardList>

          <SectionLabel text={t('favoriteLeague')} />
          <WrapRow>
            {favorite.leagues.map((league) => {
              const selected = favoriteLeagueId === league.id;
              return (
                <Pill
                  key={league.id}
                  label={league.name}
                  selected={selected}
                  onPress={() => setFavoriteLeagueId(league.id)}
                />
              );
            })}
          </WrapRow>

          <SectionLabel text={t('favoriteClub')} />
          <CardList>
            {favorite.clubs.map((clubName) => {
              const selected = favoriteClubName === clubName;
              return (
                <TouchableOpacity
                  key={clubName}
                  style={[styles.clubCard, selected && styles.clubCardSelected]}
                  onPress={() => setFavoriteClubName(clubName)}
                  activeOpacity={0.85}
                >
                  <Text style={[styles.clubName, selected && styles.clubNameSelected]}>{clubName}</Text>
                  {selected ? <Ionicons name="checkmark-circle" size={22} color="#10b981" /> : null}
                </TouchableOpacity>
              );
            })}
          </CardList>

          <TouchableOpacity style={styles.btn} onPress={handleStart} activeOpacity={0.85}>
            <Text style={styles.btnText}>{t('startJourney')}</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

function SectionLabel({ text }) {
  return <Text style={styles.label}>{text}</Text>;
}

function WrapRow({ children }) {
  return <View style={styles.wrapRow}>{children}</View>;
}

function CardList({ children }) {
  return <View style={styles.listStack}>{children}</View>;
}

function Pill({ label, selected, onPress }) {
  return (
    <TouchableOpacity
      style={[styles.pill, selected && styles.pillSelected]}
      onPress={onPress}
      activeOpacity={0.85}
    >
      <Text style={[styles.pillText, selected && styles.pillTextSelected]}>{label}</Text>
    </TouchableOpacity>
  );
}

function SelectCard({ title, subtitle, selected, color, onPress }) {
  return (
    <TouchableOpacity
      style={[styles.styleCard, selected && styles.styleCardSelected]}
      onPress={onPress}
      activeOpacity={0.85}
    >
      <View style={[styles.styleDot, { backgroundColor: color }]} />
      <View style={styles.styleTextWrap}>
        <Text style={[styles.styleLabel, selected && styles.styleLabelSelected]}>{title}</Text>
        <Text style={styles.styleHint}>{subtitle}</Text>
      </View>
      {selected ? <Ionicons name="checkmark-circle" size={22} color="#10b981" /> : null}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  container: { flex: 1, backgroundColor: 'transparent' },
  scroll: { padding: 20, paddingBottom: 44 },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 26,
  },
  headerTextWrap: { flex: 1, paddingRight: 12 },
  title: {
    fontSize: 32,
    fontWeight: '900',
    color: '#f8fafc',
    letterSpacing: 1,
    marginBottom: 6,
  },
  sub: {
    fontSize: 14,
    color: '#94a3b8',
    lineHeight: 20,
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
    fontWeight: '900',
    letterSpacing: 1,
  },
  label: {
    color: '#94a3b8',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 2,
    marginBottom: 10,
    marginTop: 16,
  },
  input: {
    backgroundColor: '#0b1220',
    borderWidth: 1,
    borderColor: '#1e293b',
    borderRadius: 16,
    padding: 14,
    fontSize: 15,
    color: '#f8fafc',
  },
  wrapRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  pill: {
    borderRadius: 999,
    backgroundColor: '#0b1220',
    borderWidth: 1,
    borderColor: '#1e293b',
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  pillSelected: {
    backgroundColor: '#052e16',
    borderColor: '#10b981',
  },
  pillText: {
    color: '#cbd5e1',
    fontSize: 12,
    fontWeight: '800',
  },
  pillTextSelected: {
    color: '#10b981',
  },
  cardGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  optionCard: {
    width: '48%',
    borderRadius: 16,
    padding: 14,
    backgroundColor: '#0b1220',
    borderWidth: 1,
    borderColor: '#1e293b',
    alignItems: 'center',
  },
  optionCardSelected: {
    borderColor: '#10b981',
    backgroundColor: '#052e16',
  },
  optionEmoji: { fontSize: 24, marginBottom: 8 },
  optionText: {
    color: '#cbd5e1',
    fontSize: 13,
    fontWeight: '800',
    textAlign: 'center',
  },
  optionTextSelected: { color: '#10b981' },
  listStack: { gap: 10 },
  styleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1e293b',
    backgroundColor: '#0b1220',
    padding: 14,
  },
  styleCardSelected: {
    borderColor: '#10b981',
    backgroundColor: '#052e16',
  },
  styleDot: {
    width: 16,
    height: 16,
    borderRadius: 999,
    marginRight: 12,
  },
  styleTextWrap: { flex: 1 },
  styleLabel: {
    color: '#f8fafc',
    fontSize: 14,
    fontWeight: '900',
    marginBottom: 2,
  },
  styleLabelSelected: { color: '#10b981' },
  styleHint: {
    color: '#94a3b8',
    fontSize: 12,
  },
  clubCard: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1e293b',
    backgroundColor: '#0b1220',
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  clubCardSelected: {
    borderColor: '#10b981',
    backgroundColor: '#052e16',
  },
  clubName: {
    color: '#f8fafc',
    fontSize: 14,
    fontWeight: '900',
  },
  clubNameSelected: { color: '#10b981' },
  btn: {
    backgroundColor: '#10b981',
    borderRadius: 16,
    padding: 18,
    alignItems: 'center',
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#6ee7b7',
  },
  btnText: {
    color: '#052e16',
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 1,
  },
});
