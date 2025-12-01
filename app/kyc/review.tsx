import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Modal,
  Pressable,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import * as DocumentPicker from "expo-document-picker";

type PickedFile = {
  name: string;
  size: number | null;
  uri: string;
};

const VEHICLE_TYPES = ["Bike", "Scooter", "Car", "Auto", "Other"];

export default function Review() {
  const router = useRouter();
  const [vehicleType, setVehicleType] = useState("");
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [registration, setRegistration] = useState("");
  const [licenseNumber, setLicenseNumber] = useState("");
  const [licenseFile, setLicenseFile] = useState<PickedFile | null>(null);
  const [rcFile, setRcFile] = useState<PickedFile | null>(null);
  const [pickerOpen, setPickerOpen] = useState(false);

  const canSubmit =
    [vehicleType, brand, model, registration, licenseNumber].every(Boolean) && licenseFile && rcFile;

  const handleContinue = () => {
    if (!canSubmit) return;
    router.push("/kyc/bank");
  };

  const pickDocument = async (setter: React.Dispatch<React.SetStateAction<PickedFile | null>>) => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ["image/*", "application/pdf"],
        multiple: false,
      });
      if (!result.canceled && result.assets?.length) {
        const asset = result.assets[0];
        setter({
          name: asset.name ?? "document",
          uri: asset.uri,
          size: asset.size ?? null,
        });
      }
    } catch (e) {
      Alert.alert("Error", "Unable to pick the file. Please try again.");
    }
  };

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        {/* <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn} activeOpacity={0.8}>
            <Text style={styles.backArrow}>{"<"}</Text>
          </TouchableOpacity>
      
        </View> */}

        <Text style={styles.title}>Complete KYC</Text>
        <View style={styles.stepRow}>
          <Text style={styles.stepText}>Step 3 of 4</Text>
          <Text style={styles.stepLabel}>Vehicle Info</Text>
        </View>
        <View style={styles.progressTrack}>
          <View style={styles.progressFill} />
        </View>

        <View style={styles.sectionHeader}>
          <View style={styles.sectionBadge}>
            <Text style={styles.sectionBadgeText}>3</Text>
          </View>
          <Text style={styles.sectionText}>Vehicle Details</Text>
        </View>

        <Text style={styles.inputLabel}>Vehicle Type</Text>
        <TouchableOpacity style={styles.selectInput} onPress={() => setPickerOpen(true)} activeOpacity={0.9}>
          <Text style={vehicleType ? styles.selectText : styles.selectPlaceholder}>
            {vehicleType || "Select vehicle type"}
          </Text>
          <Text style={styles.chevron}>v</Text>
        </TouchableOpacity>

        <InputField label="Vehicle Brand" placeholder="Enter Brand" value={brand} onChangeText={setBrand} />
        <InputField label="Vehicle Model" placeholder="Enter model" value={model} onChangeText={setModel} />
        <InputField
          label="Vehicle Registration Number"
          placeholder="Enter registration number"
          value={registration}
          onChangeText={setRegistration}
        />
        <InputField
          label="Driving Licence Number"
          placeholder="Enter License number"
          value={licenseNumber}
          onChangeText={setLicenseNumber}
        />

        <Text style={[styles.sectionText, { marginTop: 28 }]}>Driving Licence</Text>
        <UploadCard
          title="upload Driving License"
          subtitle="Max 4MB, JPG/PNG/PDF"
          file={licenseFile}
          onPick={() => pickDocument(setLicenseFile)}
        />

        <Text style={[styles.sectionText, { marginTop: 28 }]}>RC Book</Text>
        <UploadCard
          title="Upload RC Book"
          subtitle="Max 4MB, JPG/PNG/PDF"
          file={rcFile}
          onPick={() => pickDocument(setRcFile)}
        />
      </ScrollView>

      <TouchableOpacity
        style={[styles.primary, !canSubmit && styles.primaryDisabled]}
        activeOpacity={canSubmit ? 0.9 : 1}
        onPress={handleContinue}
      >
        <Text style={styles.primaryText}>Save & Continue</Text>
      </TouchableOpacity>

      <Modal visible={pickerOpen} transparent animationType="fade" onRequestClose={() => setPickerOpen(false)}>
        <Pressable style={styles.modalOverlay} onPress={() => setPickerOpen(false)}>
          <Pressable style={styles.modalSheet}>
            <Text style={styles.modalTitle}>Select vehicle type</Text>
            {VEHICLE_TYPES.map((type) => (
              <TouchableOpacity
                key={type}
                style={styles.modalOption}
                onPress={() => {
                  setVehicleType(type);
                  setPickerOpen(false);
                }}
              >
                <Text style={styles.modalOptionText}>{type}</Text>
              </TouchableOpacity>
            ))}
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

type InputFieldProps = React.ComponentProps<typeof TextInput> & {
  label: string;
};

function InputField({ label, ...rest }: InputFieldProps) {
  return (
    <View style={{ marginBottom: 12 }}>
      <Text style={styles.inputLabel}>{label}</Text>
      <TextInput style={styles.input} placeholderTextColor="#A0A5B5" {...rest} />
    </View>
  );
}

type UploadCardProps = {
  title: string;
  subtitle: string;
  file: PickedFile | null;
  onPick: () => void;
};

function UploadCard({ title, subtitle, file, onPick }: UploadCardProps) {
  return (
    <View style={styles.uploadCard}>
      <View style={styles.uploadIconCircle}>
        <Text style={styles.uploadIcon}>☁</Text>
      </View>
      <Text style={styles.uploadTitle}>{title}</Text>
      <Text style={styles.uploadSubtitle}>
        {file ? `${file.name}${file.size ? ` (${(file.size / 1024 / 1024).toFixed(1)} MB)` : ""}` : subtitle}
      </Text>

      <TouchableOpacity style={styles.chooseBtn} onPress={onPick} activeOpacity={0.85}>
        <Text style={styles.chooseBtnText}>{file ? "Replace File" : "Choose File"}</Text>
      </TouchableOpacity>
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
  progressFill: { height: 4, borderRadius: 4, width: "75%", backgroundColor: "#E84C63" },
  sectionHeader: { flexDirection: "row", alignItems: "center", marginTop: 20, marginBottom: 16 },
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
  selectInput: {
    borderWidth: 1,
    borderColor: "#E0E5EC",
    borderRadius: 12,
    backgroundColor: "#fff",
    paddingHorizontal: 14,
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  selectText: { fontSize: 14, color: "#28303F" },
  selectPlaceholder: { fontSize: 14, color: "#A0A5B5" },
  chevron: { fontSize: 16, color: "#A0A5B5" },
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
  uploadIcon: { fontSize: 22 },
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
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "flex-end",
  },
  modalSheet: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    padding: 20,
  },
  modalTitle: { fontWeight: "700", fontSize: 16, marginBottom: 12 },
  modalOption: {
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#ECECEC",
  },
  modalOptionText: { fontSize: 15, color: "#2F3543" },
});
