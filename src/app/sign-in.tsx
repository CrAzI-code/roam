import { useState } from "react";
import { useSignIn } from "@clerk/expo";
import { router, useLocalSearchParams } from "expo-router";
import { StyleSheet } from "react-native";
import { View } from "react-native-css/components";

import { AuthFooterLink } from "@/components/auth/auth-footer-link";
import { AuthFormField } from "@/components/auth/auth-form-field";
import { AuthScreenShell } from "@/components/auth/auth-screen-shell";
import { AuthSocialButtons } from "@/components/auth/auth-social-buttons";
import { authSymbols } from "@/components/auth/auth-symbol";
import {
  isValidEmail,
  normalizeEmail,
} from "@/components/auth/auth-validation";
import { AppText } from "@/components/ui/app-text";
import { Button } from "@/components/ui/button";

export default function SignInScreen() {
  const { signIn, fetchStatus } = useSignIn();
  const { email: emailParam } = useLocalSearchParams<{
    email?: string | string[];
  }>();
  const initialEmail = Array.isArray(emailParam)
    ? emailParam[0] ?? ""
    : emailParam ?? "";
  const [email, setEmail] = useState(initialEmail);
  const [emailError, setEmailError] = useState("");
  const [requestError, setRequestError] = useState("");

  const submit = async () => {
    if (!isValidEmail(email)) {
      setEmailError("Enter a valid email address.");
      return;
    }

    const normalizedEmail = normalizeEmail(email);
    setEmailError("");
    setRequestError("");
    try {
      const { error } = await signIn.emailCode.sendCode({
        emailAddress: normalizedEmail,
      });
      if (error) {
        setRequestError(error.message);
        return;
      }

      router.push({
        pathname: "/verify",
        params: { email: normalizedEmail, flow: "sign-in" },
      });
    } catch (error) {
      setRequestError(
        error instanceof Error
          ? error.message
          : "We couldn't send a sign-in code. Please try again.",
      );
    }
  };

  return (
    <AuthScreenShell
      description="Enter your email and we'll send you a sign-in code."
      footer={
        <AuthFooterLink
          href="/auth"
          label="Create account"
          prompt="Don't have an account?"
        />
      }
      title="Welcome back"
    >
      <View style={styles.fields}>
        <AuthFormField
          autoCapitalize="none"
          autoComplete="email"
          autoCorrect={false}
          error={emailError}
          icon={authSymbols.email}
          keyboardType="email-address"
          label="Email address"
          onChangeText={(value) => {
            setEmail(value);
            setEmailError("");
            setRequestError("");
          }}
          placeholder="you@example.com"
          textContentType="emailAddress"
          value={email}
        />
      </View>
      {requestError ? (
        <AppText accessibilityLiveRegion="polite" tone="error" variant="caption">
          {requestError}
        </AppText>
      ) : null}
      <Button
        accessibilityLabel="Send sign-in code"
        disabled={fetchStatus === "fetching"}
        onPress={submit}
        style={styles.primaryButton}
      >
        <AppText variant="button" tone="onBrand">
          Email me a code
        </AppText>
      </Button>
      <AuthSocialButtons />
    </AuthScreenShell>
  );
}

const styles = StyleSheet.create({
  fields: {
    gap: 12,
  },
  primaryButton: {
    minHeight: 56,
    width: "100%",
  },
});
