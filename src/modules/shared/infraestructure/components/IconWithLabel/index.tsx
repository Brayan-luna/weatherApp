import { View } from "react-native";
import { Text } from "react-native-paper";
import { IconWithLabelProps } from "./props";

export function IconWithLabel(props: Readonly<IconWithLabelProps>) {
  return (
    <View style={props.style}>
      {props.icon}
      <Text style={props.textStyle}>{props.label}</Text>
    </View>
  );
}
