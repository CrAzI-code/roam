import type { ComponentProps } from "react";
import { SymbolView } from "expo-symbols";
import type { StyleProp, ViewStyle } from "react-native";

type AuthSymbolName = NonNullable<ComponentProps<typeof SymbolView>["name"]>;

export const authSymbols = {
  apple: { ios: "apple.logo", android: "phone_iphone", web: "phone_iphone" },
  back: { ios: "chevron.left", android: "arrow_back", web: "arrow_back" },
  email: { ios: "envelope", android: "mail", web: "mail" },
  eye: { ios: "eye", android: "visibility", web: "visibility" },
  eyeOff: { ios: "eye.slash", android: "visibility_off", web: "visibility_off" },
  forward: { ios: "arrow.right", android: "arrow_forward", web: "arrow_forward" },
  lock: { ios: "lock", android: "lock", web: "lock" },
  person: { ios: "person", android: "person", web: "person" },
} satisfies Record<string, AuthSymbolName>;

// SymbolView needs a native color value; this matches the text-primary token.
const AUTH_ICON_TINT = "#0B0B1A";

export function AuthSymbol({
  name,
  size = 24,
  style,
}: {
  name: AuthSymbolName;
  size?: number;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <SymbolView
      name={name}
      size={size}
      tintColor={AUTH_ICON_TINT}
      style={style}
    />
  );
}
