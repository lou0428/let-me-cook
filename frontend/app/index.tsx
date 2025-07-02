import { TouchableOpacity, Button, View, StyleSheet, Text } from "react-native";
import { useRouter } from "expo-router";

import Fonts from '../styles/fonts';
import GlobalColours from '../styles/colours';

export default function Index() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={[styles.button, { backgroundColor: GlobalColours.beige }]}
        onPress={() => router.push("/pantry")}
      >
        <Text style={styles.buttonText}>
          Pantry
        </Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={[styles.button, { backgroundColor: GlobalColours.beige }]}
        onPress={() => router.push("/add-ingredients")}
      >
        <Text style={styles.buttonText}>
          Add Ingredients
        </Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={[styles.button, { backgroundColor: GlobalColours.beige }]}
        onPress={() => router.push("/find")}
      >
        <Text style={styles.buttonText}>
          Find
        </Text>
      </TouchableOpacity>
      
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: GlobalColours.beige,
    padding: 20,
  },
  button: {
    width: '80%',
    padding: 15,
    marginVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: GlobalColours.green,
    fontSize: 16,
    fontWeight: '600',
  },
});
