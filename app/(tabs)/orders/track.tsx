// app/(tabs)/orders/track.tsx
import React, { useEffect, useRef, useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import MapView, { Marker, Polyline, Region, LatLng } from "react-native-maps";
import { useRouter } from "expo-router";

export const href = null;

type Step = "idle" | "progress" | "success";

export default function OrderTrackingScreen() {
  const router = useRouter();
  const [step, setStep] = useState<Step>("idle");

  // fake coordinates for kitchen, customer and route between them
  const kitchenCoord: LatLng = { latitude: 12.9716, longitude: 77.5946 };
  const customerCoord: LatLng = { latitude: 12.979, longitude: 77.61 };

  // simple polyline route (you can replace with real path)
  const routeCoords: LatLng[] = [
    { latitude: 12.9716, longitude: 77.5946 },
    { latitude: 12.973, longitude: 77.598 },
    { latitude: 12.9755, longitude: 77.602 },
    { latitude: 12.9775, longitude: 77.606 },
    { latitude: 12.979, longitude: 77.61 },
  ];

  const [driverIndex, setDriverIndex] = useState(0);
  const [progressStage, setProgressStage] = useState(0); // 0..3 timeline steps
  const intervalRef = useRef<any>(null);

  const initialRegion: Region = {
    latitude: (kitchenCoord.latitude + customerCoord.latitude) / 2,
    longitude: (kitchenCoord.longitude + customerCoord.longitude) / 2,
    latitudeDelta: 0.03,
    longitudeDelta: 0.03,
  };

  const goBack = () => router.back();

  const handleStart = () => {
    // reset
    setStep("progress");
    setDriverIndex(0);
    setProgressStage(0);

    if (intervalRef.current) clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      setDriverIndex((prev) => {
        const next = prev + 1;
        const maxIndex = routeCoords.length - 1;

        const ratio = next / maxIndex; // 0..1
        if (ratio >= 0.25 && progressStage < 1) setProgressStage(1);
        if (ratio >= 0.5 && progressStage < 2) setProgressStage(2);
        if (ratio >= 0.85 && progressStage < 3) setProgressStage(3);

        if (next >= maxIndex) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
          // little delay then show success modal
          setTimeout(() => {
            setStep("success");
          }, 800);
          return maxIndex;
        }
        return next;
      });
    }, 1000);
  };

  const handleManualDelivered = () => {
    // if user taps "Mark as Delivered" before animation ends
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setProgressStage(3);
    setStep("success");
  };

  const handleNextOrder = () => {
    setStep("idle");
    setDriverIndex(0);
    setProgressStage(0);
    router.replace("/orders");
  };

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const statuses = [
    { label: "Arrived at the Kitchen by\n4:00pm", done: progressStage >= 0 },
    { label: "Picked up Order by\n4:00pm", done: progressStage >= 1 },
    { label: "On the way", done: progressStage >= 2 },
    { label: "Order delivered", done: progressStage >= 3 },
  ];

  const driverCoord = routeCoords[driverIndex] || kitchenCoord;

  return (
    <SafeAreaView style={styles.screen}>
    

      {/* Map */}
      <View style={styles.mapWrap}>
        <MapView style={styles.map} initialRegion={initialRegion}>
          {/* route */}
          <Polyline coordinates={routeCoords} strokeColor="#ff4c68" strokeWidth={4} />

          {/* kitchen marker */}
          <Marker coordinate={kitchenCoord} title="Kitchen">
            <View style={styles.markerCircle}>
              <Text style={styles.markerText}>🍳</Text>
            </View>
          </Marker>

          {/* customer marker */}
          <Marker coordinate={customerCoord} title="Customer">
            <View style={[styles.markerCircle, { backgroundColor: "#4CAF50" }]}>
              <Text style={styles.markerText}>🏠</Text>
            </View>
          </Marker>

          {/* driver marker */}
          <Marker coordinate={driverCoord} title="You">
            <View style={[styles.markerCircle, { backgroundColor: "#FF4C68" }]}>
              <Text style={styles.markerText}>🛵</Text>
            </View>
          </Marker>
        </MapView>
      </View>

      {/* Bottom sheet */}
      {step === "idle" ? (
        <BottomCardIdle onStart={handleStart} />
      ) : (
        <BottomCardProgress
          statuses={statuses}
          onDelivered={handleManualDelivered}
        />
      )}

      {/* Success modal */}
      {step === "success" && <SuccessModal onNext={handleNextOrder} />}
    </SafeAreaView>
  );
}

/* ---------- Bottom card: Start state ---------- */

function BottomCardIdle({ onStart }: { onStart: () => void }) {
  return (
    <View style={styles.bottomCard}>
      <View style={styles.customerRow}>
        <View style={styles.avatar}>
          <Text style={{ color: "#fff", fontWeight: "700" }}>A</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.customerName}>Archana</Text>
          <Text style={styles.orderId}>Order ID: #12345</Text>
          <Text numberOfLines={2} style={styles.addressText}>
            Lorem ipsum dolor sit amet consectetur. Faucibus metus nulla posuere est.
          </Text>
        </View>
        <TouchableOpacity style={styles.callBtn}>
          <Text style={{ color: "#ff4c68", fontSize: 18 }}>📞</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.primaryBtn} onPress={onStart} activeOpacity={0.9}>
        <Text style={styles.primaryBtnText}>Start</Text>
      </TouchableOpacity>
    </View>
  );
}

