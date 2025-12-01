import React from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

type OrderStatus = "Pickup Pending" | "Delivered" | "Rescheduled";

type Order = {
  id: string;
  status: OrderStatus;
};

const ORDERS: Order[] = [
  { id: "12345", status: "Pickup Pending" },
  { id: "12346", status: "Delivered" },
  { id: "12347", status: "Delivered" },
  { id: "12348", status: "Delivered" },
  { id: "12349", status: "Rescheduled" },
  { id: "12350", status: "Pickup Pending" },
  { id: "12351", status: "Pickup Pending" },
];

export default function OrdersList() {
  const router = useRouter();

  const renderItem = ({ item }: { item: Order }) => {
    const statusStyle = getStatusStyle(item.status);

    return (
      <TouchableOpacity
        style={styles.card}
        activeOpacity={0.8}
        onPress={() =>
          router.push({ pathname: "/orders/[id]", params: { id: item.id } })
        }
      >
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <View style={{ gap: 12 }}>
            <View style={styles.cardRow}>
              <Text style={styles.orderLabel}>Order ID:</Text>
              <Text style={styles.orderValue}>#{item.id}</Text>
            </View>

            <View style={[styles.statusPill, statusStyle.container]}>
              <Text style={[styles.statusText, statusStyle.text]}>
                {item.status}
              </Text>
            </View>
          </View>

          <Ionicons
            name="chevron-forward"
            size={18}
            color="#555"
            style={styles.chevronIcon}
          />
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.body}>
        <Text style={styles.heading}>Orders</Text>

        <FlatList
          data={ORDERS}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 70 }}
          ItemSeparatorComponent={() => <View style={{ height: 6 }} />}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </SafeAreaView>
  );
}

/* helpers */
function getStatusStyle(status: OrderStatus) {
  switch (status) {
    case "Delivered":
      return {
        container: { backgroundColor: "#E6FFF0" },
        text: { color: "#0B8A4F" },
      };
    case "Rescheduled":
      return {
        container: { backgroundColor: "#E6F3FF" },
        text: { color: "#2F74FF" },
      };
    case "Pickup Pending":
    default:
      return {
        container: { backgroundColor: "#FFE6EE" },
        text: { color: "#FF6B8B" },
      };
  }
}

/* styles */
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#fff" },
  body: { flex: 1, paddingHorizontal: 12 },
  heading: { fontSize: 18, fontWeight: "700", marginBottom: 6 },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: "#f0f0f0",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 1,
  },
  cardRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  orderValue: { fontSize: 13, color: "#444", fontWeight: "500" },
  orderLabel: { fontSize: 15, fontWeight: "700", marginTop: 2 },
  statusPill: {
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 16,
  },
  statusText: { fontSize: 11, fontWeight: "600" },
  chevronIcon: {},
});
