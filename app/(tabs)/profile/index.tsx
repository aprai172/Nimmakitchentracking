import React from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function ProfileScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.wrap} keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <Text style={styles.brand}>Nimma kitchen</Text>
        </View>

        <View style={styles.profileCard}>
          <Image
            source={{ uri: "/mnt/data/1575761f-3b1f-46fd-81b6-a6c48baef7bd.png" }}
            style={styles.avatar}
          />
          <View style={{ marginLeft: 12, flex: 1 }}>
            <Text style={styles.name}>Anjali</Text>
            <Text style={styles.meta}>+91 40934843843</Text>
            <Text style={styles.meta}>anjali@gmail.com</Text>
          </View>
        </View>

        <View style={styles.menu}>
          <MenuItem label="Edit Profile" onPress={() => {}} />
          <MenuItem label="Allotted Delivery Location" onPress={() => {}} />
          <MenuItem label="Support" onPress={() => router.push("/(tabs)/profile/support")} />
          <MenuItem label="FAQ's" onPress={() => router.push("/(tabs)/profile/support#faqs")} />
          <MenuItem label="Terms & Conditions" onPress={() => {}} />
          <MenuItem label="Privacy Policy" onPress={() => {}} />
          <TouchableOpacity style={styles.logoutRow} onPress={() => {}}>
            <Text style={styles.logoutText}>Log out</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function MenuItem({ label, onPress }: { label: string; onPress?: () => void }) {
  return (
    <TouchableOpacity style={styles.menuItem} onPress={onPress} activeOpacity={0.8}>
      <Text style={styles.menuLabel}>{label}</Text>
      <Ionicons name="chevron-forward" size={18} color="#777" />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#fff" },
  wrap: { padding: 16, paddingBottom: 80 },
  header: { height: 56, justifyContent: "center" },
  brand: { color: "#E84C63", fontWeight: "700", fontSize: 16 },

  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    backgroundColor: "#fff",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#f0f0f0",
    marginBottom: 18,
  },
  avatar: { width: 64, height: 64, borderRadius: 32, backgroundColor: "#ddd" },
  name: { fontSize: 16, fontWeight: "700" },
  meta: { fontSize: 13, color: "#777" },

  menu: { marginTop: 8 },
  menuItem: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#f0f0f0",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  menuLabel: { fontSize: 14 },

  logoutRow: {
    marginTop: 8,
    padding: 14,
    borderRadius: 10,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#f7d7db",
  },
  logoutText: { color: "#E84C63", fontWeight: "700", textAlign: "left" },
});
