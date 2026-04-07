// src/screens/CreateScreen.js
import React, { useState } from 'react';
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

const POSITIONS = [
  { id: 'ATA', label: 'Atacante', emoji: '🎯' },
  { id: 'MEI', label: 'Meia',     emoji: '🔄' },
  { id: 'DEF', label: 'Defensor', emoji: '🛡️' },
  { id: 'GOL', label: 'Goleiro',  emoji: '🧤' },
];

const ORIGINS = [
  {
    id: 'humilde',
    emoji: '🏚️',
    label: 'Família Humilde',
    desc: 'Cresceu no barro. A garra é sua maior arma.',
    bonus: '+Físico +Felicidade',
  },
  {
    id: 'rico',
    emoji: '🏰',
    label: 'Berço de Ouro',
    desc: 'Escolinha top desde criança. Mas tem algo a provar.',
    bonus: '+Habilidade +Dinheiro inicial',
  },
  {
    id: 'lenda',
    emoji: '⭐',
    label: 'Filho de Lenda',
    desc: 'Futebol no sangue. O legado é pesado.',
    bonus: '+Fama inicial +Habilidade',
  },
];

export default function CreateScreen({ navigation }) {
  const [name, setName]       = useState('');
  const [city, setCity]       = useState('');
  const [position, setPosition] = useState('');
  const [origin, setOrigin]   = useState('');

  function handleStart() {
    if (!name.trim()) {
      Alert.alert('Opa!', 'Digite seu nome.');
      return;
    }
    if (!position) {
      Alert.alert('Opa!', 'Escolha sua posição.');
      return;
    }
    if (!origin) {
      Alert.alert('Opa!', 'Escolha sua origem.');
      return;
    }

    const player = {
      name:     name.trim(),
      city:     city.trim() || 'Brasil',
      position,
      origin,
      idade:    8,
      fase:     'infancia',
      habilidade:   origin === 'humilde' ? 52 : origin === 'rico' ? 58 : 60,
      fisico:       origin === 'humilde' ? 60 : origin === 'rico' ? 50 : 55,
      inteligencia: 45,
      felicidade:   origin === 'humilde' ? 72 : 62,
      saude:        100,
      fama:         origin === 'lenda' ? 500 : origin === 'rico' ? 100 : 0,
      dinheiro:     origin === 'rico' ? 5000 : origin === 'lenda' ? 1000 : 100,
      gols:         0,
      titulos:      0,
      team:         '',
    };

    navigation.replace('Game', { player });
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <Text style={styles.title}>CRIE SEU{'\n'}JOGADOR</Text>
        <Text style={styles.sub}>Cada detalhe molda seu destino.</Text>

        {/* Name */}
        <View style={styles.fieldGroup}>
          <Text style={styles.label}>NOME</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Ex: Gabriel Santos"
            placeholderTextColor="#374151"
            maxLength={24}
          />
        </View>

        {/* City */}
        <View style={styles.fieldGroup}>
          <Text style={styles.label}>CIDADE NATAL</Text>
          <TextInput
            style={styles.input}
            value={city}
            onChangeText={setCity}
            placeholder="Ex: São Paulo"
            placeholderTextColor="#374151"
            maxLength={30}
          />
        </View>

        {/* Position */}
        <View style={styles.fieldGroup}>
          <Text style={styles.label}>POSIÇÃO</Text>
          <View style={styles.grid2}>
            {POSITIONS.map((p) => (
              <TouchableOpacity
                key={p.id}
                style={[styles.optCard, position === p.id && styles.optCardSel]}
                onPress={() => setPosition(p.id)}
                activeOpacity={0.7}
              >
                <Text style={styles.optEmoji}>{p.emoji}</Text>
                <Text style={[styles.optLabel, position === p.id && styles.optLabelSel]}>
                  {p.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Origin */}
        <View style={styles.fieldGroup}>
          <Text style={styles.label}>ORIGEM</Text>
          {ORIGINS.map((o) => (
            <TouchableOpacity
              key={o.id}
              style={[styles.originCard, origin === o.id && styles.originCardSel]}
              onPress={() => setOrigin(o.id)}
              activeOpacity={0.7}
            >
              <Text style={styles.originEmoji}>{o.emoji}</Text>
              <View style={styles.originText}>
                <Text style={[styles.originLabel, origin === o.id && styles.originLabelSel]}>
                  {o.label}
                </Text>
                <Text style={styles.originDesc}>{o.desc}</Text>
                <Text style={styles.originBonus}>{o.bonus}</Text>
              </View>
              {origin === o.id && <Text style={styles.check}>✓</Text>}
            </TouchableOpacity>
          ))}
        </View>

        {/* CTA */}
        <TouchableOpacity
          style={styles.btn}
          onPress={handleStart}
          activeOpacity={0.8}
        >
          <Text style={styles.btnText}>COMEÇAR MINHA HISTÓRIA ⚽</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#09090F',
  },
  scroll: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 40,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 3,
    lineHeight: 42,
    marginBottom: 6,
  },
  sub: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 28,
  },
  fieldGroup: {
    marginBottom: 22,
  },
  label: {
    fontSize: 11,
    fontWeight: '700',
    color: '#6B7280',
    letterSpacing: 2,
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#111827',
    borderWidth: 1,
    borderColor: '#1F2937',
    borderRadius: 12,
    padding: 14,
    fontSize: 15,
    color: '#FFFFFF',
  },
  grid2: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  optCard: {
    width: '48%',
    backgroundColor: '#111827',
    borderWidth: 1,
    borderColor: '#1F2937',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
  },
  optCardSel: {
    borderColor: '#16A34A',
    backgroundColor: '#0D1F12',
  },
  optEmoji: {
    fontSize: 22,
    marginBottom: 6,
  },
  optLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#9CA3AF',
  },
  optLabelSel: {
    color: '#16A34A',
  },
  originCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#111827',
    borderWidth: 1,
    borderColor: '#1F2937',
    borderRadius: 14,
    padding: 16,
    marginBottom: 10,
  },
  originCardSel: {
    borderColor: '#16A34A',
    backgroundColor: '#0D1F12',
  },
  originEmoji: {
    fontSize: 32,
    marginRight: 14,
  },
  originText: {
    flex: 1,
  },
  originLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 2,
  },
  originLabelSel: {
    color: '#16A34A',
  },
  originDesc: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 4,
  },
  originBonus: {
    fontSize: 11,
    color: '#16A34A',
    fontWeight: '600',
  },
  check: {
    fontSize: 18,
    color: '#16A34A',
    marginLeft: 8,
  },
  btn: {
    backgroundColor: '#16A34A',
    borderRadius: 14,
    padding: 18,
    alignItems: 'center',
    marginTop: 8,
  },
  btnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 1,
  },
});
