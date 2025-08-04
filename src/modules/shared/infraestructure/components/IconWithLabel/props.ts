import { TextStyle, ViewStyle } from "react-native";

export interface IconWithLabelProps {
  icon: React.ReactNode;
  label: string;
  style?: ViewStyle;
  textStyle?: TextStyle;
}
