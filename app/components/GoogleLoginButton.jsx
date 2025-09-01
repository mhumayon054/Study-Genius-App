// components/GoogleLoginButton.jsx
import React from "react";
import { Button, View, Alert, Platform } from "react-native";
import * as WebBrowser from "expo-web-browser";
import * as Google from "expo-auth-session/providers/google";
import { makeRedirectUri } from "expo-auth-session";
import { useAuth } from "@/contexts/AuthContext"; // <- path fix
import { router } from "expo-router";

WebBrowser.maybeCompleteAuthSession();

export default function GoogleLoginButton({ title = "Continue with Google" }) {
  const { persistAuth } = useAuth();

  // Redirect URI setup
  const redirectUri = makeRedirectUri({
    useProxy: Platform.OS !== "web",
  });

  const [request, response, promptAsync] = Google.useAuthRequest({
    expoClientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID,
    androidClientId: process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID,
    webClientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID,
    scopes: ["openid", "profile", "email"],
    responseType: "id_token",
    redirectUri,
    usePKCE: false,
    prompt: "consent",
  });

  React.useEffect(() => {
    if (response?.type === "success") {
      const idToken =
        response?.params?.id_token || response?.authentication?.idToken;

      if (!idToken) {
        Alert.alert("Google Login Failed", "No id_token received.");
        return;
      }
      handleGoogleAuth(idToken);
    } else if (response?.type === "error") {
      Alert.alert(
        "Google Login Failed",
        response.error?.message || "Unknown error"
      );
    }
  }, [response]);

  const handleGoogleAuth = async (idToken) => {
    try {
      const res = await fetch(
        `${process.env.EXPO_PUBLIC_API_BASE_URL}/api/auth/google`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ idToken }),
        }
      );

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data?.message || "Server rejected Google sign-in");
      }

      // persist tokens & user
      await persistAuth({
        userData: data.user,
        accessToken: data.accessToken,
        refreshToken: data.refreshToken,
      });

      // ensure storage updated
      await new Promise((r) => setTimeout(r, 120));

      // 🔥 Always go to Tabs
      router.replace("/tabs");
    } catch (err) {
      Alert.alert("Google Login Failed", err.message || String(err));
    }
  };

  return (
    <View style={{ marginVertical: 10 }}>
      <Button
        title={title}
        onPress={() => promptAsync({ useProxy: Platform.OS !== "web" })}
        disabled={!request}
        color="red"
      />
    </View>
  );
}
