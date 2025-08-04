import { TextStyle, ViewStyle } from "react-native";

export interface ChipItemProps {
  label: string;
  onPress?: () => void;
  icon?: React.ReactNode;
  style?: ViewStyle;
  labelStyle?: TextStyle;
}
