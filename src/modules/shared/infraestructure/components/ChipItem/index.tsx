import { View } from "react-native";
import { ChipItemProps } from "./props";
import { Text } from "react-native-paper";

export function ChipItem(props: Readonly<ChipItemProps>) {
  return (
    <View style={props.style}>
      {props.icon}
      <Text style={props.labelStyle}>{props.label}</Text>
    </View>
  );
}
