import { useAuth } from "@clerk/clerk-expo";
import { Redirect, Slot, useSegments } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React from "react";

export default function AppLayout() {
  const segments = useSegments();
  const inAuthGroup = segments[1] === "(auth)";
  const { isSignedIn } = useAuth();

  if (!isSignedIn && inAuthGroup) {
    console.log("Redirecting to sign-in");
    return <Redirect href="/sign-in" />;
  }

  if (isSignedIn && !inAuthGroup) {
    console.log("Redirecting to home");
    return <Redirect href="/home" />;
  }

  return (
    <>
      <StatusBar style="dark" backgroundColor="#FFFFFF" />
      <Slot />
    </>
  );
}
