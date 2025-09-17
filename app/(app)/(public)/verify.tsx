import { emailAtom } from "@/store/login";
import {
  isClerkAPIResponseError,
  useSignIn,
  useSignUp,
} from "@clerk/clerk-expo";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useAtomValue } from "jotai";
import { useEffect, useRef, useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const Verify = () => {
  const router = useRouter();
  const { isLogin } = useLocalSearchParams<{ isLogin?: string }>();

  const [code, setCode] = useState<string[]>([]);
  const [countdown, setCountdown] = useState(60);
  const [isTimerRunning, setIsTimerRunning] = useState(true);
  const inputRef = useRef<TextInput | null>(null);

  const email = useAtomValue(emailAtom);
  const { signUp, setActive } = useSignUp();
  const { signIn } = useSignIn();
  const isCodeComplete =
    code.length === 6 && code.every((digit) => digit !== "");

  useEffect(() => {
    // Focus hidden input on mount
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    let timer: ReturnType<typeof setInterval>;
    if (isTimerRunning && countdown > 0) {
      timer = setInterval(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
    } else if (countdown === 0) {
      setIsTimerRunning(false);
    }
    return () => clearInterval(timer);
  }, [countdown, isTimerRunning]);

  const handleCreateAccount = async () => {
    try {
      const result = await signUp!.attemptEmailAddressVerification({
        code: code.join(""),
      });

      if (result.createdSessionId) {
        await setActive!({ session: result.createdSessionId });
      }
    } catch (err) {
      if (isClerkAPIResponseError(err)) {
        Alert.alert("Error", err.errors[0].message);
      } else {
        Alert.alert("Error", "Something went wrong during verification");
      }
    }
  };

  const handleSignIn = async () => {
    try {
      const result = await signIn!.attemptFirstFactor({
        strategy: "email_code",
        code: code.join(""),
      });

      if (result.createdSessionId) {
        await setActive!({ session: result.createdSessionId });
      }
    } catch (err) {
      if (isClerkAPIResponseError(err)) {
        Alert.alert("Error", err.errors[0].message);
      } else {
        Alert.alert("Error", "Something went wrong during sign in");
      }
    }
  };

  const handleResendCode = async () => {
    if (countdown === 0) {
      setCountdown(60);
      setIsTimerRunning(true);
    }

    try {
      if (isLogin) {
        // For sign-in flow, we need to create a new sign-in attempt
        await signIn!.create({
          strategy: "email_code",
          identifier: email,
        });
      } else {
        // For sign-up flow, prepare verification
        await signUp!.prepareVerification({ strategy: "email_code" });
      }
    } catch (err) {
      if (isClerkAPIResponseError(err)) {
        Alert.alert("Error", err.errors[0].message);
      }
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1"
    >
      <View className="flex-1 bg-black px-6 pt-safe">
        {/* Back Button */}
        <TouchableOpacity
          onPress={() => router.back()}
          className="w-10 h-10 justify-center bg-gray-800 rounded-xl"
        >
          <MaterialCommunityIcons name="chevron-left" size={32} color="white" />
        </TouchableOpacity>

        {/* Title */}
        <Text className="text-white text-xl font-Poppins_600SemiBold mt-20">
          Enter code
        </Text>

        {/* Subtitle */}
        <Text className="text-gray-400 mt-2 font-Poppins_400Regular">
          Check your email and enter the code sent to{"\n"}
          <Text className="text-white">{email}</Text>
        </Text>

        {/* Code Input */}
        <TouchableOpacity
          activeOpacity={1}
          onPress={() => inputRef.current?.focus()}
        >
          <View className="flex-row justify-between mt-8">
            {Array.from({ length: 6 }, (_, index) => {
              const char = code[index] ?? "";
              const isFocused = index === code.length;
              return (
                <View
                  key={index}
                  className={`w-[52px] h-[52px] rounded-lg items-center justify-center bg-gray-800
                    ${isFocused ? "border-2 border-primary" : ""}`}
                >
                  <Text className="text-white text-xl">{char}</Text>
                </View>
              );
            })}
          </View>
        </TouchableOpacity>

        {/* Hidden TextInput */}
        <TextInput
          ref={inputRef}
          value={code.join("")}
          onChangeText={(text) => {
            const digits = text.replace(/\D/g, "").slice(0, 6).split("");
            setCode(digits);
          }}
          keyboardType="number-pad"
          textContentType="oneTimeCode"
          autoComplete="one-time-code"
          maxLength={6}
          style={{ position: "absolute", opacity: 0, height: 0, width: 0 }}
          autoFocus
        />

        {/* Resend Code */}
        <TouchableOpacity
          className={`mt-6`}
          onPress={handleResendCode}
          disabled={countdown > 0}
        >
          <Text
            className={`font-Poppins_500Medium ${
              countdown > 0 ? "text-gray-400" : "text-primary"
            }`}
          >
            Resend code {countdown > 0 ? `(${countdown})` : ""}
          </Text>
        </TouchableOpacity>

        {/* Create Account / Sign In Button */}
        <TouchableOpacity
          className={`rounded-lg py-4 mt-auto mb-8 ${
            isCodeComplete ? "bg-primary" : "bg-gray-900"
          }`}
          disabled={!isCodeComplete}
          onPress={isLogin ? handleSignIn : handleCreateAccount}
        >
          <Text
            className={`text-center text-lg font-Poppins_600SemiBold ${
              !isCodeComplete ? "text-gray-400" : "text-white"
            }`}
          >
            {isLogin ? "Sign in" : "Create account"}
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

export default Verify;
