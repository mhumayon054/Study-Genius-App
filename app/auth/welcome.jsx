import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { GraduationCap, Brain, TrendingUp } from 'lucide-react-native';
import React, { useEffect } from 'react';
import { StyleSheet, Text, TouchableOpacity, View, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '@/contexts/AuthContext';

const { height } = Dimensions.get('window');

export default function WelcomeScreen() {
  const { isAuthenticated, user, authReady } = useAuth();

// WelcomeScreen.jsx mein
useEffect(() => {
  console.log('WelcomeScreen - authReady:', authReady);
  console.log('WelcomeScreen - isAuthenticated:', isAuthenticated);
  console.log('WelcomeScreen - user:', user);

  // Only redirect if authenticated AND not already on welcome screen
  if (authReady && isAuthenticated) {
    const currentRoute = router.canGoBack() ? 'unknown' : 'welcome';
    if (currentRoute !== 'welcome') {
      console.log('✅ Redirecting to tabs');
      router.replace('/tabs');
    }
  }
}, [authReady, isAuthenticated, user]);

  return (
    <LinearGradient colors={['#667eea', '#764ba2']} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.content}>
          <View style={styles.header}>
            <View style={styles.logoContainer}>
              <Brain size={60} color="#ffffff" />
            </View>
            <Text style={styles.title}>Study Genius AI</Text>
            <Text style={styles.subtitle}>Your AI-Powered Study Companion</Text>
          </View>

          <View style={styles.features}>
            <View style={styles.feature}>
              <GraduationCap size={32} color="#ffffff" />
              <Text style={styles.featureText}>Track Your Academic Progress</Text>
            </View>
            <View style={styles.feature}>
              <Brain size={32} color="#ffffff" />
              <Text style={styles.featureText}>AI Study Assistant</Text>
            </View>
            <View style={styles.feature}>
              <TrendingUp size={32} color="#ffffff" />
              <Text style={styles.featureText}>Boost Your Performance</Text>
            </View>
          </View>

          <View style={styles.buttons}>
            <TouchableOpacity style={styles.primaryButton} onPress={() => router.push('/auth/register')}>
              <Text style={styles.primaryButtonText}>Get Started</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.secondaryButton} onPress={() => router.push('/auth/login')}>
              <Text style={styles.secondaryButtonText}>Already have an account? Sign In</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1 },
  content: { flex: 1, paddingHorizontal: 24, justifyContent: 'space-between' },
  header: { alignItems: 'center', marginTop: height * 0.1 },
  logoContainer: {
    width: 120, height: 120, borderRadius: 60,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center', alignItems: 'center', marginBottom: 24
  },
  title: { fontSize: 32, fontWeight: 'bold', color: '#ffffff', marginBottom: 8, textAlign: 'center' },
  subtitle: { fontSize: 18, color: 'rgba(255, 255, 255, 0.9)', textAlign: 'center', lineHeight: 24 },
  features: { gap: 24, marginVertical: 40 },
  feature: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)', padding: 20, borderRadius: 16, gap: 16
  },
  featureText: { fontSize: 16, color: '#ffffff', fontWeight: '600', flex: 1 },
  buttons: { gap: 16, marginBottom: 40 },
  primaryButton: { backgroundColor: '#ffffff', paddingVertical: 16, borderRadius: 12, alignItems: 'center' },
  primaryButtonText: { fontSize: 18, fontWeight: '600', color: '#667eea' },
  secondaryButton: { paddingVertical: 16, alignItems: 'center' },
  secondaryButtonText: { fontSize: 16, color: 'rgba(255, 255, 255, 0.9)' },
});
