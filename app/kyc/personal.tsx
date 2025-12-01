// app/kyc/personal.tsx
import React, { useRef, useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableWithoutFeedback,
  Keyboard,
} from "react-native";
import { useRouter } from "expo-router";

export default function Personal() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [dob, setDob] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [languages, setLanguages] = useState("");

  const scrollRef = useRef<ScrollView | null>(null);

  const onNext = () => {
    router.push("/kyc/upload");
  };

  return (
    // Tapping outside dismisses keyboard
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
      >
        <ScrollView
          ref={scrollRef}
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.title}>Complete KYC</Text>
          <View style={styles.stepRow}>
            <Text style={styles.stepText}>Step 1 of 4</Text>
            <Text style={styles.stepLabel}>Personal Info</Text>
          </View>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: "25%" }]} />
          </View>

          <Text style={styles.section}>Personal information</Text>

          <Input
            label="Full Name"
            value={fullName}
            onChangeText={setFullName}
            placeholder="e.g. Anjali Rao"
          />
          <Input
            label="Secondary ph no"
            value={phone}
            onChangeText={setPhone}
            placeholder="+91 34..."
            keyboardType="phone-pad"
          />
          <Input
            label="WhatsApp number"
            value={whatsapp}
            onChangeText={setWhatsapp}
            placeholder="+91 34..."
            keyboardType="phone-pad"
          />
          <Input
            label="Date of birth"
            value={dob}
            onChangeText={setDob}
            placeholder="dd-mm-yyyy"
          />
          <Input
            label="City"
            value={city}
            onChangeText={setCity}
            placeholder="Bengaluru"
          />
          <Input
            label="Address"
            value={address}
            onChangeText={setAddress}
            placeholder="Full address"
            multiline
            numberOfLines={3}
          />

          <Input
            label="Languages you know"
            value={languages}
            onChangeText={setLanguages}
            placeholder="e.g. English, Hindi, Kannada"
          />

          <View style={{ height: 24 }} />

          <TouchableOpacity style={styles.primary} onPress={onNext} activeOpacity={0.9}>
            <Text style={styles.primaryText}>Save & Continue</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </TouchableWithoutFeedback>
  );
}

/* Small helpers */

function Input({ label, ...rest }: any) {
  return (
    <View style={{ marginVertical: 8 }}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <TextInput
        style={[styles.input, rest.multiline ? { minHeight: 88, textAlignVertical: "top" } : {}]}
        {...rest}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 160, // important: give extra bottom padding so last inputs can scroll above keyboard
    backgroundColor: "#fff",
  },
  title: { fontSize: 16, fontWeight: "700" },
  stepRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 6 },
  stepText: { color: "#999", marginBottom: 4 },
  stepLabel: { color: "#363A44", fontSize: 12, fontWeight: "600" },
  progressTrack: {
    height: 4,
    borderRadius: 4,
    backgroundColor: "#E1E4ED",
    marginBottom: 16,
  },
  progressFill: { height: 4, borderRadius: 4, backgroundColor: "#E84C63" },
  section: { fontWeight: "700", marginTop: 12, marginBottom: 10 },
  label: { fontSize: 12, color: "#666", marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderColor: "#e6e6e6",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    backgroundColor: "#fff",
  },
  primary: {
    marginTop: 8,
    backgroundColor: "#E84C63",
    paddingVertical: 14,
    borderRadius: 24,
    alignItems: "center",
  },
  primaryText: { color: "#fff", fontWeight: "700" },
});
