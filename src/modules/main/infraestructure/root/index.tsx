import { createStackNavigator } from "@react-navigation/stack";
import { DetailScreen } from "../screens/detail";

const Stack = createStackNavigator();

export function RootStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Home" component={DetailScreen} />
    </Stack.Navigator>
  );
}
