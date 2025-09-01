import { useAuth } from '@/contexts/AuthContext';
import Toast from 'react-native-toast-message';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Tabs } from 'expo-router';
import { Home, BarChart3, Brain, User, MoreHorizontal } from 'lucide-react-native';
import React from 'react';

const queryClient = new QueryClient();

export default function TabLayout() {
  const { isAuthenticated, authReady } = useAuth();

  React.useEffect(() => {
    if (authReady && !isAuthenticated) {
      try { 
        // use expo-router's router to redirect if unauthenticated
        const { router } = require('expo-router');
        router.replace('/auth/welcome');
      } catch {}
    }
  }, [authReady, isAuthenticated]);

  return (
    <QueryClientProvider client={queryClient}>
      <Tabs
          screenOptions={{
            tabBarActiveTintColor: '#667eea',
            tabBarInactiveTintColor: '#999',
            headerShown: false,
            tabBarStyle: {
              backgroundColor: '#ffffff',
              borderTopWidth: 1,
              borderTopColor: '#e9ecef',
              paddingBottom: 8,
              paddingTop: 8,
              height: 88,
            },
            tabBarLabelStyle: {
              fontSize: 12,
              fontWeight: '600',
            },
          }}
        >
          <Tabs.Screen
            name="index"
            options={{
              title: 'Home',
              tabBarIcon: ({ color, size }) => <Home size={size} color={color} />,
            }}
          />
          <Tabs.Screen
            name="cgpa"
            options={{
              title: 'CGPA',
              tabBarIcon: ({ color, size }) => <BarChart3 size={size} color={color} />,
            }}
          />
          <Tabs.Screen
            name="ai-chat"
            options={{
              title: 'AI Assistant',
              tabBarIcon: ({ color, size }) => <Brain size={size} color={color} />,
            }}
          />
          <Tabs.Screen
            name="profile"
            options={{
              title: 'Profile',
              tabBarIcon: ({ color, size }) => <User size={size} color={color} />,
            }}
          />
          <Tabs.Screen
            name="more"
            options={{
              title: 'More',
              tabBarIcon: ({ color, size }) => <MoreHorizontal size={size} color={color} />,
            }}
          />
        </Tabs>
        <Toast />
    </QueryClientProvider>
  );
}