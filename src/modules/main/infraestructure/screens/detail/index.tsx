import { LinearGradient } from "expo-linear-gradient";
import { View, Text, useWindowDimensions } from "react-native";
import { useStyles } from "./styles";
import { SafeAreaView } from "react-native-safe-area-context";
import { IconButton } from "react-native-paper";
import AntDesign from "@expo/vector-icons/AntDesign";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { format } from "date-fns";
import { ChipItem } from "../../../../shared/infraestructure/components/ChipItem";
import Entypo from "@expo/vector-icons/Entypo";
import EvilIcons from "@expo/vector-icons/EvilIcons";
import { IconWithLabel } from "../../../../shared/infraestructure/components/IconWithLabel";

export function DetailScreen() {
  const { styles, colors } = useStyles();

  return (
    <LinearGradient
      // Background Linear Gradient
      colors={[
        colors.color02,
        colors.color03,
        colors.color04,
        colors.color05,
        colors.color06,
      ]}
      locations={[0, 0.3, 0.5, 0.7, 1]}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={{
        flex: 1,
      }}
    >
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <IconButton
            style={styles.iconOptions}
            icon={() => (
              <AntDesign name="appstore-o" size={24} color={colors.color07} />
            )}
            onPress={() => {}}
          />
          <Text style={styles.labelCity}>Cucuta</Text>
          <IconButton
            style={styles.iconBell}
            icon={() => (
              <FontAwesome name="bell-o" size={24} color={colors.color07} />
            )}
            onPress={() => {}}
          />
        </View>
        {/* main content */}
        <View style={styles.dateContainer}>
          <Text style={styles.labelDate}>
            {format(new Date(), "EEEE, dd MMMM")}
          </Text>
          <ChipItem
            label="Real time"
            labelStyle={styles.labelChip}
            style={styles.chipItem}
            icon={<Entypo name="dot-single" size={24} color="red" />}
          />
        </View>
        <IconWithLabel
          icon={<EvilIcons name="location" size={28} color={colors.color07} />}
          label="Cucuta, Colombia"
          style={styles.locationContainer}
          textStyle={styles.labelLocation}
        />

        <></>
      </SafeAreaView>
    </LinearGradient>
  );
}
