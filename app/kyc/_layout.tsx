// app/kyc/_layout.tsx
import React from "react";
import { Stack } from "expo-router";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const logo = require("../../assets/images/ic_round-soup-kitchen.png");

export default function KycLayout() {
  const router = useRouter();

  return (
    <SafeAreaView style={s.safe}>
      <View style={s.header}>
        <TouchableOpacity onPress={() => router.back()} style={s.backButton}>
          <Ionicons name="arrow-back" size={24} color="#E84C63" />
        </TouchableOpacity>
        <Image
          source={logo}
          style={{ width: 24, height: 24, marginRight: 8 }}
        />
        <Text style={s.brand}>Nimma kitchen</Text>
      </View>

      {/* You can add a top progress container here if needed globally */}
      <Stack screenOptions={{ headerShown: false }} />
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#b14444" },
  header: {
    display: "flex",
    flexDirection: "row",
    height: 60,
    paddingHorizontal: 16,
    backgroundColor: "#fff",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  brand: { color: "#E84C63", fontWeight: "700", fontSize: 18 },
  backButton: { marginRight: 8 },
});
