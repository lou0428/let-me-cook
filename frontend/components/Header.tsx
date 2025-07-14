import GlobalColours from "@/styles/colours";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";
import { Image, StyleSheet, Text, View } from "react-native";

import companyLogo from "../assets/images/companyLogo.jpg";
import LinkView from "./LinkView";

export default function Header() {
  const router = useRouter();

  return (
    <View style={styles.header}>
      <LinkView href="/home" style={styles.logoAndTitle}>
        <Image source={companyLogo} style={styles.logo}/>
        <Text style={styles.title}>
          Let Me Cook
        </Text>      
      </LinkView>
      <Ionicons onPress={() => router.push("/payment")} name="diamond" size={28} color={GlobalColours.darkGreen} style={styles.premiumButton}/>
      <Ionicons
        onPress={() => router.push("/profile")}
        name="person-circle"
        size={56}
        color={GlobalColours.white}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    width: '95%',
    alignSelf: 'center',
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 14,
    backgroundColor: GlobalColours.green,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: GlobalColours.white,
    backgroundColor: "transparent",
    width: "auto",
    textAlign: 'center',
  },
  logo: {
    width: 70,
    height: 70,
  },
  logoAndTitle: {
    width: 90,
    position: "relative",
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
  },
  premiumButton: {
    position: "absolute",
    right: 85,
  },
});
