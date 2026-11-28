import { useState } from "react";
import { useSignUp } from "@clerk/expo";
import { router } from "expo-router";
import { StyleSheet, View as NativeView } from "react-native";
import { View } from "react-native-css/components";

import { AuthFooterLink } from "@/components/auth/auth-footer-link";
import { AuthFormField } from "@/components/auth/auth-form-field";
import { AuthScreenShell } from "@/components/auth/auth-screen-shell";
import { AuthSocialButtons } from "@/components/auth/auth-social-buttons";
import { authSymbols, AuthSymbol } from "@/components/auth/auth-symbol";
import {
  isValidEmail,
  normalizeEmail,
} from "@/components/auth/auth-validation";
import { AppText } from "@/components/ui/app-text";
import { Button } from "@/components/ui/button";

export default function SignUpScreen() {
  const { signUp, fetchStatus } = useSignUp();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<{ fullName?: string; email?: string }>(
    {},
  );
  const [requestError, setRequestError] = useState("");

  const submit = async () => {
    const trimmedName = fullName.trim();
    const normalizedEmail = normalizeEmail(email);
    const nextErrors = {
      fullName: trimmedName ? undefined : "Enter your full name.",
      email: isValidEmail(email) ? undefined : "Enter a valid email address.",
    };
    setErrors(nextErrors);
    setRequestError("");
    if (Object.values(nextErrors).some(Boolean)) {
      return;
    }

    const [firstName, ...lastNameParts] = trimmedName.split(/\s+/);
    if (!firstName) {
      setErrors({ fullName: "Enter your full name." });
      return;
    }

    try {
      const { error: createError } = await signUp.create({
        emailAddress: normalizedEmail,
        firstName,
        lastName: lastNameParts.join(" ") || undefined,
      });
      if (createError) {
        setRequestError(createError.message);
        return;
      }

      const { error: sendError } =
        await signUp.verifications.sendEmailCode();
      if (sendError) {
        setRequestError(sendError.message);
        return;
      }

      router.push({
        pathname: "/verify",
        params: { email: normalizedEmail, flow: "sign-up" },
      });
    } catch (error) {
      setRequestError(
        error instanceof Error
          ? error.message
          : "We couldn't start sign-up. Please try again.",
      );
    }
  };

  return (
    <AuthScreenShell
      description="Create your Roam account to save stays and find your next getaway."
      footer={
        <AuthFooterLink
          href="/sign-in"
          label="Sign in"
          prompt="Already have an account?"
        />
      }
      title={"Create\nyour account"}
    >
      <View style={styles.fields}>
        <AuthFormField
          autoCapitalize="words"
          autoComplete="name"
          error={errors.fullName}
          icon={authSymbols.person}
          label="Full name"
          onChangeText={(value) => {
            setFullName(value);
            setErrors((current) => ({ ...current, fullName: undefined }));
            setRequestError("");
          }}
          placeholder="e.g. Adrian Hajdin"
          textContentType="name"
          value={fullName}
        />
        <AuthFormField
          autoCapitalize="none"
          autoComplete="email"
          autoCorrect={false}
          error={errors.email}
          icon={authSymbols.email}
          keyboardType="email-address"
          label="Email address"
          onChangeText={(value) => {
            setEmail(value);
            setErrors((current) => ({ ...current, email: undefined }));
            setRequestError("");
          }}
          placeholder="you@example.com"
          textContentType="emailAddress"
          value={email}
        />
      </View>
      <NativeView nativeID="clerk-captcha" />
      {requestError ? (
        <AppText accessibilityLiveRegion="polite" tone="error" variant="caption">
          {requestError}
        </AppText>
      ) : null}
      <Button
        accessibilityLabel="Create account"
        disabled={fetchStatus === "fetching"}
        onPress={submit}
        style={styles.primaryButton}
      >
        <AppText variant="button" tone="onBrand">
          Create account
        </AppText>
        <AuthSymbol
          name={authSymbols.forward}
          size={22}
          style={styles.forwardArrow}
        />
      </Button>
      <AppText tone="muted" variant="caption">
        We&apos;ll email you a verification code to finish creating your account.
      </AppText>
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
    position: "relative",
    width: "100%",
  },
  forwardArrow: {
    position: "absolute",
    right: 20,
  },
});
