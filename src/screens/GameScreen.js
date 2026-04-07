// src/screens/GameScreen.js
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';

export default function GameScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.name}>SEU JOGADOR</Text>
        <Text style={styles.sub}>8 anos · Infância</Text>
      </View>

      <View style={styles.body}>
        <Text style={styles.placeholder}>🏗️</Text>
        <Text style={styles.placeholderText}>Tela principal</Text>
        <Text style={styles.placeholderSub}>Próximo passo: criar o jogador</Text>
      </View>

      <TouchableOpacity
        style={styles.btn}
        onPress={() => navigation.goBack()}
        activeOpacity={0.8}
      >
        <Text style={styles.btnText}>← VOLTAR</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#09090F',
    padding: 20,
  },
  header: {
    backgroundColor: '#0D1117',
    borderRadius: 14,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#1F2937',
  },
  name: {
    fontSize: 22,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 1,
  },
  sub: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 2,
  },
  body: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholder: {
    fontSize: 56,
    marginBottom: 12,
  },
  placeholderText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#374151',
    marginBottom: 6,
  },
  placeholderSub: {
    fontSize: 13,
    color: '#374151',
  },
  btn: {
    backgroundColor: '#111827',
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#1F2937',
  },
  btnText: {
    color: '#9CA3AF',
    fontSize: 15,
    fontWeight: '700',
  },
});
