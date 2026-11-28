import { useState } from "react";
import type { ReactNode } from "react";
import {
  Pressable,
  TextInput,
  View,
} from "react-native-css/components";
import type {
  StyleProp,
  TextInputProps,
  TextStyle,
} from "react-native";

import { AuthSymbol, authSymbols } from "@/components/auth/auth-symbol";
import { AppText } from "@/components/ui/app-text";
import { designClasses } from "@/components/ui/design-classes";

type AuthFormFieldProps = Omit<
  TextInputProps,
  "onBlur" | "onFocus" | "style"
> & {
  label: string;
  icon: (typeof authSymbols)[keyof typeof authSymbols];
  error?: string;
  inputStyle?: StyleProp<TextStyle>;
  trailing?: ReactNode;
};

export function AuthFormField({
  error,
  icon,
  inputStyle,
  label,
  trailing,
  ...inputProps
}: AuthFormFieldProps) {
  const [focused, setFocused] = useState(false);

  return (
    <View style={styles.fieldGroup}>
      <View
        className={`${designClasses.authField} ${
          focused ? "border-lavender" : "border-transparent"
        }`}
      >
        <AuthSymbol name={icon} size={24} />
        <View style={styles.inputColumn}>
          <AppText style={styles.label} tone="onBrand" variant="caption">
            {label}
          </AppText>
          <TextInput
            accessibilityLabel={label}
            className={designClasses.authFieldInput}
            onBlur={() => setFocused(false)}
            onFocus={() => setFocused(true)}
            {...inputProps}
            style={inputStyle}
          />
        </View>
        {trailing}
      </View>
      {error ? (
        <AppText
          accessibilityLiveRegion="polite"
          tone="error"
          variant="caption"
        >
          {error}
        </AppText>
      ) : null}
    </View>
  );
}

export function PasswordVisibilityButton({
  visible,
  onPress,
}: {
  visible: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityLabel={visible ? "Hide password" : "Show password"}
      accessibilityRole="button"
      hitSlop={8}
      onPress={onPress}
      style={styles.visibilityButton}
    >
      <AuthSymbol
        name={visible ? authSymbols.eye : authSymbols.eyeOff}
        size={22}
      />
    </Pressable>
  );
}

const styles = {
  fieldGroup: {
    gap: 4,
  },
  inputColumn: {
    flex: 1,
    gap: 2,
  },
  label: {
    lineHeight: 20,
  },
  visibilityButton: {
    alignItems: "center" as const,
    height: 44,
    justifyContent: "center" as const,
    width: 44,
  },
};
