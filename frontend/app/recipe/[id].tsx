import { useLocalSearchParams } from "expo-router";
import { Text, View, StyleSheet, Image, FlatList, Button } from "react-native";

import Fonts from "../../styles/fonts";
import GlobalColours from "../../styles/colours";
import { RecipeFull } from "@/api/types";

const DUMMY_DATA: RecipeFull = {
  name: "Raw Egg",
  id: "1",
  cuisine: "French",
  calories: 100,
  cookware: 2,
  difficulty: "Easy",
  cooking_time: 0,
  image:
    "https://www.australianeggs.org.au/assets/tiles/eggs-on-plate__FocusFillWyIwLjAwIiwiMC4wMCIsMTIwMCw2Mjhd.png",
  ingredients: [{ name: "Egg", quantity: 1 }],
  description: "A simple recipe for a raw egg dish.",
  instructions: ["Crack the egg into a bowl.", "Enjoy the raw egg."],
};

const getDifficultyStyle = (difficulty: string) => {
  switch (difficulty.toLowerCase()) {
    case 'easy':
      return styles.easy;
    case 'medium':
      return styles.medium;
    case 'hard':
      return styles.hard;
    default:
      return styles.default;
  }
};

export default function RecipePage() {
  const { id } = useLocalSearchParams();
  const recipe = DUMMY_DATA;

  return (
    <View style={styles.container}>
      <Image source={{ uri: recipe.image }} style={styles.recipeImage} />

      <Text style={styles.heading}>{recipe.name}</Text>

      <View style={styles.recipeMainInfo}>
        <Text style={[styles.difficultyText, getDifficultyStyle(recipe.difficulty)]}>
          {recipe.difficulty}
        </Text>
        <Text style={styles.infoText}>{recipe.cuisine}</Text>
        <Text style={styles.infoText}>Cook time: {recipe.cooking_time} min</Text>
      </View>

      <View style={styles.recipeInfo}>
        <Text style={styles.infoText}>Calories: {recipe.calories}</Text>
        <Text style={styles.infoText}>Cookware: {recipe.cookware}</Text>
      </View>

      <Text style={styles.heading}>Description</Text>
      <Text>{recipe.description}</Text>

      <Text style={styles.heading}>Ingredients</Text>
      <View>
        <FlatList
          data={recipe.ingredients}
          keyExtractor={(item) => item.name}
          renderItem={(item) => (
            <View style={styles.bulletRow}>
              <View style={styles.bulletPoint}/>
              <Text>{item.item.name} x{item.item.quantity}</Text>
            </View>
          )}
        />
      </View>

      <Text style={styles.heading}>Directions</Text>
      <View>
        {recipe.instructions.map((step, index) => (
          <View key={index}>
            <Text>{index + 1}. {step}</Text>
          </View>
        ))}
      </View>

      <Button title="Finished!" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: GlobalColours.lightGreen,
    padding: 20,
    width: '90%',
    alignSelf: 'center',
    borderRadius: 16,
  },
  heading: {
    fontFamily: Fonts.titleBold,
    fontSize: 24,
    marginBottom: 10,
  },
  recipeImage: {
    height: 200, 
    width: 300,
    resizeMode: 'contain',
    alignSelf: 'center',
  },
  difficultyText: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 16,
    fontSize: 14,
    fontWeight: '600',
    overflow: 'hidden',
    alignSelf: 'flex-start',
    marginRight: 10,
  },
  easy: {
    backgroundColor: '#e6f7e0',
    color: '#2e7d32',
  },
  medium: {
    backgroundColor: '#fff3e0',
    color: '#ff6d00',
  },
  hard: {
    backgroundColor: '#ffebee',
    color: '#c62828',
  },
  default: {
    backgroundColor: '#f5f5f5',
    color: '#212121',
  },
  infoText: {
    marginRight: 10,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 16,
    fontSize: 14,
    fontWeight: '600',
    overflow: 'hidden',
    alignSelf: 'flex-start',
    backgroundColor: GlobalColours.green,
    color: GlobalColours.white,
  },
  recipeMainInfo: {
    flexDirection: 'row',
  },
  recipeInfo: {
    flexDirection: 'row',
    marginTop: 8,
    marginBottom: 10,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  bulletPoint: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'black',
    marginRight: 8,
  },
});
