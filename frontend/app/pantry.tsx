import React, { useRef, useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

import { useNavigation } from '@react-navigation/native';
import PopupModal from "@/components/PopupModal";
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import GlobalColours from '../styles/colours';
import Fonts from '../styles/fonts';

interface Vegetable {
  name: string;
  quantity: number;
}

export default function Pantry() {
  const navigation = useNavigation();

  const scrollViewRef = useRef<ScrollView | null>(null);
  const [vegetableSectionY, setVegetableSectionY] = useState(0);
  const [fruitSectionY, setFruitSectionY] = useState(0);
  const [dairySectionY, setDairySectionY] = useState(0);
  const [grainsSectionY, setGrainsSectionY] = useState(0);

  const handleScrollToVegetable = () => {
    scrollViewRef.current?.scrollTo({
      y: vegetableSectionY,
      animated: true,
    });
  };

  const handleScrollToFruit = () => {
    scrollViewRef.current?.scrollTo({
      y: fruitSectionY,
      animated: true,
    });
  };

  const handleScrollToDairy = () => {
    scrollViewRef.current?.scrollTo({
      y: dairySectionY,
      animated: true,
    });
  };

  const handleScrollToGrains = () => {
    scrollViewRef.current?.scrollTo({
      y: grainsSectionY,
      animated: true,
    });
  };

  const [vegetables, setVegetables] = useState<Vegetable[]>([
    { name: 'Cabbage', quantity: 3 },
    { name: 'Tomato', quantity: 2 },
    { name: 'Eggplant', quantity: 1 },
    { name: 'Carrot', quantity: 4 },
    { name: 'Corn', quantity: 2 },
    { name: 'Peas', quantity: 5 },
  ]);

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [currentVegetable, setCurrentVegetable] = useState<Vegetable | null>(null);
  const [newQuantity, setNewQuantity] = useState('');
  const [inputError, setInputError] = useState<string | null>(null);

  const handleEditClick = (vegetable: Vegetable) => {
    setCurrentVegetable(vegetable);
    setNewQuantity(vegetable.quantity.toString());
    setIsModalVisible(true);
  };

  const validateQuantity = (value: string) => {
    const num = parseInt(value);
    if (isNaN(num)) {
      setInputError('Please enter a valid number');
      return false;
    }
    if (num < 0) {
      setInputError('Quantity cannot be negative');
      return false;
    }
    setInputError(null);
    return true;
  };

  const handleSave = () => {
    if (!currentVegetable) return;
    if (!validateQuantity(newQuantity)) {
      return;
    }

    setVegetables(vegetables.map(item => 
      item.name === currentVegetable.name 
        ? { ...item, quantity: parseInt(newQuantity) || 0 }
        : item
    ));
    setIsModalVisible(false);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
  };

  const foodGroups = [
    { name: 'Vegetables', quantity: 17, section: handleScrollToVegetable }, 
    { name: 'Fruit', quantity: 3, section: handleScrollToFruit }, 
    { name: 'Dairy', quantity: 4, section: handleScrollToDairy}, 
    { name: 'Grains', quantity: 4, section: handleScrollToGrains },
  ]

  const fruits = [
    { name: 'Pineapple', quantity: 1}, 
    { name: 'Banana', quantity: 4 }, 
    { name: 'Peach', quantity: 3 }, 
    { name: 'Passionfruit', quantity: 6 }, 
    { name: 'Apple', quantity: 1 }, 
  ]

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <MaterialIcons name="arrow-back-ios-new" size={30} color={GlobalColours.darkGreen} style={styles.backButton} />
      </TouchableOpacity>
      <View style={styles.header}>  
        <Text style={styles.headingText}>Pantry</Text>
      </View>

      <View style={styles.searchContainer}>
        <MaterialIcons name="search" size={28} color={GlobalColours.darkGreen} style={styles.searchIcon} />
        <TextInput
          style={styles.searchText}
          placeholder="Search for ingredient..."
          placeholderTextColor={GlobalColours.darkGreen}
        />
      </View>

      <ScrollView ref={scrollViewRef} style={{ marginTop: 20 }} contentContainerStyle={{ paddingBottom: 40 }} >
        <View style={styles.contentsContainer}>
          {foodGroups.map(({ name, quantity, section }) => (
            <TouchableOpacity key={name} onPress={section}>
              <View style={styles.contentsBlock}>
                <Text style={styles.sectionText}>{name}</Text>
                <Text style={styles.sectionQuantityText}>{quantity}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View 
          style={styles.sectionContainer}
          onLayout={(event) => {
            const layout = event.nativeEvent.layout;
            setVegetableSectionY(layout.y);
          }}
        >
          <View style={styles.contentsBlock}>
            <Text style={styles.sectionText}>Vegetables</Text>
          </View>
          {vegetables.map(({ name, quantity }) => (
            <View key={name} style={styles.ingredientContents}>
              <Text style={styles.ingredientText}>{name}</Text>
              <View style={styles.rightDisplay}>
                <Text style={styles.quantityText}>{quantity}</Text>
                <TouchableOpacity onPress={() => handleEditClick({ name, quantity })}>
                  <MaterialIcons name="edit" size={22} color={GlobalColours.darkGreen} />
                </TouchableOpacity>
              </View>
            </View>
          ))}

          <PopupModal
            title="Edit Item"
            visible={isModalVisible}
            onClose={() => setIsModalVisible(false)}
          >
            <View style={{alignItems: "center"}}>
              <View>
                <Text style={{textAlign: "center"}}>
                  Edit {currentVegetable?.name} Quantity
                </Text>
                
                <TextInput
                  style={[styles.input, inputError && styles.errorText]}
                  keyboardType="numeric"
                  value={newQuantity}
                  onChangeText={setNewQuantity}
                  placeholder="Enter new quantity"
                />
                {inputError && (
                  <Text style={styles.errorText}>{inputError}</Text>
                )}

                <View style={{flexDirection: "row", justifyContent: "center"}}>
                  <TouchableOpacity
                    onPress={handleCancel}
                    style={styles.editButtons}
                  >
                    <Text style={styles.editButtonText}>Cancel</Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity
                    onPress={handleSave}
                    style={styles.editButtons}
                  >
                    <Text style={styles.editButtonText}>Save</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </PopupModal>
        </View>

        <View
          style={styles.sectionContainer}
          onLayout={(event) => {
            const layout = event.nativeEvent.layout;
            setFruitSectionY(layout.y);
          }}
        >
          <View style={styles.contentsBlock}>
            <Text style={styles.sectionText}>Fruit</Text>
          </View>
          {fruits.map(({ name, quantity }) => (
            <View key={name} style={styles.ingredientContents}>
              <Text style={styles.ingredientText}>{name}</Text>
              <View style={styles.rightDisplay}>
                <Text style={styles.quantityText}>{quantity}</Text>
                <TouchableOpacity>
                  <MaterialIcons name="edit" size={22} color={GlobalColours.darkGreen} />
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
        
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: GlobalColours.lightGreen,
    padding: 0,
  },
  header: {
    width: '90%',
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 10,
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
    left: 20,
  },
  searchContainer: {
    marginTop: 15,
    alignSelf: 'center',
    width: '90%',
    backgroundColor: GlobalColours.beige,
    borderRadius: 50,
    padding: 2,
    flexDirection: 'row',
    shadowColor: GlobalColours.beige,
    shadowOpacity: 0.5,
    shadowOffset: { width: -2, height: 2 },
    shadowRadius: 20,
  },
  searchIcon: {
    paddingLeft: 15,
    paddingTop: 10,
  },
  searchText: {
    fontFamily: Fonts.main,
    color: GlobalColours.darkGreen,
    paddingLeft: 15,
    fontSize: 18,
  },
  contentsContainer: {
    marginBottom: 15,
  },
  contentsBlock: {
    width: '90%',
    backgroundColor: GlobalColours.green,
    alignSelf: 'center',
    marginTop: 10,
    padding: 15,
    borderRadius: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  sectionText: {
    fontSize: 18,
    color: GlobalColours.white,
    fontWeight: 'bold',
  },
  sectionQuantityText: {
    fontSize: 18,
    color: GlobalColours.white,
    fontWeight: 'bold',
  },
  sectionContainer: {
    marginTop: 15,
  },
  ingredientContents: {
    width: '80%',
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  ingredientText: {
    fontSize: 16,
    marginTop: 10,
    color: GlobalColours.darkGreen,
  },
  rightDisplay: {
    marginTop: 10,
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    alignSelf: 'center',
  }, 
  quantityText: {

  },
  editIcon: {
    color: GlobalColours.darkGreen,
  },
  input: {
    color: 'black',
    fontSize: 16,
    marginTop: 5,
    marginBottom: 8,
    textAlign: "center",
    backgroundColor: GlobalColours.white,
    borderRadius: 8,
  },
  errorText: {
    color: 'red',
    fontSize: 12,
    marginTop: 4,
    marginBottom: 8
  },
  editButtons: {
    backgroundColor: GlobalColours.lightGreen,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    padding: 10,
    width: 80,
    margin: 5,
  },
  editButtonText: {
    fontWeight: "bold",
    fontSize: 16,
  }
})
