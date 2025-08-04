import { StyleSheet } from "react-native";
import { useAppTheme } from "../../../../shared/infraestructure/theme";

export function useStyles() {
  const { colors } = useAppTheme();

  return {
    colors,
    styles: StyleSheet.create({
      background: {
        flex: 1,
        backgroundColor: colors.brandPrimary,
      },
      container: {
        flex: 1,
        paddingHorizontal: 16,
      },
      iconOptions: {
        borderWidth: 1,
        borderColor: colors.color07,
        borderRadius: 100,
      },
      iconBell: {
        borderWidth: 1,
        borderColor: colors.color07,
        borderRadius: 100,
      },
      labelCity: {
        color: colors.color07,
        fontSize: 20,
        fontWeight: "bold",
      },
      header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
      },
      dateContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: 20,
      },
      labelDate: {
        color: colors.color07,
        fontSize: 18,
        fontWeight: "bold",
      },
      labelChip: {
        color: colors.color07,
        fontSize: 14,
        fontWeight: "bold",
      },
      chipItem: {
        backgroundColor: colors.color01 + "60",
        paddingHorizontal: 10,
        borderRadius: 5,
        flexDirection: "row",
        alignItems: "center",
      },
      locationContainer: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 20,
      },
      labelLocation: {
        color: colors.color07,
        fontSize: 14,
      },
    }),
  };
}
