import { Colors } from "@/constants/theme";
import { useColorScheme } from "nativewind";

export function useAppTheme() {
  const { colorScheme } = useColorScheme();

  return Colors[colorScheme === "dark" ? "dark" : "light"];
}
