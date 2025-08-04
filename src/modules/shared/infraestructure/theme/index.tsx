import { MD3LightTheme, useTheme } from "react-native-paper";

import palette from "./palette.json";
export type PaleteString = keyof typeof palette;
export const theme = {
  ...MD3LightTheme,

  colors: {
    ...MD3LightTheme.colors,
    brandPrimary: "#fefefe",
    ...palette,
  },
};

export type AppTheme = typeof theme;

export const useAppTheme = () => useTheme<AppTheme>();
