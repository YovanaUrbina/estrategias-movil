import React, { useEffect, useRef, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';
import { View, Text, Image, Animated, Easing } from 'react-native';

const WEBVIEW_URL = 'http://192.168.101.25/Estrategias-Ventas/login';
const LOGO = require('./assets/estrategias.png'); // Usa estrategias.png como logo animado

export default function App() {
  const [loading, setLoading] = useState(true);
  const spinValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(spinValue, {
        toValue: 1,
        duration: 1200,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();

    // Simula carga (puedes cambiar el timeout)
    setTimeout(() => setLoading(false), 2000);
  }, []);

  const spin = spinValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  if (loading) {
    return (
      <SafeAreaView style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' }}>
        <Animated.Image
          source={LOGO}
          style={{ width: 120, height: 120, marginBottom: 24, borderRadius: 16, transform: [{ rotate: spin }] }}
          resizeMode="contain"
        />
        <Text style={{ fontSize: 18, color: '#1976d2', fontWeight: 'bold' }}>Cargando Estrategias ventas</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }} edges={['top', 'bottom']}>
      <WebView
        source={{ uri: WEBVIEW_URL }}
        style={{ flex: 1 }}
      />
    </SafeAreaView>
  );
}