// app/kyc/upload.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Alert,
  ScrollView,
  StatusBar,
  Platform,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import * as DocumentPicker from "expo-document-picker";
import { useRouter } from "expo-router";

type PickedDocument = {
  name: string;
  uri: string;
  size: number | null;
};

type PickedPhoto = {
  uri: string;
  width?: number;
  height?: number;
};

export default function Upload() {
  const router = useRouter();
  const [docFile, setDocFile] = useState<PickedDocument | null>(null);
  const [photo, setPhoto] = useState<PickedPhoto | null>(null);
  const [consent, setConsent] = useState<boolean>(false);

  async function pickDocument() {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ["image/*", "application/pdf"],
      });

      if (!result.canceled && result.assets.length > 0) {
        const asset = result.assets[0];
        setDocFile({
          name: asset.name ?? "document",
          uri: asset.uri,
          size: asset.size ?? null,
        });
      }
    } catch (e) {
      Alert.alert("Error", "Could not pick document");
    }
  }

  async function takePhoto() {
    try {
      const perm = await ImagePicker.requestCameraPermissionsAsync();
      if (perm.status !== "granted") {
        Alert.alert("Permission required", "Camera permission is required to take photo.");
        return;
      }

      const p = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        quality: 0.6,
      });

      // newer expo-image-picker returns { canceled, assets }
      if ((p as any).canceled || (p as any).cancelled) return;

      if ((p as any).assets && (p as any).assets.length > 0) {
        setPhoto((p as any).assets[0]);
      } else if ((p as any).uri) {
        setPhoto(p);
      }
    } catch (e) {
      Alert.alert("Error", "Could not take photo");
    }
  }

  const onSaveContinue = () => {
    if (!(docFile && photo && consent)) {
      Alert.alert("Missing items", "Please upload document, take selfie and accept consent.");
      return;
    }
    // proceed to next step
    router.push("/kyc/review");
  };

  const bothUploaded = !!docFile && !!photo;
  const verifiedEnabled = bothUploaded && consent;

  return (
    <View style={styles.screen}>
      <StatusBar translucent backgroundColor="transparent" barStyle="dark-content" />

      <ScrollView contentContainerStyle={styles.wrap} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Complete KYC</Text>
        <View style={styles.stepRow}>
          <Text style={styles.step}>Step 2 of 4</Text>
          <Text style={styles.stepLabel}>Identity Verification</Text>
        </View>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: "50%" }]} />
        </View>

        <Text style={styles.section}>Identify Verification</Text>

        {/* Document card */}
        <View style={[styles.card, docFile ? styles.cardUploaded : styles.cardEmpty]}>
          {docFile ? (
            <View style={styles.uploadedInner}>
              <View style={styles.uploadIconWrap}>
                <Text style={styles.uploadIcon}>📄</Text>
              </View>
              <Text style={styles.uploadedTitle}>Document Uploaded</Text>
              <Text style={styles.uploadedName}>
                {docFile.name}
                {docFile.size ? ` (${(docFile.size / 1024 / 1024).toFixed(1)} MB)` : ""}
              </Text>
            </View>
          ) : (
            <View style={styles.cardInner}>
              <View style={styles.iconCircle}>
                <Text style={styles.iconCloud}>☁️</Text>
              </View>

              <Text style={styles.cardTitle}>Upload Aadhaar/PAN/Driving License</Text>
              <Text style={styles.cardSub}>Max 4MB, JPG/PNG/PDF</Text>

              <TouchableOpacity style={styles.chooseBtn} onPress={pickDocument} activeOpacity={0.85}>
                <Text style={styles.chooseBtnText}>Choose File</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Selfie card */}
        <View style={[styles.card, photo ? styles.cardUploaded : styles.cardEmpty]}>
          {photo ? (
            <View style={styles.uploadedInner}>
              <View style={styles.photoWrap}>
                <Image source={{ uri: photo.uri }} style={styles.photoThumb} />
              </View>
              <Text style={styles.uploadedTitle}>Photo Captured</Text>
              <Text style={styles.uploadedName}>Clear image captured</Text>
            </View>
          ) : (
            <View style={styles.cardInner}>
              <View style={styles.iconCircle}>
                <Text style={styles.iconCamera}>📷</Text>
              </View>

              <Text style={styles.cardTitle}>Capture your photo</Text>
              <Text style={styles.cardSub}>Look straight at the camera</Text>

              <TouchableOpacity style={styles.chooseBtn} onPress={takePhoto} activeOpacity={0.85}>
                <Text style={styles.chooseBtnText}>Take Photo</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* spacer so footer doesn't overlap */}
        <View style={{ height: 160 }} />
      </ScrollView>

      {/* sticky footer */}
      <View style={styles.footerWrap}>
        <View style={styles.consentRow}>
          <TouchableOpacity
            style={[styles.checkbox, consent ? styles.checkboxChecked : null]}
            onPress={() => setConsent((c) => !c)}
            activeOpacity={0.8}
          >
            {consent ? <Text style={styles.check}>✓</Text> : null}
          </TouchableOpacity>

          <View style={{ flex: 1 }}>
            <Text style={styles.consentText}>
              I consent to use of my data for{" "}
              <Text style={styles.link}>Identity verification</Text>
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={[
            styles.verifiedBtn,
            verifiedEnabled ? styles.verifiedBtnActive : styles.verifiedBtnDisabled,
          ]}
          onPress={onSaveContinue}
          disabled={!verifiedEnabled}
          activeOpacity={0.9}
        >
          {verifiedEnabled ? (
            <Text style={styles.verifiedText}>✓ Verified</Text>
          ) : (
            <Text style={styles.verifiedTextDisabled}>Save & Continue</Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}

/* styles */
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#fff" },
  wrap: { padding: 18, paddingBottom: 32, backgroundColor: "#fff" },
  title: { fontSize: 16, fontWeight: "700" },
  stepRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 6 },
  step: { color: "#999", marginBottom: 4 },
  stepLabel: { color: "#363A44", fontSize: 12, fontWeight: "600" },
  progressTrack: { height: 4, borderRadius: 4, backgroundColor: "#E1E4ED", marginBottom: 16 },
  progressFill: { height: 4, borderRadius: 4, backgroundColor: "#E84C63" },
  section: { fontWeight: "700", marginTop: 12, marginBottom: 10 },

  card: {
    borderRadius: 12,
    padding: 22,
    marginBottom: 14,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#eee",
  },
  cardEmpty: {
    borderStyle: "dashed",
    borderColor: "#eee",
  },
  cardUploaded: {
    backgroundColor: "#E6FFF0",
    borderWidth: 0,
    borderColor: "transparent",
    justifyContent: "center",
    alignItems: "center",
  },

  /* empty state */
  cardInner: {
    alignItems: "center",
  },
  iconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#FAFAFA",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  iconCloud: { fontSize: 26 },
  iconCamera: { fontSize: 24 },

  cardTitle: { fontWeight: "700", marginBottom: 6, fontSize: 15, textAlign: "center" },
  cardSub: { color: "#777", marginBottom: 14, textAlign: "center" },

  chooseBtn: {
    backgroundColor: "#1E90FF",
    paddingHorizontal: 22,
    paddingVertical: 10,
    borderRadius: 8,
    elevation: 2,
  },
  chooseBtnText: { color: "#fff", fontWeight: "700" },

  /* uploaded state visuals */
  uploadedInner: {
    alignItems: "center",
  },
  uploadIconWrap: {
    width: 56,
    height: 56,
    borderRadius: 12,
    backgroundColor: "#7FD7A8",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  uploadIcon: { fontSize: 22 },
  uploadedTitle: { fontWeight: "700", color: "#0B8A4F", marginBottom: 6 },
  uploadedName: { color: "#2f5f3f" },

  photoWrap: {
    width: 84,
    height: 84,
    borderRadius: 42,
    overflow: "hidden",
    marginBottom: 12,
    borderWidth: 3,
    borderColor: "#9DE8B9",
  },
  photoThumb: { width: 84, height: 84 },

  /* footer */
  footerWrap: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "#fff",
    padding: 14,
    borderTopWidth: 1,
    borderTopColor: "#eee",
  },
  consentRow: { flexDirection: "row", alignItems: "center", marginBottom: 12 },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#cfd8dc",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  checkboxChecked: { backgroundColor: "#0B84FF", borderColor: "#0B84FF" },
  check: { color: "#fff", fontWeight: "700" },
  consentText: { fontSize: 13, color: "#333" },
  link: { color: "#1E90FF", fontWeight: "600" },

  verifiedBtn: {
    paddingVertical: 14,
    borderRadius: 28,
    alignItems: "center",
  },
  verifiedBtnDisabled: { backgroundColor: "#d3d8dd" },
  verifiedBtnActive: { backgroundColor: "#1EB75A" }, // green
  verifiedText: { color: "#fff", fontWeight: "800", fontSize: 16 },
  verifiedTextDisabled: { color: "#fff", fontWeight: "700" },
});