/* ---------- Bottom card: Progress / timeline ---------- */

function BottomCardProgress({
  statuses,
  onDelivered,
}: {
  statuses: { label: string; done: boolean }[];
  onDelivered: () => void;
}) {
  return (
    <View style={[styles.bottomCard, { paddingBottom: 24 }]}>
      <Text style={styles.updateTitle}>Update Status</Text>

      <ScrollView
        style={{ maxHeight: 260, marginTop: 8 }}
        contentContainerStyle={{ paddingBottom: 12 }}
        showsVerticalScrollIndicator={false}
      >
        {statuses.map((item, index) => {
          const isLast = index === statuses.length - 1;
          return (
            <View key={index} style={styles.statusRow}>
              <View style={styles.statusLeft}>
                <View
                  style={[
                    styles.statusCircle,
                    item.done && styles.statusCircleDone,
                    !item.done && isLast && styles.statusCirclePending,
                  ]}
                >
                  <Text style={item.done ? styles.statusCheck : styles.statusCheckPending}>
                    {item.done ? "✓" : ""}
                  </Text>
                </View>
                {!isLast && <View style={styles.statusLine} />}
              </View>

              <Text style={[styles.statusLabel, item.done && { color: "#333" }]}>
                {item.label}
              </Text>
            </View>
          );
        })}
      </ScrollView>

      <TouchableOpacity style={styles.primaryBtn} onPress={onDelivered} activeOpacity={0.9}>
        <Text style={styles.primaryBtnText}>Mark as Delivered</Text>
      </TouchableOpacity>
    </View>
  );
}

/* ---------- Success modal ---------- */

function SuccessModal({ onNext }: { onNext: () => void }) {
  return (
    <View style={styles.modalOverlay}>
      <View style={styles.modalCard}>
        <Text style={styles.confetti}>🎉</Text>

        <Text style={styles.modalTitle}>Order Delivered!</Text>
        <Text style={styles.modalSubtitle}>
          Thank you for completing your delivery.
        </Text>

        <TouchableOpacity activeOpacity={0.7}>
          <Text style={styles.feedbackText}>Feedback From Customer</Text>
        </TouchableOpacity>

        <View style={styles.starsRow}>
          {Array.from({ length: 5 }).map((_, i) => (
            <Text key={i} style={styles.star}>
              ★
            </Text>
          ))}
        </View>

        <TouchableOpacity style={styles.modalButton} onPress={onNext} activeOpacity={0.9}>
          <Text style={styles.modalButtonText}>Next Order</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

/* ---------- Styles ---------- */

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#fff" },

  header: {
    height: 52,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
  },
  backArrow: { fontSize: 22, marginRight: 8 },
  brand: { color: "#E84C63", fontWeight: "700", fontSize: 16 },

  mapWrap: { flex: 1 },
  map: { flex: 1 },

  bottomCard: {
    backgroundColor: "#fff",
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 18,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 8,
  },

  /* customer info */
  customerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#ff4c68",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  customerName: { fontWeight: "700", fontSize: 15, marginBottom: 2 },
  orderId: { fontSize: 12, color: "#777", marginBottom: 6 },
  addressText: { fontSize: 12, color: "#777" },
  callBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#ff4c68",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 12,
  },

  primaryBtn: {
    marginTop: 4,
    backgroundColor: "#ff4c68",
    borderRadius: 30,
    paddingVertical: 14,
    alignItems: "center",
  },
  primaryBtnText: { color: "#fff", fontSize: 16, fontWeight: "700" },

  /* progress/timeline */
  updateTitle: { fontWeight: "700", fontSize: 15, marginBottom: 4 },
  statusRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  statusLeft: { alignItems: "center", marginRight: 10 },
  statusCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: "#d0d0d0",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  statusCircleDone: {
    borderColor: "#0B8A4F",
    backgroundColor: "#0B8A4F",
  },
  statusCirclePending: {
    borderColor: "#ddd",
  },
  statusCheck: { color: "#fff", fontSize: 12, fontWeight: "700" },
  statusCheckPending: { color: "#aaa", fontSize: 10 },
  statusLine: {
    width: 2,
    flex: 1,
    backgroundColor: "#e0e0e0",
    marginTop: 2,
  },
  statusLabel: {
    flex: 1,
    fontSize: 13,
    color: "#777",
    lineHeight: 18,
  },

  /* success modal */
  modalOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.15)",
    alignItems: "center",
    justifyContent: "center",
  },
  modalCard: {
    width: "82%",
    backgroundColor: "#fff",
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 24,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  confetti: { fontSize: 32, marginBottom: 8 },
  modalTitle: { fontWeight: "800", fontSize: 16, marginBottom: 4 },
  modalSubtitle: {
    fontSize: 12,
    color: "#777",
    textAlign: "center",
    marginBottom: 10,
  },
  feedbackText: { color: "#0B84FF", fontWeight: "600", marginBottom: 10 },
  starsRow: { flexDirection: "row", marginBottom: 18 },
  star: { fontSize: 20, color: "#FFC107", marginHorizontal: 2 },

  modalButton: {
    backgroundColor: "#ff4c68",
    borderRadius: 24,
    paddingVertical: 12,
    paddingHorizontal: 40,
  },
  modalButtonText: { color: "#fff", fontWeight: "700", fontSize: 15 },

  /* markers */
  markerCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#ffb74d",
    alignItems: "center",
    justifyContent: "center",
  },
  markerText: { fontSize: 18 },

});
