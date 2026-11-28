import { useState } from "react";
import { useSignIn, useSignUp } from "@clerk/expo";
import { router, useLocalSearchParams } from "expo-router";
import { Pressable, View } from "react-native-css/components";
import { StyleSheet } from "react-native";

import { AuthFooterLink } from "@/components/auth/auth-footer-link";
import { AuthFormField } from "@/components/auth/auth-form-field";
import { AuthScreenShell } from "@/components/auth/auth-screen-shell";
import { authSymbols } from "@/components/auth/auth-symbol";
import { AppText } from "@/components/ui/app-text";
import { Button } from "@/components/ui/button";

export default function VerifyEmailScreen() {
  const { signIn, fetchStatus: signInFetchStatus } = useSignIn();
  const { signUp, fetchStatus: signUpFetchStatus } = useSignUp();
  const { email: emailParam, flow: flowParam } = useLocalSearchParams<{
    email?: string | string[];
    flow?: string | string[];
  }>();
  const email = Array.isArray(emailParam)
    ? emailParam[0]?.trim() ?? ""
    : emailParam?.trim() ?? "";
  const flow = Array.isArray(flowParam) ? flowParam[0] : flowParam;
  const isSignIn = flow === "sign-in";
  const isFetching =
    signInFetchStatus === "fetching" || signUpFetchStatus === "fetching";
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [resendMessage, setResendMessage] = useState("");

  const verify = async () => {
    if (!/^\d{6}$/.test(code)) {
      setError("Enter the 6-digit code from your email.");
      return;
    }

    setError("");
    try {
      const result = isSignIn
        ? await signIn.emailCode.verifyCode({ code })
        : await signUp.verifications.verifyEmailCode({ code });
      if (result.error) {
        setError(result.error.message);
        return;
      }

      const status = isSignIn ? signIn.status : signUp.status;
      if (status !== "complete") {
        setError("We couldn't complete verification. Please start over.");
        return;
      }

      const { error: finalizeError } = isSignIn
        ? await signIn.finalize()
        : await signUp.finalize();
      if (finalizeError) {
        setError(finalizeError.message);
        return;
      }

      router.replace("/(tabs)");
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "We couldn't verify that code. Please try again.",
      );
    }
  };

  const resendCode = async () => {
    setError("");
    setResendMessage("");
    try {
      const result = isSignIn
        ? await signIn.emailCode.sendCode()
        : await signUp.verifications.sendEmailCode();
      if (result.error) {
        setError(result.error.message);
        return;
      }
      setCode("");
      setResendMessage("A new verification code has been sent.");
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "We couldn't resend the code. Please try again.",
      );
    }
  };

  const startOver = async () => {
    const { error: resetError } = isSignIn
      ? await signIn.reset()
      : await signUp.reset();
    if (resetError) {
      setError(resetError.message);
      return;
    }
    router.replace(isSignIn ? "/sign-in" : "/auth");
  };

  if (!email || (flow !== "sign-in" && flow !== "sign-up")) {
    return (
      <AuthScreenShell
        description="Start by creating an account or signing in."
        title="Verify your email"
      >
        <Button
          accessibilityLabel="Create account"
          onPress={() => router.replace("/auth")}
        >
          <AppText variant="button" tone="onBrand">
            Create account
          </AppText>
        </Button>
        <AuthFooterLink
          href="/sign-in"
          label="Sign in"
          prompt="Already have an account?"
        />
      </AuthScreenShell>
    );
  }

  return (
    <AuthScreenShell
      description={`Enter the 6-digit code we sent to ${email}.`}
      footer={
        <Pressable
          accessibilityRole="button"
          disabled={isFetching}
          onPress={startOver}
          style={({ pressed }) => ({ opacity: pressed ? 0.65 : 1 })}
        >
          <AppText
            className="font-caption text-text-primary underline"
            tone="onBrand"
            variant="caption"
          >
            Use a different email
          </AppText>
        </Pressable>
      }
      title="Verify your email"
    >
      <AuthFormField
        autoCapitalize="none"
        error={error}
        icon={authSymbols.lock}
        inputStyle={styles.codeInput}
        keyboardType="number-pad"
        label="Verification code"
        maxLength={6}
        onChangeText={(value) => {
          setCode(value.replace(/\D/g, "").slice(0, 6));
          setError("");
          setResendMessage("");
        }}
        placeholder="000000"
        value={code}
      />
      {resendMessage ? (
        <AppText
          accessibilityLiveRegion="polite"
          tone="muted"
          variant="caption"
        >
          {resendMessage}
        </AppText>
      ) : null}
      <Button
        accessibilityLabel="Verify email"
        disabled={isFetching}
        onPress={verify}
        style={styles.primaryButton}
      >
        <AppText variant="button" tone="onBrand">
          Verify email
        </AppText>
      </Button>
      <View style={styles.resendRow}>
        <AppText tone="muted" variant="caption">
          Didn&apos;t get a code?
        </AppText>
        <Pressable
          accessibilityRole="button"
          disabled={isFetching}
          onPress={resendCode}
          style={({ pressed }) => ({ opacity: pressed ? 0.65 : 1 })}
        >
          <AppText
            className="font-caption underline"
            tone="onBrand"
            variant="caption"
          >
            Resend code
          </AppText>
        </Pressable>
      </View>
    </AuthScreenShell>
  );
}

const styles = StyleSheet.create({
  codeInput: {
    letterSpacing: 8,
    textAlign: "center",
  },
  primaryButton: {
    minHeight: 56,
    width: "100%",
  },
  resendRow: {
    alignItems: "center",
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    justifyContent: "center",
  },
});
