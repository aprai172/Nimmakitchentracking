import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export const href = null;

type OrderStatus = "Pickup Pending" | "Delivered" | "Rescheduled";

type OrderDetail = {
  id: string;
  status: OrderStatus;
  customerName: string;
  pickupAddress: string;
  deliveryAddress: string;
  amount: number;
  paid: boolean;
  pickupDate: string;
  pickupTime: string;
  timeLeftLabel: string;
};

const MOCK_ORDER: OrderDetail = {
  id: "12345",
  status: "Pickup Pending",
  customerName: "Archana",
  pickupAddress:
    "Lorem ipsum dolor sit amet consectetur. Faucibus metus nulla posuere est.",
  deliveryAddress:
    "Lorem ipsum dolor sit amet consectetur. Faucibus metus nulla posuere est.",
  amount: 400,
  paid: true,
  pickupDate: "12/09/2025",
  pickupTime: "5:30pm",
  timeLeftLabel: "1 hr",
};

export default function OrderDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const order = { ...MOCK_ORDER, id: id || MOCK_ORDER.id };

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView
        style={styles.body}
        contentContainerStyle={{ paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.topCard}>
          <View style={styles.topRow}>
            <View>
              <Text style={styles.orderIdLabel}>Order ID:</Text>
              <Text style={styles.orderIdValue}>#{order.id}</Text>
            </View>

            <View style={styles.badgePending}>
              <Text style={styles.badgePendingText}>{order.status}</Text>
            </View>
          </View>

          <View style={styles.customerRow}>
            <Ionicons name="person-circle-outline" size={22} style={styles.customerIcon} />
            <View style={{ flex: 1 }}>
              <Text style={styles.customerName}>{order.customerName}</Text>
              <Text style={styles.pickLabel}>Pick Up Address:</Text>
              <Text style={styles.pickAddress}>{order.pickupAddress}</Text>
            </View>
          </View>

          <View style={styles.imagesRow}>
            {[1, 2, 3].map((i) => (
              <Image
                key={i}
                source={{
                  uri: "https://images.pexels.com/photos/1639562/pexels-photo-1639562.jpeg?auto=compress&w=100",
                }}
                style={styles.foodImg}
              />
            ))}
          </View>

          <TouchableOpacity style={styles.contactBtn} activeOpacity={0.8}>
            <Ionicons name="call-outline" size={16} color="#FF6B81" style={{ marginRight: 8 }} />
            <Text style={styles.contactText}>Contact Kitchen</Text>
          </TouchableOpacity>
        </View>

        <View style={{ marginTop: 18 }}>
          <View style={styles.rowWithIcon}>
            <Ionicons name="location-outline" size={18} style={styles.iconLead} />
            <View style={{ flex: 1 }}>
              <Text style={styles.sectionTitle}>Delivery Address :</Text>
              <Text style={styles.sectionBody}>{order.deliveryAddress}</Text>
            </View>
          </View>

          <View style={[styles.rowWithIcon, { marginTop: 14 }]}>
            <Ionicons name="cash-outline" size={18} style={styles.iconLead} />
            <View style={{ flex: 1 }}>
              <Text style={styles.sectionTitle}>Amount: ₹{order.amount}</Text>
              <View style={styles.paidRow}>
                <Ionicons
                  name={order.paid ? "checkmark-circle" : "close-circle"}
                  size={14}
                  color={order.paid ? "#0B8A4F" : "#FF6B81"}
                  style={{ marginRight: 6 }}
                />
                <Text style={[styles.paidText, { color: order.paid ? "#0B8A4F" : "#FF6B81" }]}>
                  {order.paid ? "Paid" : "Unpaid"}
                </Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.timeCard}>
          <View style={styles.timeRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.sectionTitle}>Delivery Pickup :</Text>
              <Text style={styles.sectionBody}>
                {order.pickupDate}, Time: {order.pickupTime}
              </Text>
            </View>

            <View style={styles.timeBox}>
              <Ionicons name="time-outline" size={18} color="#FF6B81" style={{ marginBottom: 4 }} />
              <Text style={styles.timeLeftLabel}>Time Left</Text>
              <Text style={styles.timeLeftValue}>{order.timeLeftLabel}</Text>
            </View>
          </View>

          <View style={{ marginTop: 16 }}>
            <Text style={styles.sectionTitle}>Update Status :</Text>
            <TouchableOpacity style={styles.select} activeOpacity={0.8}>
              <Text style={styles.selectText}>Select</Text>
              <Ionicons name="chevron-down" size={18} color="#666" />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      <View style={styles.bottomArea}>
        <View style={{ padding: 16 }}>
          <TouchableOpacity
            style={styles.confirmBtn}
            onPress={() => router.push("/orders/track")}
            activeOpacity={0.9}
          >
            <Text style={styles.confirmText}>Confirm Pickup</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#fff" },
  body: { flex: 1, paddingHorizontal: 16, paddingTop: 16 },
  topCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: "#f0f0f0",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 1,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 14,
  },
  orderIdLabel: { fontSize: 13, color: "#444" },
  orderIdValue: { fontSize: 15, fontWeight: "700" },
  badgePending: {
    backgroundColor: "#FFE6EE",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 16,
    alignSelf: "flex-start",
  },
  badgePendingText: { color: "#FF6B8B", fontSize: 11, fontWeight: "600" },
  customerRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  customerIcon: { marginRight: 10, color: "#444" },
  customerName: { fontWeight: "700", marginBottom: 2 },
  pickLabel: { fontSize: 12, color: "#777" },
  pickAddress: { fontSize: 12, color: "#666", marginTop: 2 },
  imagesRow: { flexDirection: "row", marginBottom: 12 },
  foodImg: {
    width: 56,
    height: 56,
    borderRadius: 10,
    marginRight: 8,
  },
  contactBtn: {
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "#FF6B81",
    borderRadius: 24,
    paddingVertical: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  contactText: { color: "#FF6B81", fontWeight: "700" },
  rowWithIcon: { flexDirection: "row", alignItems: "flex-start" },
  iconLead: { marginRight: 10, color: "#444" },
  sectionTitle: { fontSize: 13, fontWeight: "700", marginBottom: 4 },
  sectionBody: { fontSize: 12, color: "#666" },
  paidRow: { flexDirection: "row", alignItems: "center", marginTop: 4 },
  paidText: { fontSize: 12 },
  timeCard: {
    marginTop: 18,
    backgroundColor: "#FFEAE3",
    borderRadius: 12,
    padding: 16,
  },
  timeRow: { flexDirection: "row", alignItems: "center" },
  timeBox: {
    width: 110,
    borderWidth: 1,
    borderColor: "#FF6B81",
    borderRadius: 10,
    paddingVertical: 8,
    alignItems: "center",
  },
  timeLeftLabel: { fontSize: 11, color: "#777" },
  timeLeftValue: { fontSize: 18, fontWeight: "700", color: "#FF6B81" },
  select: {
    marginTop: 8,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  selectText: { fontSize: 13, color: "#666" },
  bottomArea: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
  },
  confirmBtn: {
    height: 52,
    backgroundColor: "#FF4C68",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 50,
  },
  confirmText: { color: "#fff", fontSize: 16, fontWeight: "700" },
});
