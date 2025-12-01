// app/auth/index.tsx
import React, { useState } from "react";
import {
  
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
} from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onLogin = () => {
    // placeholder - implement real auth
    router.replace("/kyc/personal"); // or navigate into app
  };

  return (
    <SafeAreaView style={styles.container}>
        <StatusBar
        barStyle="light-content"
        backgroundColor="#E84C63"
        translucent={true}
      />
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={{ flex: 1 }}>
        <View style={styles.inner}>
          <View style={styles.logoWrap}>
            {/* replace with your logo if needed */}
            <Text style={styles.brand}>Nimma kitchen</Text>
          </View>

          <Text style={styles.heading}>Welcome back,</Text>
          <Text style={styles.subheading}>We are happy to see you again here. Please enter your email and password</Text>

          <TextInput
            placeholder="Enter Email Address"
            value={email}
            onChangeText={setEmail}
            style={styles.input}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <TextInput
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            style={styles.input}
            secureTextEntry
          />

          <TouchableOpacity onPress={() => router.push("/auth/forgot")} style={styles.forgotLink}>
            <Text style={styles.forgotText}>Forgot Password?</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={onLogin} style={styles.primaryBtn} >
            <Text style={styles.primaryText}>Log In</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  inner: { padding: 10, flex: 1 },
  logoWrap: { marginBottom: 16 },
  brand: { color: "#E84C63", fontWeight: "700",fontSize:20 },
  heading: { fontSize: 20, fontWeight: "700", marginTop: 8 },
  subheading: { color: "#777", marginTop: 8, marginBottom: 18 },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    marginTop: 12,
  },
  forgotLink: { alignSelf: "flex-end", marginTop: 8, marginBottom: 12 },
  forgotText: { color: "#999" },
  primaryBtn: {
    marginTop: 18,
    backgroundColor: "#E84C63",
    paddingVertical: 14,
    borderRadius: 24,
    alignItems: "center",
  },
  primaryText: { color: "#fff", fontWeight: "700" },
});
