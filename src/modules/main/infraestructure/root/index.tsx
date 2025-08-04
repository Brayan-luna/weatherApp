import { createStackNavigator } from "@react-navigation/stack";
import { DetailScreen } from "../screens/detail";
import { LinearGradient } from "expo-linear-gradient";

const Stack = createStackNavigator();

export function RootStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Home"
        component={DetailScreen}
        options={{
          headerShown: false,
        }}
      />
    </Stack.Navigator>
  );
}
