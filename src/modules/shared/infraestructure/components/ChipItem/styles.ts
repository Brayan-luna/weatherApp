import { StyleSheet } from "react-native";
import { useAppTheme } from "../../../../shared/infraestructure/theme";

export function useStyles() {
  const { colors } = useAppTheme();

  return {
    colors,
    styles: StyleSheet.create({}),
  };
}
