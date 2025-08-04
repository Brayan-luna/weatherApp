import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import { RootStack } from "./src/modules/main/infraestructure/root";
import { NavigationContainer } from "@react-navigation/native";
import { PaperProvider } from "react-native-paper";
import { theme } from "./src/modules/shared/infraestructure/theme";
import palette from "./src/modules/shared/infraestructure/theme/palette.json";

export default function App() {
  return (
    <PaperProvider
      theme={{
        ...theme,
        colors: {
          ...theme.colors,
          ...palette,
        },
      }}
    >
      <NavigationContainer>
        <RootStack />
      </NavigationContainer>
    </PaperProvider>
  );
}
