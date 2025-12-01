import React from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";

const STEPS = [
  { label: "Personal Information", status: "Approved", route: "/kyc/personal", approved: true },
  { label: "Identity Verification", status: "Approved", route: "/kyc/upload", approved: true },
  { label: "Vehicle Details", status: "Verification Pending", route: "/kyc/review", approved: true },
  { label: "Bank Account Details", status: "Verification Pending", route: "/kyc/bank", approved: true },
];

export default function KycStatus() {
  const router = useRouter();

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.banner}>
          <Text style={styles.bannerTitle}>Registration Process Completed</Text>
          <Text style={styles.bannerSubtitle}>Your application is under verification. Account will get activated once verification is done.</Text>
        </View>

        {STEPS.map((step) => (
          <TouchableOpacity key={step.label} style={styles.card} activeOpacity={0.85} onPress={() => router.push(step.route)}>
            <View>
              <Text style={styles.cardTitle}>{step.label}</Text>
              <Text style={[styles.statusText, step.approved ? styles.statusApproved : styles.statusPending]}>
                {step.status}
              </Text>
            </View>
            <Text style={styles.cardArrow}>{">"}</Text>
          </TouchableOpacity>
        ))}
        <TouchableOpacity
          style={styles.ordersBtn}
          activeOpacity={0.8}
          onPress={() => router.replace("/(tabs)/orders")}
        >
          <Text style={styles.ordersBtnText}>Go to Orders</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F6F7FB" },
  container: { padding: 20, paddingBottom: 60 },
  banner: {
    backgroundColor: "#E84C63",
    borderRadius: 16,
    padding: 20,
    marginBottom: 18,
  },
  bannerTitle: { color: "#fff", fontSize: 16, fontWeight: "700", marginBottom: 6 },
  bannerSubtitle: { color: "#FFE5EA", fontSize: 13, lineHeight: 18 },
  card: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#F0F1F5",
    marginBottom: 12,
  },
  cardTitle: { fontSize: 15, fontWeight: "600", color: "#1F2430", marginBottom: 6, textTransform: "capitalize" },
  statusText: { fontSize: 13, fontWeight: "600" },
  statusApproved: { color: "#1EB75A" },
  statusPending: { color: "#FF7E47" },
  cardArrow: { fontSize: 20, color: "#B5BAC9" },
  ordersBtn: {
    backgroundColor: "#E84C63",
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
    marginTop: 20,
  },
  ordersBtnText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});
