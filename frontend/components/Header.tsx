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
      <Ionicons
        onPress={() => router.push("/profile")}
        name="person-circle"
        size={34}
        color= "beige"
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
    top: 0,
    right: 10,
    fontSize: 24,
    fontWeight: "bold",
    color: GlobalColours.white,
    backgroundColor: "transparent",
    width: 80,
    textAlign: 'left',
  },
  logo: {
    width: 70,
    height: 70,
  },
  logoAndTitle: {
    width: 75,
    height: 60,
    position: "relative",
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
  },
});
