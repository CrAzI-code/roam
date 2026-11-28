import { Text } from "react-native-css/components";
import type { TextProps } from "react-native";

import { designClasses } from "@/components/ui/design-classes";

type AppTextProps = TextProps & {
  variant?: keyof typeof designClasses.text;
  tone?: keyof typeof designClasses.tone;
  className?: string;
};

export function AppText({
  variant = "body",
  tone = "primary",
  className,
  ...props
}: AppTextProps) {
  const classes = [
    designClasses.text[variant],
    designClasses.tone[tone],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return <Text className={classes} {...props} />;
}
