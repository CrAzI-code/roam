import { StyleSheet } from "react-native";
import { SymbolView } from "expo-symbols";
import { TextInput, View } from "react-native-css/components";

import { PressableScale } from "@/components/ui/pressable-scale";

export function StaySearchField({
  onChangeText,
  onSubmit,
  placeholder = "quiet pet friendly cabin with hot tub",
  value,
}: {
  onChangeText: (value: string) => void;
  onSubmit: () => void;
  placeholder?: string;
  value: string;
}) {
  return (
    <View className="flex-row items-center gap-3 rounded-panel bg-lavender px-4 py-2">
      <SymbolView
        accessibilityElementsHidden
        name={{ ios: "sparkles", android: "auto_awesome", web: "auto_awesome" }}
        size={21}
        tintColor="#0B0B1A"
      />
      <TextInput
        accessibilityLabel="Describe the stay you want"
        autoCapitalize="sentences"
        autoCorrect={false}
        className="min-h-11 flex-1 bg-transparent p-0 font-body text-body text-text-primary"
        onChangeText={onChangeText}
        onSubmitEditing={onSubmit}
        placeholder={placeholder}
        placeholderTextColor="#4B4658"
        returnKeyType="search"
        value={value}
      />
      <PressableScale
        accessibilityLabel="Search stays"
        onPress={onSubmit}
        style={styles.searchButton}
      >
        <View className="h-full w-full items-center justify-center rounded-pill bg-surface-white">
          <SymbolView
            accessibilityElementsHidden
            name={{ ios: "arrow.up.right", android: "north_east", web: "north_east" }}
            size={24}
            tintColor="#0B0B1A"
          />
        </View>
      </PressableScale>
    </View>
  );
}

const styles = StyleSheet.create({
  searchButton: {
    height: 46,
    width: 46,
  },
});
