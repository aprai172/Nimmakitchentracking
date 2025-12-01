// app/onboarding.tsx
import React, { useRef, useState } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Animated,
  ImageSourcePropType,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
const Scooter = require("../assets/images/scooter.png");
const Navigate = require("../assets/images/navigate.png");
const Earn = require("../assets/images/earn.png");
const Bot = require("../assets/images/bot.png");

const { width, height } = Dimensions.get("window");


type Slide = {
  key: string;
  title: string;
  subtitle: string;
  image: ImageSourcePropType | { uri: string };
  bg: string;
  accent: string;
  textColor?: string;
};

const SLIDES: Slide[] = [
  {
    key: "1",
    title: "Deliver Fresh Meals with Ease",
    subtitle:
      "Accept nearby delivery requests and bring hot meals straight to happy customers.",
    image: Scooter,
    bg: "#ffffff",
    accent: "#FF8A4A",
    textColor: "#111",
  },
  {
    key: "2",
    title: "Real-Time Routes, Zero Confusion",
    subtitle:
      "Get turn-by-turn directions and optimized routes to reach faster and save fuel.",
    image: Navigate, // local asset
    bg: "#FFF6EE",
    accent: "#FFD166",
    textColor: "#222",
  },
  {
    key: "3",
    title: "Earn More, Track Instantly",
    subtitle:
      "See your daily, weekly, and monthly earnings in one simple dashboard.",
    image: Earn, // local asset
    bg: "#FEFDEE",
    accent: "#FF6B6B",
    textColor: "#222",
  },
  {
    key: "4",
    title: "We've Got Your Back",
    subtitle:
      "Reach out anytime for live support and instant help during deliveries.",
    image: Bot, // local asset
    bg: "#FFF3F7",
    accent: "#FF517B",
    textColor: "#222",
  },
];

export default function Onboarding() {
  const router = useRouter();
  const flatRef = useRef<FlatList<Slide>>(null);
  const [index, setIndex] = useState(0);
  const scrollX = useRef(new Animated.Value(0)).current;

  const onViewable = useRef(({ viewableItems }: any) => {
    if (viewableItems?.[0]) setIndex(viewableItems[0].index ?? 0);
  }).current;

  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 50,
  }).current;

  const goNext = () => {
    if (index < SLIDES.length - 1) {
      flatRef.current?.scrollToIndex({ index: index + 1 });
    } else {
      finishOnboarding();
    }
  };

  const skip = () => {
    finishOnboarding();
  };

const finishOnboarding = async () => {
  try {
    await AsyncStorage.setItem("onboarding_seen", "true");
  } catch {}
  // go to auth/login
  router.replace("/auth");
};


  const renderItem = ({ item }: { item: Slide }) => {
    // item.image may be a local require (number) or { uri: string }
    const source = item.image as ImageSourcePropType;

    return (
      <View style={[styles.slide, { backgroundColor: item.bg }]}>
        <TouchableOpacity
          style={styles.skipWrap}
          onPress={skip}
          activeOpacity={0.8}
        >
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>

        <View style={styles.imageWrap}>
          <Image source={source} style={styles.image} resizeMode="contain" />
        </View>

        <View style={styles.content}>
          <Text style={[styles.title, { color: item.textColor }]}>
            {item.title}
          </Text>
          <Text style={[styles.subtitle, { color: "#666" }]}>
            {item.subtitle}
          </Text>
        </View>
      </View>
    );
  };

  const dotPosition = Animated.divide(scrollX, width);

  return (
    <SafeAreaView style={{ flex: 1 }} edges={["top", "left", "right"]}>
      <Animated.FlatList
        ref={flatRef}
        data={SLIDES}
        horizontal
        pagingEnabled
        keyExtractor={(item) => item.key}
        showsHorizontalScrollIndicator={false}
        renderItem={renderItem}
        onViewableItemsChanged={onViewable}
        viewabilityConfig={viewabilityConfig}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          {
            useNativeDriver: false,
          }
        )}
        scrollEventThrottle={16}
      />

      {/* Dots */}
      <View style={styles.dotsWrap}>
        {SLIDES.map((_, i) => {
          const opacity = dotPosition.interpolate({
            inputRange: [i - 1, i, i + 1],
            outputRange: [0.3, 1, 0.3],
            extrapolate: "clamp",
          });
          const scale = dotPosition.interpolate({
            inputRange: [i - 1, i, i + 1],
            outputRange: [0.85, 1.2, 0.85],
            extrapolate: "clamp",
          });
          return (
            <Animated.View
              key={`dot-${i}`}
              style={[
                styles.dot,
                {
                  opacity,
                  transform: [{ scale }],
                },
              ]}
            />
          );
        })}
      </View>

      {/* Next / Get Started */}
      <View style={styles.rightControl}>
        {index === SLIDES.length - 1 ? (
          <TouchableOpacity
            onPress={finishOnboarding}
            style={[
              styles.getStartedBtn,
              { backgroundColor: SLIDES[index].accent },
            ]}
          >
            <Text style={styles.getStartedText}>Get Started</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            onPress={goNext}
            style={[
              styles.nextCircle,
              { backgroundColor: SLIDES[index].accent },
            ]}
          >
            <Text style={styles.nextChevron}>{">"}</Text>
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
}

/* ------------------- styles ------------------- */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  slide: {
    width,
    height,
    paddingHorizontal: 24,
    paddingTop: 20,
  },
  skipWrap: {
    position: "absolute",
    right: 20,
    top: 18,
    zIndex: 10,
    backgroundColor: "rgba(255,255,255,0.9)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#eee",
  },
  skipText: {
    color: "#333",
    fontWeight: "600",
    fontSize: 13,
  },
  imageWrap: {
    flex: 0.6,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 30,
  },
  image: {
    width: width * 0.72,
    height: height * 0.4,
  },
  content: {
    flex: 0.4,
    justifyContent: "flex-start",
    paddingBottom: 60,
  },
  title: {
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 12,
    lineHeight: 30,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
    color: "#666",
  },
  dotsWrap: {
    position: "absolute",
    bottom: 110,
    left: 24,
    flexDirection: "row",
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 8,
    backgroundColor: "#FF5A7A",
    marginRight: 8,
  },
  rightControl: {
    position: "absolute",
    right: 24,
    bottom: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  nextCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 6,
  },
  nextChevron: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "800",
  },
  getStartedBtn: {
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 28,
    minWidth: 160,
    alignItems: "center",
    justifyContent: "center",
  },
  getStartedText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
});
