import React, { useEffect, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { useAuth } from "../../context/AuthContext";
import { AiInsightCard } from "../../components/ai/AiInsightCard";

export default function HomeScreen() {
  const { user, signOut } = useAuth();

  // State: Check-in hua hai ya nahi, aur kitne seconds guzar chuke hain
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const [checkInTime, setCheckInTime] = useState<string | null>(null);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  // Reanimated value: button dabane par smooth scale animation ke liye
  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  // Live Timer: jab isCheckedIn true ho, har 1 second mein timer +1 karega
  useEffect(() => {
    if (!isCheckedIn) return;

    const interval = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);

    // Cleanup: screen band hone par timer rokna (Android onDestroy jaisa)
    return () => clearInterval(interval);
  }, [isCheckedIn]);

  // Seconds ko HH:MM:SS format mein badalna
  const formatTime = (totalSec: number) => {
    const hrs = Math.floor(totalSec / 3600)
      .toString()
      .padStart(2, "0");
    const mins = Math.floor((totalSec % 3600) / 60)
      .toString()
      .padStart(2, "0");
    const secs = (totalSec % 60).toString().padStart(2, "0");
    return `${hrs}:${mins}:${secs}`;
  };

  const handlePunch = () => {
    if (!isCheckedIn) {
      setIsCheckedIn(true);
      setCheckInTime(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
      setElapsedSeconds(0);
    } else {
      setIsCheckedIn(false);
    }
  };

  return (
    <ScrollView className="flex-1 bg-slate-50 dark:bg-slate-950">
      <View className="w-full max-w-4xl self-center px-5 pt-12 pb-10">
        {/* Top Header */}
        <View className="flex-row items-center justify-between mb-6">
          <View>
            <Text className="text-sm text-slate-500 dark:text-slate-400">
              Welcome back,
            </Text>
            <Text className="text-2xl font-bold text-slate-900 dark:text-white">
              {user?.displayName || user?.email?.split("@")[0] || "Employee"}
            </Text>
          </View>
          <Pressable
            onPress={signOut}
            className="flex-row items-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-3.5 py-2 rounded-xl"
          >
            <Ionicons name="log-out-outline" size={18} color="#ef4444" />
            <Text className="text-xs font-semibold text-red-500 ml-1.5">
              Sign Out
            </Text>
          </Pressable>
        </View>

        {/* Check-In / Check-Out Card */}
        <View className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 items-center mb-5 shadow-sm">
          <Text className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
            {isCheckedIn ? "Shift in Progress" : "Ready to Start"}
          </Text>
          <Text className="text-4xl font-bold text-slate-900 dark:text-white my-2">
            {formatTime(elapsedSeconds)}
          </Text>
          <Text className="text-xs text-slate-500 dark:text-slate-400 mb-6">
            {checkInTime ? `Checked in at ${checkInTime}` : "Tap below to clock in"}
          </Text>

          <Animated.View style={animatedStyle} className="w-full max-w-xs">
            <Pressable
              onPressIn={() => (scale.value = withSpring(0.96))}
              onPressOut={() => (scale.value = withSpring(1))}
              onPress={handlePunch}
              className={`py-4 rounded-2xl items-center justify-center flex-row ${
                isCheckedIn ? "bg-rose-600" : "bg-indigo-600"
              }`}
            >
              <Ionicons
                name={isCheckedIn ? "stop-circle-outline" : "finger-print-outline"}
                size={22}
                color="#ffffff"
              />
              <Text className="text-white font-bold text-base ml-2">
                {isCheckedIn ? "Check Out" : "Check In"}
              </Text>
            </Pressable>
          </Animated.View>
        </View>

        {/* Quick Stats Row */}
        <View className="flex-row flex-wrap gap-3 mb-5">
          {[
            { label: "On-Time", value: "95%", color: "text-emerald-600" },
            { label: "Present", value: "18d", color: "text-indigo-600" },
            { label: "Late", value: "1d", color: "text-amber-600" },
            { label: "Leave Bal", value: "12d", color: "text-slate-700 dark:text-slate-200" },
          ].map((stat) => (
            <View
              key={stat.label}
              className="flex-1 min-w-[140px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4"
            >
              <Text className="text-xs text-slate-500 dark:text-slate-400">
                {stat.label}
              </Text>
              <Text className={`text-xl font-bold mt-1 ${stat.color}`}>
                {stat.value}
              </Text>
            </View>
          ))}
        </View>

        {/* AI Insight Card */}
        <AiInsightCard />
      </View>
    </ScrollView>
  );
}