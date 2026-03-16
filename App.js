import React, { useEffect, useRef, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';
import { View, Text, Image, Animated, Easing, Dimensions } from 'react-native';

const WEBVIEW_URL = 'http://192.168.101.25/Estrategias-Ventas/login';
const LOGO = require('./assets/logo.jpg'); // Logo principal
const ESTRATEGIAS = require('./assets/estrategias.png'); // Icono animado
const { width } = Dimensions.get('window');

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
      <SafeAreaView style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f5f7fa' }}>
        <View style={{ alignItems: 'center', width: '100%' }}>
          <Image
            source={LOGO}
            style={{ width: width * 0.45, height: width * 0.18, marginBottom: 36, resizeMode: 'contain' }}
          />
          <Animated.Image
            source={ESTRATEGIAS}
            style={{ width: 80, height: 80, marginBottom: 24, borderRadius: 20, transform: [{ rotate: spin }], shadowColor: '#1976d2', shadowOpacity: 0.3, shadowRadius: 10, shadowOffset: { width: 0, height: 4 }, elevation: 8 }}
            resizeMode="contain"
          />
          <Text style={{ fontSize: 20, color: '#1976d2', fontWeight: 'bold', letterSpacing: 0.5, marginBottom: 8 }}>
            Cargando Estrategias ventas
          </Text>
          <Text style={{ fontSize: 14, color: '#64748B', marginTop: 2 }}>
            Por favor espera un momento…
          </Text>
        </View>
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