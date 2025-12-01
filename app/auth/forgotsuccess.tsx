// app/auth/forgotsuccess.tsx
import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ForgotSuccess() {
  const router = useRouter();

  const onContinue = () => {
    router.replace("/auth"); // back to login
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.inner}>
        <Text style={styles.brand}>Nimma kitchen</Text>

        <View style={styles.centerContent}>
          <Text style={styles.heading}>Password Reset Successful</Text>
          <Text style={styles.note}>
            Your password has been successfully reset. You can now log in with your new password.
          </Text>

          <TouchableOpacity onPress={onContinue} style={styles.primaryBtn}>
            <Text style={styles.primaryText}>Continue to Login</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  inner: { padding: 10, flex: 1 },

  brand: { color: "#E84C63", fontWeight: "700", fontSize: 20 },
  centerContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  heading: { fontSize: 18, fontWeight: "700", marginBottom: 10, textAlign: "center" },
  note: { color: "#999", textAlign: "center", marginBottom: 30 },
  primaryBtn: {
    backgroundColor: "#E84C63",
    paddingVertical: 14,
    borderRadius: 24,
    alignItems: "center",
    width: "100%",
  },
  primaryText: { color: "#fff", fontWeight: "700" },
});