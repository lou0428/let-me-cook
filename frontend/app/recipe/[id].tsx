import { useLocalSearchParams } from "expo-router";
import { Text, View, StyleSheet, Image } from "react-native";

import recipeImage from '../../assets/images/recipe_images/rawEggRecipeImg.png';

import Fonts from '../../styles/fonts';
import GlobalColours from '../../styles/colours';

export default function RecipePage() {
  const { id } = useLocalSearchParams();

  return (
    <View style={styles.container}>
      <Image 
        source={recipeImage}
        style={{ width: 200, height: 200 }}
      />

      <Text>{id}</Text>
      <View>
        <Text>Recipe Title</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: GlobalColours.lightGreen,
    padding: 0,
  },
})
