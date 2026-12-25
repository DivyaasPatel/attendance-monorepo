import React from "react";
import { Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export function AiInsightCard() {
  return (
    <View className="bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 rounded-2xl p-4 mb-5">
      <View className="flex-row items-center mb-1.5">
        <Ionicons name="sparkles" size={18} color="#4f46e5" />
        <Text className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 ml-2">
          AI Attendance Insight
        </Text>
      </View>
      <Text className="text-sm text-slate-700 dark:text-slate-300 leading-5">
        You have been on time 95% of this month. Once connected to Spring Boot,
        AI will summarize your work patterns and flag irregular punches here.
      </Text>
    </View>
  );
}