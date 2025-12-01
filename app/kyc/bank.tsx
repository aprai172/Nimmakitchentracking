import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import * as DocumentPicker from "expo-document-picker";

type PickedFile = {
  name: string;
  size: number | null;
  uri: string;
};

export default function Bank() {
  const router = useRouter();
  const [holderName, setHolderName] = useState("");
  const [bankName, setBankName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [ifsc, setIfsc] = useState("");
  const [passbook, setPassbook] = useState<PickedFile | null>(null);

  const ready = [holderName, bankName, accountNumber, ifsc].every(Boolean) && !!passbook;

  const pickPassbook = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ["image/*", "application/pdf"],
        multiple: false,
      });
      if (!result.canceled && result.assets?.length) {
        const asset = result.assets[0];
        setPassbook({
          name: asset.name ?? "document",
          size: asset.size ?? null,
          uri: asset.uri,
        });
      }
    } catch (e) {
      Alert.alert("Error", "Unable to select file. Please try again.");
    }
  };

  const onSubmit = () => {
    if (!ready) return;
    router.replace("/kyc/status");
  };

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        {/* <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn} activeOpacity={0.8}>
            <Text style={styles.backArrow}>{"<"}</Text>
          </TouchableOpacity>
          <View>
            <Text style={styles.brand}>Nimma kitchen</Text>
            <Text style={styles.subtitle}>Secure your profile and enable instant earnings.</Text>
          </View>
        </View> */}

        <Text style={styles.title}>Complete KYC</Text>
        <View style={styles.stepRow}>
          <Text style={styles.stepText}>Step 4 of 4</Text>
          <Text style={styles.stepLabel}>Bank Details</Text>
        </View>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: "100%" }]} />
        </View>

        <View style={styles.sectionHeader}>
          <View style={styles.sectionBadge}>
            <Text style={styles.sectionBadgeText}>4</Text>
          </View>
          <Text style={styles.sectionText}>Bank Account Details</Text>
        </View>

        <Input label="Account Holder Name" placeholder="Enter account holder name" value={holderName} onChangeText={setHolderName} />
        <Input label="Bank Name" placeholder="Enter bank name" value={bankName} onChangeText={setBankName} />
        <Input label="Account Number" placeholder="Enter account number" keyboardType="number-pad" value={accountNumber} onChangeText={setAccountNumber} />
        <Input label="IFSC Code" placeholder="Enter IFSC Code" autoCapitalize="characters" value={ifsc} onChangeText={setIfsc} />

        <Text style={[styles.sectionText, { marginTop: 24 }]}>Passbook</Text>
        <View style={styles.uploadCard}>
          <View style={styles.uploadIconCircle}>
            <Text style={styles.uploadIcon}>?</Text>
          </View>
          <Text style={styles.uploadTitle}>upload passbook</Text>
          <Text style={styles.uploadSubtitle}>
            {passbook ? `${passbook.name}${passbook.size ? ` (${(passbook.size / 1024 / 1024).toFixed(1)} MB)` : ""}` : "Max 4MB, JPG/PNG/PDF"}
          </Text>
          <TouchableOpacity style={styles.chooseBtn} onPress={pickPassbook} activeOpacity={0.85}>
            <Text style={styles.chooseBtnText}>{passbook ? "Replace File" : "Choose File"}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <TouchableOpacity
        style={[styles.primary, !ready && styles.primaryDisabled]}
        activeOpacity={ready ? 0.9 : 1}
        onPress={onSubmit}
      >
        <Text style={styles.primaryText}>Save & Continue</Text>
      </TouchableOpacity>
    </View>
  );
}

type InputProps = React.ComponentProps<typeof TextInput> & { label: string };

function Input({ label, ...rest }: InputProps) {
  return (
    <View style={{ marginBottom: 12 }}>
      <Text style={styles.inputLabel}>{label}</Text>
      <TextInput style={styles.input} placeholderTextColor="#A0A5B5" {...rest} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F6F7FB" },
  container: { padding: 20, paddingBottom: 160 },
  headerRow: { flexDirection: "row", alignItems: "center", marginBottom: 18 },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  backArrow: { fontSize: 24, color: "#262626", marginTop: -2 },
  brand: { color: "#E84C63", fontWeight: "700", fontSize: 16 },
  subtitle: { color: "#7C7F87", fontSize: 12, marginTop: 2 },
  title: { fontSize: 18, fontWeight: "700", marginBottom: 6 },
  stepRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  stepText: { color: "#A0A6B5", fontWeight: "600" },
  stepLabel: { color: "#363A44", fontSize: 12, fontWeight: "600" },
  progressTrack: { height: 4, borderRadius: 4, backgroundColor: "#E1E4ED", marginTop: 12 },
  progressFill: { height: 4, borderRadius: 4, backgroundColor: "#E84C63" },
  sectionHeader: { flexDirection: "row", alignItems: "center", marginTop: 20, marginBottom: 12 },
  sectionBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#0B84FF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },
  sectionBadgeText: { color: "#0B84FF", fontWeight: "700", fontSize: 12 },
  sectionText: { fontWeight: "700", fontSize: 16 },
  inputLabel: { fontSize: 12, color: "#666", marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderColor: "#E0E5EC",
    borderRadius: 12,
    backgroundColor: "#fff",
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
  },
  uploadCard: {
    borderWidth: 1,
    borderColor: "#E0E5EC",
    borderRadius: 16,
    backgroundColor: "#fff",
    padding: 18,
    alignItems: "center",
  },
  uploadIconCircle: {
    width: 54,
    height: 54,
    borderRadius: 12,
    backgroundColor: "#F4F5F9",
    alignItems: "center",
    justifyContent: "center",
  },
  uploadIcon: { fontSize: 24 },
  uploadTitle: { fontWeight: "700", fontSize: 15, marginTop: 12, textTransform: "capitalize" },
  uploadSubtitle: { textAlign: "center", color: "#6C7280", marginVertical: 10, fontSize: 13 },
  chooseBtn: {
    backgroundColor: "#0B84FF",
    paddingHorizontal: 26,
    paddingVertical: 12,
    borderRadius: 10,
    width: "100%",
    alignItems: "center",
  },
  chooseBtnText: { color: "#fff", fontWeight: "700" },
  primary: {
    position: "absolute",
    left: 20,
    right: 20,
    bottom: 24,
    paddingVertical: 16,
    borderRadius: 30,
    backgroundColor: "#E84C63",
    alignItems: "center",
  },
  primaryDisabled: { backgroundColor: "#D4D8E0" },
  primaryText: { color: "#fff", fontWeight: "700", fontSize: 15 },
});
