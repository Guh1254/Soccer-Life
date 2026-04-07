// App.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { LanguageProvider } from './src/context/LanguageContext';
import { GameProvider } from './src/context/GameContext';

import SplashScreen from './src/screens/SplashScreen';
import CreateScreen from './src/screens/CreateScreen';
import GameScreen from './src/screens/GameScreen';
import CareerScreen from './src/screens/CareerScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <LanguageProvider>
      <GameProvider>
        <NavigationContainer>
          <StatusBar style="light" backgroundColor="#020617" />
          <Stack.Navigator
            initialRouteName="Splash"
            screenOptions={{ headerShown: false, animation: 'fade' }}
          >
            <Stack.Screen name="Splash" component={SplashScreen} />
            <Stack.Screen name="Create" component={CreateScreen} />
            <Stack.Screen name="Game" component={GameScreen} />
            <Stack.Screen name="CareerPanel" component={CareerScreen} />
          </Stack.Navigator>
        </NavigationContainer>
      </GameProvider>
    </LanguageProvider>
  );
}
