import { emailAtom } from "@/store/login";
import {
  isClerkAPIResponseError,
  useSignIn,
  useSignUp,
  useSSO,
} from "@clerk/clerk-expo";
import Feather from "@expo/vector-icons/Feather";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Checkbox } from "expo-checkbox";
import { Link, useRouter } from "expo-router";
import { useSetAtom } from "jotai";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  Linking,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function SignInScreen() {
  const [loading, setLoading] = useState<"google" | "apple" | "email" | false>(
    false
  );
  const [email, setEmail] = useState("lestfab525@gmail.com");
  const [isTermsChecked, setTermsChecked] = useState(true);

  const setEmailAtom = useSetAtom(emailAtom);

  const { startSSOFlow } = useSSO();
  const { signUp } = useSignUp();
  const { signIn } = useSignIn();
  const router = useRouter();

  const handleSignInWithSSO = async (
    strategy: "oauth_google" | "oauth_apple"
  ) => {
    if (strategy === "oauth_google" || strategy === "oauth_apple") {
      setLoading(strategy.replace("oauth_", "") as "google" | "apple");
    } else {
      setLoading(false);
    }

    try {
      const { createdSessionId, setActive } = await startSSOFlow({ strategy });

      if (createdSessionId) {
        setActive!({ session: createdSessionId });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleEmailOTP = async () => {
    try {
      setLoading("email");
      setEmailAtom(email);
      await signUp?.create({ emailAddress: email });
      await signUp!.prepareEmailAddressVerification({ strategy: "email_code" });
      router.push("/verify");
    } catch (err) {
      console.error("Email OTP error:", err);
      if (isClerkAPIResponseError(err)) {
        if (err.status === 422) {
          signInWithEmail();
        } else {
          Alert.alert("Error", err.errors[0].message || "Something went wrong");
        }
      } else {
        Alert.alert("Error", "Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  };

  const signInWithEmail = async () => {
    try {
      setLoading("email");
      await signIn?.create({
        strategy: "email_code",
        identifier: email,
      });
      router.push("/verify?isLogin=true");
    } catch (err) {
      console.error(err);
      if (isClerkAPIResponseError(err)) {
        Alert.alert("Error", err.errors[0].message);
      } else {
        Alert.alert("Error", "Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLinkPress = (linkType: "terms" | "privacy") => {
    Linking.openURL(
      linkType === "terms" ? "https://www.google.com" : "https://www.google.com"
    );
  };

  return (
    <View className="flex-1 bg-black pt-safe ">
      <View className="flex-1 p-6">
        <View className="flex-row justify-end">
          <Link href="/faq" asChild>
            <TouchableOpacity className="bg-gray-700 rounded-xl p-2">
              <Feather name="help-circle" size={24} color="white" />
            </TouchableOpacity>
          </Link>
        </View>

        <View className="items-center mb-8 pt-8">
          <View className="flex-row">
            <Image
              source={require("@/assets/images/convex.png")}
              className="w-40 h-40"
            />
          </View>
          <Text className="text-gray-400 text-md mt-2 font-Poppins_400Regular">
            AI-powered Meal Planner
          </Text>
        </View>

        <TextInput
          className="bg-gray-800 text-gray-300 rounded-xl p-4  my-8"
          placeholder="Email"
          placeholderTextColor="gray"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <View className="flex-row items-center">
          <Checkbox
            value={isTermsChecked}
            onValueChange={setTermsChecked}
            className="mr-3"
            color={isTermsChecked ? "#4630EB" : undefined}
          />
          <Text className="text-gray-400 text-sm font-Poppins_400Regular">
            I accept the{" "}
            <Text
              className="text-white underline"
              onPress={() => handleLinkPress("terms")}
            >
              Terms of Service
            </Text>{" "}
            and{" "}
            <Text
              className="text-white underline"
              onPress={() => handleLinkPress("privacy")}
            >
              Privacy Policy
            </Text>
          </Text>
        </View>
        <TouchableOpacity
          onPress={handleEmailOTP}
          className={`w-full py-4 rounded-lg transition-colors duration-300 mt-6 mb-12 ${!isTermsChecked || loading === "email" || !email ? "bg-gray-800" : "bg-red-500"}`}
        >
          {loading === "email" ? (
            <ActivityIndicator color={"white"} />
          ) : (
            <Text className="text-white text-center text-lg font-Poppins_600SemiBold">
              Continue
            </Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => handleSignInWithSSO("oauth_apple")}
          disabled={!!loading}
          className={`w-full py-4 rounded-lg flex-row justify-center items-center bg-gray-800`}
        >
          {loading === "apple" ? (
            <ActivityIndicator color={"white"} />
          ) : (
            <>
              <Ionicons name="logo-apple" size={24} color="white" />
              <Text className="text-white ml-3 text-base text-center  font-Poppins_600SemiBold">
                Continue with Apple
              </Text>
            </>
          )}
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => handleSignInWithSSO("oauth_google")}
          disabled={!!loading}
          className={`w-full py-4 mt-4 rounded-lg flex-row justify-center items-center bg-gray-800`}
        >
          {loading === "google" ? (
            <ActivityIndicator color={"white"} />
          ) : (
            <>
              <Image
                source={require("@/assets/images/google.webp")}
                className="w-6 h-6"
              />
              <Text className="text-white ml-3 text-base text-center  font-Poppins_600SemiBold">
                Continue with Google
              </Text>
            </>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}
