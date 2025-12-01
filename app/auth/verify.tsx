// app/auth/verify.tsx
import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
export default function VerifyCode() {
  const router = useRouter();
  // we'll use 6 separate inputs (simple)
  const [code, setCode] = useState<string[]>(Array(6).fill(""));
  const refs = useRef<Array<TextInput | null>>([]);

  const onChange = (text: string, idx: number) => {
    const val = text.replace(/\D/g, "").slice(0, 1);
    const copy = [...code];
    copy[idx] = val;
    setCode(copy);
    if (val && idx < 5 && refs.current[idx + 1]) {
      refs.current[idx + 1]?.focus();
    }
  };

  const onKeyPress =
    (idx: number) =>
    ({ nativeEvent: { key } }: any) => {
      if (
        key === "Backspace" &&
        !code[idx] &&
        idx > 0 &&
        refs.current[idx - 1]
      ) {
        refs.current[idx - 1]?.focus();
      }
    };

  const onContinue = () => {
    // verify -> on success navigate to reset
    router.push("/auth/reset");
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.inner}>
        <Text style={styles.brand}>Nimma kitchen</Text>

        <Text style={styles.heading}>Forgot Password</Text>
        <Text style={styles.note}>
          Enter the 6-digit verification code we have sent to your registered
          email address.
        </Text>

        <View style={styles.codeRow}>
          {code.map((v, i) => (
            <TextInput
              key={i}
              ref={(r) => {
                refs.current[i] = r;
              }}
              value={v}
              onChangeText={(t) => onChange(t, i)}
              onKeyPress={onKeyPress(i)}
              style={styles.codeInput}
              keyboardType="number-pad"
              maxLength={1}
            />
          ))}
        </View>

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
  codeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 12,
    marginBottom: 20,
  },
  codeInput: {
    width: 44,
    height: 44,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    textAlign: "center",
    fontSize: 18,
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
