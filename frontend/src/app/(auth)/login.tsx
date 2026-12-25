import React, { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "../../context/AuthContext";

export default function LoginScreen() {
  const { signIn, signUp } = useAuth();
  const [isSignUp, setIsSignUp] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    setError(null);
    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }
    if (isSignUp && !fullName.trim()) {
      setError("Please enter your full name.");
      return;
    }

    setSubmitting(true);
    try {
      if (isSignUp) {
        await signUp(email, password, fullName);
      } else {
        await signIn(email, password);
      }
    } catch (err: any) {
      setError(err?.message?.replace("Firebase: ", "") || "Authentication failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1 bg-slate-50 dark:bg-slate-950 justify-center items-center px-5"
    >
      <View className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl p-7 border border-slate-200 dark:border-slate-800 shadow-sm">
        {/* Brand Header */}
        <View className="items-center mb-6">
          <View className="w-12 h-12 rounded-2xl bg-indigo-600 items-center justify-center mb-3">
            <Ionicons name="time-outline" size={26} color="#ffffff" />
          </View>
          <Text className="text-2xl font-bold text-slate-900 dark:text-white">
            {isSignUp ? "Create your account" : "Welcome back"}
          </Text>
          <Text className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            {isSignUp ? "Start tracking your attendance" : "Sign in to your workspace"}
          </Text>
        </View>

        {/* Error Banner */}
        {error && (
          <View className="bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900 rounded-xl p-3 mb-4">
            <Text className="text-xs text-red-600 dark:text-red-400">{error}</Text>
          </View>
        )}

        {/* Form Fields */}
        {isSignUp && (
          <View className="mb-4">
            <Text className="text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
              Full Name
            </Text>
            <TextInput
              value={fullName}
              onChangeText={setFullName}
              placeholder="Alex Morgan"
              placeholderTextColor="#94a3b8"
              className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-900 dark:text-white"
            />
          </View>
        )}

        <View className="mb-4">
          <Text className="text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
            Email
          </Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="you@company.com"
            placeholderTextColor="#94a3b8"
            autoCapitalize="none"
            keyboardType="email-address"
            className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-900 dark:text-white"
          />
        </View>

        <View className="mb-6">
          <Text className="text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
            Password
          </Text>
          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder="••••••••"
            placeholderTextColor="#94a3b8"
            secureTextEntry
            className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-900 dark:text-white"
          />
        </View>

        {/* Submit Button */}
        <Pressable
          onPress={handleSubmit}
          disabled={submitting}
          className="bg-indigo-600 active:bg-indigo-700 rounded-xl py-3.5 items-center justify-center"
        >
          {submitting ? (
            <ActivityIndicator color="#ffffff" />
          ) : (
            <Text className="text-white font-semibold text-base">
              {isSignUp ? "Create Account" : "Sign In"}
            </Text>
          )}
        </Pressable>

        {/* Mode Toggle */}
        <Pressable
          onPress={() => {
            setIsSignUp(!isSignUp);
            setError(null);
          }}
          className="mt-5 items-center"
        >
          <Text className="text-sm text-slate-500 dark:text-slate-400">
            {isSignUp ? "Already have an account? " : "Don't have an account? "}
            <Text className="text-indigo-600 dark:text-indigo-400 font-semibold">
              {isSignUp ? "Sign In" : "Sign Up"}
            </Text>
          </Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}