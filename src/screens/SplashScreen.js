// src/screens/SplashScreen.js
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';

export default function SplashScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.ball}>⚽</Text>
        <Text style={styles.title}>FOOTBALL{'\n'}LIFE</Text>
        <Text style={styles.sub}>Ser o GOAT só depende de você.</Text>
      </View>

      <TouchableOpacity
        style={styles.btn}
        onPress={() => navigation.navigate('Create')}
        activeOpacity={0.8}
      >
        <Text style={styles.btnText}>COMEÇAR</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#09090F',
    padding: 24,
    justifyContent: 'space-between',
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
    fontSize: 56,
    fontWeight: '900',
    color: '#FFFFFF',
    textAlign: 'center',
    lineHeight: 52,
    letterSpacing: 4,
    marginBottom: 12,
  },
  sub: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
  },
  btn: {
    backgroundColor: '#16A34A',
    borderRadius: 14,
    padding: 18,
    alignItems: 'center',
  },
  btnText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 2,
  },
});
