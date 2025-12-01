// app/auth/forgot.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
export default function Forgot() {
  const router = useRouter();
  const [email, setEmail] = useState("");

  const onContinue = () => {
    // send code -> then navigate to verify
    router.push("/auth/verify");
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.inner}>
        <Text style={styles.brand}>Nimma kitchen</Text>

        <Text style={styles.heading}>Forgot Password</Text>
        <Text style={styles.note}>
          Enter your email address. We will send a code verification in the next
          step.
        </Text>

        <TextInput
          value={email}
          onChangeText={setEmail}
          placeholder="Email"
          keyboardType="email-address"
          style={styles.input}
          autoCapitalize="none"
        />

        <TouchableOpacity onPress={onContinue} style={styles.primaryBtn}>
          <Text style={styles.primaryText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  inner: { padding: 10, flex: 1 },

  brand: { color: "#E84C63", fontWeight: "700", fontSize: 20 },
  heading: { fontSize: 18, fontWeight: "700", marginTop: 20 },
  note: { marginTop: 8, color: "#999", marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    marginTop: 12,
  },
  primaryBtn: {
    marginTop: "auto",
    marginBottom: 24,
    backgroundColor: "#E84C63",
    paddingVertical: 14,
    borderRadius: 24,
    alignItems: "center",
  },
  primaryText: { color: "#fff", fontWeight: "700" },
});
