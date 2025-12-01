// app/auth/_layout.tsx
import React from "react";
import { Stack } from "expo-router";
import {  View, Image, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
    import { StatusBar } from 'react-native';

export default function AuthLayout() {
  return (
    <SafeAreaView style={styles.safe}>
          <StatusBar barStyle="light-content" backgroundColor="red" translucent={true} />
      {/* this Stack renders the nested screens (index, forgot, verify, reset) */}
      <Stack screenOptions={{ headerShown: false }} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#0000" },
});
