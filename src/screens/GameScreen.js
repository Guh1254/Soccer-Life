// src/screens/GameScreen.js
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';

export default function GameScreen({ route, navigation }) {
  const player = route.params?.player;

  if (!player) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={{ color: '#fff', padding: 20 }}>Nenhum jogador encontrado.</Text>
        <TouchableOpacity onPress={() => navigation.replace('Splash')}>
          <Text style={{ color: '#16A34A', padding: 20 }}>Voltar</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const overall = Math.round(
    player.habilidade * 0.45 +
    player.fisico     * 0.30 +
    player.inteligencia * 0.25
  );

  const faseLabel = {
    infancia:     'Infância',
    base:         'Base',
    profissional: 'Profissional',
    veterano:     'Veterano',
  }[player.fase] || player.fase;

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.name}>{player.name}</Text>
          <Text style={styles.sub}>
            {player.city} · {player.position} · {faseLabel}
          </Text>
        </View>
        <View style={styles.ovrBadge}>
          <Text style={styles.ovrLabel}>OVR</Text>
          <Text style={styles.ovrValue}>{overall}</Text>
        </View>
      </View>

      {/* Attributes */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>ATRIBUTOS</Text>
        <AttrRow label="⚽  Habilidade"   value={player.habilidade} />
        <AttrRow label="💪  Físico"        value={player.fisico} />
        <AttrRow label="🧠  Inteligência"  value={player.inteligencia} />
        <AttrRow label="😊  Felicidade"    value={player.felicidade} />
        <AttrRow label="❤️  Saúde"         value={player.saude} />
      </View>

      {/* Placeholder for next step */}
      <View style={styles.body}>
        <Text style={styles.placeholder}>🏗️ Próximo: eventos e decisões</Text>
      </View>
    </SafeAreaView>
  );
}

function AttrRow({ label, value }) {
  return (
    <View style={styles.attrRow}>
      <Text style={styles.attrLabel}>{label}</Text>
      <View style={styles.barBg}>
        <View style={[styles.barFill, { width: `${value}%` }]} />
      </View>
      <Text style={styles.attrValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#09090F',
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#0D1117',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#1F2937',
  },
  name: {
    fontSize: 20,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  sub: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  ovrBadge: {
    alignItems: 'center',
    backgroundColor: '#111827',
    borderRadius: 10,
    padding: 10,
    minWidth: 58,
    borderWidth: 1,
    borderColor: '#1F2937',
  },
  ovrLabel: {
    fontSize: 10,
    color: '#6B7280',
    fontWeight: '700',
    letterSpacing: 1,
  },
  ovrValue: {
    fontSize: 26,
    fontWeight: '900',
    color: '#FBBF24',
    lineHeight: 28,
  },
  card: {
    backgroundColor: '#111827',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: '#1F2937',
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 11,
    fontWeight: '700',
    color: '#6B7280',
    letterSpacing: 2,
    marginBottom: 14,
  },
  attrRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  attrLabel: {
    width: 120,
    fontSize: 13,
    color: '#9CA3AF',
    fontWeight: '600',
  },
  barBg: {
    flex: 1,
    height: 7,
    backgroundColor: '#1F2937',
    borderRadius: 4,
    overflow: 'hidden',
    marginHorizontal: 10,
  },
  barFill: {
    height: '100%',
    backgroundColor: '#16A34A',
    borderRadius: 4,
  },
  attrValue: {
    width: 28,
    fontSize: 14,
    fontWeight: '900',
    color: '#FFFFFF',
    textAlign: 'right',
  },
  body: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholder: {
    fontSize: 14,
    color: '#374151',
  },
});
