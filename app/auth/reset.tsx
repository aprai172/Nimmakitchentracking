// app/auth/reset.tsx
import React, { useState } from "react";
import {  View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ResetPassword() {
  const router = useRouter();
  const [pass, setPass] = useState("");
  const [confirm, setConfirm] = useState("");

  const onContinue = () => {
    // validate + save password on backend then navigate
    router.replace("/auth/forgotsuccess"); // back to login after reset
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.inner}>
        <Text style={styles.brand}>Nimma kitchen</Text>

        <Text style={styles.heading}>Create New password</Text>
        <Text style={styles.note}>Please create your New Password</Text>

        <TextInput placeholder="Password" secureTextEntry value={pass} onChangeText={setPass} style={styles.input} />
        <TextInput placeholder="Confirm password" secureTextEntry value={confirm} onChangeText={setConfirm} style={styles.input} />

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

  brand: { color: "#E84C63", fontWeight: "700",fontSize:20 },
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
