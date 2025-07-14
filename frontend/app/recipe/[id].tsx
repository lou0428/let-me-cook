import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import StarRating from "react-native-star-rating-widget";
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';

import { RecipeFull } from "@/api/types";
import PopupModal from "@/components/PopupModal";
import { useApi } from "@/hooks/useApi";
import GlobalColours from "../../styles/colours";
import Fonts from "../../styles/fonts";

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
    case "easy":
      return styles.easy;
    case "medium":
      return styles.medium;
    case "hard":
      return styles.hard;
    default:
      return styles.default;
  }
};

const RatingSatisfaction = () => {
  const [rating, setRating] = useState(0);
  return <StarRating rating={rating} onChange={setRating} />;
};

const RatingDifficulty = () => {
  const [rating, setRating] = useState(0);
  return (
    <StarRating
      rating={rating}
      onChange={setRating}
      maxStars={3}
      enableHalfStar={false}
    />
  );
};

export default function RecipePage() {
  const navigation = useNavigation();

  const { id } = useLocalSearchParams();
  // const {
  //   data: recipe,
  //   loading,
  //   error,
  // } = useGet<RecipeFull | null>(`/recipes/${id}`, null);
  const cooked = useApi(`/recipes/${id}/cooked`, "POST");
  // TODO: use actual data. Don't currently since don't have ids that work yet
  const recipe = DUMMY_DATA;
  const router = useRouter();

  const [isModalVisible, setIsModalVisible] = useState(false);

  function handleFinished() {
    setIsModalVisible(true);
    // cooked(undefined);
    // TODO: show a loading indicator before the ratings appear in the modal (but loading thing is in modal) until this returns
  }

  const handleSubmit = () => {
    setIsModalVisible(false);
    router.replace("/home");
  };

  // if (loading) {
  //   return <Text>Loading</Text>;
  // }
  //
  // if (error) {
  //   return <Text>Error: {error}</Text>;
  // }

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons 
              name="arrow-back-ios-new" 
              size={30} 
              color={GlobalColours.darkGreen} 
              style={styles.backButton} 
          />
      </TouchableOpacity>

      <View style={styles.header}>
          <Text style={styles.headingText}>{recipe.name}</Text>
      </View>

      <Image source={{ uri: recipe.image }} style={styles.recipeImage} />

      <View style={styles.recipeInfoSection}>
        <View style={styles.recipeMainInfo}>
          <Text
            style={[styles.difficultyText, getDifficultyStyle(recipe.difficulty)]}
          >
            {recipe.difficulty}
          </Text>
          <Text style={styles.infoText}>{recipe.cuisine}</Text>
          <Text style={styles.infoText}>
            Cook time: {recipe.cooking_time} min
          </Text>
        </View>

        <View style={styles.recipeInfo}>
          <Text style={styles.infoText}>Calories: {recipe.calories}</Text>
          <Text style={styles.infoText}>Cookware: {recipe.cookware}</Text>
        </View>
      </View>

      <Text style={styles.sectionHeader}>Description</Text>
      <Text style={[styles.contentTextContainer, styles.contentText]}>{recipe.description}</Text>

      <Text style={styles.sectionHeader}>Ingredients</Text>
      <View>
        <FlatList
          data={recipe.ingredients}
          keyExtractor={(item) => item.name}
          renderItem={(item) => (
            <View style={[styles.bulletRow, styles.contentTextContainer]}>
              <View style={styles.bulletPoint} />
              <Text style={styles.contentText}>
                {item.item.name} x{item.item.quantity}
              </Text>
            </View>
          )}
        />
      </View>

      <Text style={styles.sectionHeader}>Directions</Text>
      <View style={styles.contentTextContainer}>
        {recipe.instructions.map((step, index) => (
          <View key={index}>
            <Text style={styles.contentText}>
              {index + 1}. {step}
            </Text>
          </View>
        ))}
      </View>

      <TouchableOpacity onPress={handleFinished} style={styles.finishedButton}>
        <Text style={styles.finishedButtonText}>Finished!</Text>
      </TouchableOpacity>
      <PopupModal
        title="Rate this Recipe"
        visible={isModalVisible}
        onClose={() => setIsModalVisible(true)}
      >
        <View style={{ alignItems: "center" }}>
          <View style={{ alignItems: "center" }}>
            <Text>Recipe Satisfaction</Text>
            <RatingSatisfaction></RatingSatisfaction>
            <Text>Recipe Difficulty</Text>
            <RatingDifficulty></RatingDifficulty>

            <View style={{ alignItems: "center" }}>
              <TouchableOpacity
                onPress={handleSubmit}
                style={styles.submitButton}
              >
                <Text style={styles.submitButtonText}>Submit</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </PopupModal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: GlobalColours.lightGreen,
    padding: 20,
    width: "90%",
    alignSelf: "center",
    borderRadius: 16,
  },
  header: {
    width: '90%',
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    justifyContent: 'center',
  },
  headingText: {
    textAlign: 'center',
    fontSize: 28,
    color: GlobalColours.darkGreen,
    fontWeight: 'bold',
  },
  backButton: {
    position: 'absolute',
    top: 17,
  },
  sectionHeader: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 5,
    color: GlobalColours.darkGreen,
  },
  recipeImage: {
    height: 200,
    width: 300,
    resizeMode: "contain",
    alignSelf: "center",
  },
  recipeInfoSection: {
    marginBottom: 10,
  },
  difficultyText: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 16,
    fontSize: 14,
    fontWeight: "600",
    overflow: "hidden",
    alignSelf: "flex-start",
    marginRight: 10,
  },
  easy: {
    backgroundColor: "#e6f7e0",
    color: "#2e7d32",
  },
  medium: {
    backgroundColor: "#fff3e0",
    color: "#ff6d00",
  },
  hard: {
    backgroundColor: "#ffebee",
    color: "#c62828",
  },
  default: {
    backgroundColor: "#f5f5f5",
    color: "#212121",
  },
  infoText: {
    marginRight: 10,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 16,
    fontSize: 14,
    fontWeight: "600",
    overflow: "hidden",
    alignSelf: "flex-start",
    backgroundColor: GlobalColours.green,
    color: GlobalColours.white,
  },
  contentTextContainer: {
    marginBottom: 20,
  },
  contentText: {
    fontSize: 16,
  },
  recipeMainInfo: {
    flexDirection: "row",
  },
  recipeInfo: {
    flexDirection: "row",
    marginTop: 8,
    marginBottom: 10,
  },
  bulletRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  bulletPoint: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "black",
    marginRight: 8,
  },
  submitButton: {
    backgroundColor: GlobalColours.lightGreen,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    padding: 10,
    width: 80,
    margin: 5,
  },
  submitButtonText: {
    fontWeight: "bold",
    fontSize: 16,
  },
  finishedButton: {
    backgroundColor: GlobalColours.darkGreen,
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },
  finishedButtonText: {
    fontWeight: "bold",
    fontSize: 18,
    color: GlobalColours.lightGreen,
  }
});
