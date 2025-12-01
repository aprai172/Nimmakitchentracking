import { Tabs } from "expo-router";
import React from "react";
import { View, Image, Text } from "react-native";
import { TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { HapticTab } from "@/components/haptic-tab";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useRouter } from "expo-router";
import { useColorScheme } from "@/hooks/use-color-scheme";

const logo = require("../../assets/images/ic_round-soup-kitchen.png");

export default function TabLayout() {
  const router = useRouter();

  return (
    <Tabs
      screenOptions={{
        headerShown: true, // <-- ENABLE HEADER
        headerStyle: {
          backgroundColor: "#FFFFFF",
        },
        headerTitle: () => (
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Image
              source={logo}
              style={{ width: 24, height: 24, marginRight: 4 }}
            />
            <Text style={{ fontSize: 17, fontWeight: "600", color: "#EE4256" }}>
              Nimma kitchen
            </Text>
          </View>
        ),

        // Tab bar styles
        tabBarStyle: {
          backgroundColor: "#EE4256",
        },
        tabBarButton: HapticTab,
        tabBarActiveTintColor: "#FFFFFF",
        tabBarInactiveTintColor: "#FFFFFF",
        tabBarLabelStyle: {
          fontSize: 16,
        },
      }}
    >
      <Tabs.Screen
        name="orders"
        options={{
          title: "Orders",

          tabBarIcon: ({ color }) => (
            <IconSymbol size={26} name="doc.text.fill" color={color} />
          ),
        }}
      />

      {/* Hidden routes within the Orders stack */}
      

      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          headerShown: false,
          tabBarIcon: ({ color }) => (
            <IconSymbol size={26} name="person.crop.circle" color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
