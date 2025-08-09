import { ContextProvider } from "@/hooks/Context";
// import {RefreshProvider} from "@/hooks/RefreshContext"
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Stack } from "expo-router";
import React from "react";
import { RefreshProvider } from "@/hooks/RefreshContext";

const StackLayout = () => {
  return (
    <GestureHandlerRootView>
      <Stack>
        <Stack.Screen name="welcome" options={{ headerShown: false }} />
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="loginscreen" options={{ headerShown: false }} />
        <Stack.Screen name="signupscreen" options={{ headerShown: false }} />
        <Stack.Screen name="userTypeScreen" options={{ headerShown: false }} />
        <Stack.Screen name="(seller)" options={{ headerShown: false }} />
        <Stack.Screen name="(buyyer)" options={{ headerShown: false }} />
      </Stack>
    </GestureHandlerRootView>
  );
};

export default function RootLayout() {
  return (
    <ContextProvider>
      <RefreshProvider>

      <StackLayout />
      </RefreshProvider>
    </ContextProvider>
  );
}
