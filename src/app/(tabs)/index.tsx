import { useAppTheme } from "@/hooks/use-app-theme";
import { useState } from "react";
import { TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Capture() {
  const theme = useAppTheme();
  const [thought, setThought] = useState("");

  return (
    <SafeAreaView
      className="flex-1 bg-background"
      edges={["top", "left", "right"]}
    >
      <TextInput
        className="flex-1 w-full px-xl pt-2xl font-sans text-foreground text-lg"
        multiline
        scrollEnabled
        textAlignVertical="top"
        value={thought}
        onChangeText={setThought}
        placeholder="What's on your mind now?"
        placeholderTextColor={theme.textSecondary}
      />
    </SafeAreaView>
  );
}
