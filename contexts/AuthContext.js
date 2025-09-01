// contexts/AuthContext.js
import { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import axios from 'axios';
import { Platform, Alert } from 'react-native';

// Google Sign-In (sirf mobile ke liye)
let GoogleSignin;
let statusCodes;

if (Platform.OS !== 'web') {
  try {
    const GoogleSigninModule = require('@react-native-google-signin/google-signin');
    GoogleSignin = GoogleSigninModule.GoogleSignin;
    statusCodes = GoogleSigninModule.statusCodes;
  } catch (error) {
    console.log('⚠️ Google Sign-In module not available:', error.message);
  }
}

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [authReady, setAuthReady] = useState(false);

  const API_BASE_URL =
    process.env.EXPO_PUBLIC_API_BASE_URL || 'http://localhost:3000';

  axios.defaults.baseURL = API_BASE_URL;
  axios.defaults.withCredentials = false;

  // 📌 Utility function for alerts
  const showAlert = (title, message) => {
    if (Platform.OS === 'web') {
      window.alert(`${title}: ${message}`);
    } else {
      Alert.alert(title, message);
    }
  };

  // 🔹 Init auth state
  useEffect(() => {
    initializeAuth();
  }, []);

  const initializeAuth = async () => {
    try {
      if (Platform.OS !== 'web' && GoogleSignin) {
        GoogleSignin.configure({
          webClientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID,
          androidClientId: process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID,
          offlineAccess: true,
          forceCodeForRefreshToken: true,
        });
        console.log('✅ Google Sign-In configured');
      }
      await checkAuthState();
    } catch (error) {
      console.error('Auth initialization failed:', error);
    } finally {
      setAuthReady(true);
    }
  };

  // 🔹 Auth state check
  const checkAuthState = async () => {
    try {
      let storedToken, storedUser;

      if (Platform.OS === 'web') {
        storedToken = localStorage.getItem('auth_token');
        storedUser = localStorage.getItem('user_data');
      } else {
        [storedToken, storedUser] = await Promise.all([
          AsyncStorage.getItem('auth_token'),
          AsyncStorage.getItem('user_data'),
        ]);
      }

      if (storedToken && storedUser) {
        const parsedUser = JSON.parse(storedUser);
        setToken(storedToken);
        setUser(parsedUser);
        axios.defaults.headers.common['Authorization'] = `Bearer ${storedToken}`;
      }
    } catch (error) {
      console.error('Auth check failed:', error);
      await clearStorage();
    } finally {
      setIsLoading(false);
    }
  };

  // 🔹 Clear storage
  const clearStorage = async () => {
    try {
      if (Platform.OS === 'web') {
        localStorage.removeItem('auth_token');
        localStorage.removeItem('refresh_token');
        localStorage.removeItem('user_data');
      } else {
        await AsyncStorage.multiRemove([
          'auth_token',
          'refresh_token',
          'user_data',
        ]);
      }
    } catch (error) {
      console.error('Clear storage failed:', error);
    }
  };

  // 🔹 Save auth state
  const persistAuth = async ({ userData, accessToken, refreshToken }) => {
    try {
      console.log("persistAuth: saving tokens and user to storage...");
      if (Platform.OS === 'web') {
        localStorage.setItem('auth_token', accessToken);
        localStorage.setItem('refresh_token', refreshToken);
        localStorage.setItem('user_data', JSON.stringify(userData));
      } else {
        await AsyncStorage.multiSet([
          ['auth_token', accessToken],
          ['refresh_token', refreshToken],
          ['user_data', JSON.stringify(userData)],
        ]);
      }

      setUser(userData);
      setToken(accessToken);
      axios.defaults.headers.common['Authorization'] = `Bearer ${accessToken}`;
      console.log("persistAuth: done");
    } catch (error) {
      console.error('Failed to persist auth:', error);
      throw error;
    }
  };


  // 🔹 Normal Login
 const login = async (email, password) => {
  try {
    const res = await fetch(`${process.env.EXPO_PUBLIC_API_BASE_URL}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (!res.ok || !data.success) {
      return { success: false, error: data.message || "Login failed" };
    }

    await persistAuth({
      userData: data.user,
      accessToken: data.accessToken,
      refreshToken: data.refreshToken,
    });

    return { success: true };
  } catch (err) {
    return { success: false, error: err.message };
  }
};


  // 🔹 Register
  const register = async (name, email, password) => {
    setIsLoading(true);
    try {
      const response = await axios.post(`${API_BASE_URL}/api/auth/register`, {
        name,
        email,
        password,
      });

      if (!response.data.success) {
        return {
          success: false,
          error: response.data.message || 'Registration failed',
        };
      }

      const { user: userData, accessToken, refreshToken } = response.data;
      await persistAuth({ userData, accessToken, refreshToken });

      router.replace('/tabs');
      return { success: true };
    } catch (error) {
      let errorMessage =
        error.response?.data?.message || error.message || 'Registration failed.';
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  };

  // 🔹 Google Sign-In
  const googleSignIn = async () => {
    if (Platform.OS === 'web') {
      showAlert('Info', 'Google Sign-In sirf mobile par available hai');
      return { success: false };
    }

    if (!GoogleSignin) {
      showAlert('Error', 'Google Sign-In not available on this device');
      return { success: false };
    }

    setIsLoading(true);
    try {
      await GoogleSignin.hasPlayServices({
        showPlayServicesUpdateDialog: true,
      });
      const userInfo = await GoogleSignin.signIn();

      if (!userInfo.idToken) throw new Error('No ID token from Google');

      const response = await axios.post(`${API_BASE_URL}/api/auth/google`, {
        idToken: userInfo.idToken,
      });

      if (!response.data.success) {
        return { success: false, error: response.data.message };
      }

      const { user: userData, accessToken, refreshToken } = response.data;
      await persistAuth({ userData, accessToken, refreshToken });

      router.replace('/tabs');
      return { success: true };
    } catch (error) {
      let errorMessage = 'Google sign-in failed.';

      if (error.code === statusCodes?.SIGN_IN_CANCELLED) {
        errorMessage = 'Google sign-in was cancelled';
      } else if (error.code === statusCodes?.IN_PROGRESS) {
        errorMessage = 'Google sign-in already in progress';
      } else if (error.code === statusCodes?.PLAY_SERVICES_NOT_AVAILABLE) {
        errorMessage = 'Google Play Services not available';
      }

      showAlert('Google Sign-In Failed', errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  };

  // 🔹 Logout
// 🔹 Logout
const logout = async () => {
  try {
    // state clear
    setToken(null);
    setUser(null);
    delete axios.defaults.headers.common['Authorization'];
    await clearStorage();

    // Google sign-out (mobile only)
    if (Platform.OS !== 'web' && GoogleSignin) {
      try {
        await GoogleSignin.signOut();
      } catch {}
    }

    // 🔥 Important: router ko force navigate karna
    if (Platform.OS === 'web') {
      window.location.href = '/auth/welcome'; // web me force reload
    } else {
      router.replace('/auth/welcome'); // mobile me normal replace
    }
  } catch (err) {
    console.error("Logout error:", err);
    if (Platform.OS === 'web') {
      window.location.href = '/auth/welcome';
    } else {
      router.replace('/auth/welcome');
    }
  }
};


  // 🔹 Update user locally
  const updateUser = async (updates) => {
    if (!user) return;
    const updated = { ...user, ...updates };
    setUser(updated);

    if (Platform.OS === 'web') {
      localStorage.setItem('user_data', JSON.stringify(updated));
    } else {
      await AsyncStorage.setItem('user_data', JSON.stringify(updated));
    }
  };

  return (
  <AuthContext.Provider
    value={{
      user,
      token,
      isLoading,
      authReady,
      isAuthenticated: !!user && !!token,
      login,
      register,
      googleSignIn,
      logout,
      updateUser,
      // 👇 add this
      persistAuth,
    }}
  >
    {children}
  </AuthContext.Provider>
);
};

export const useAuth = () => useContext(AuthContext);
