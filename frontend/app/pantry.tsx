import React, { useContext, useRef, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { useNavigation } from "@react-navigation/native";
import PopupModal from "@/components/PopupModal";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import GlobalColours from "../styles/colours";
import Fonts from "../styles/fonts";
import { useApi, useGet } from "@/hooks/useApi";
import {
  Ingredient,
  IngredientAddReq,
  Ingredients,
  SupermarketResponse,
} from "@/api/types";
import { GlobalContext } from "@/context/global";
import { apiRequest, BACKEND_URL } from "@/api/api";
import ButtonModal from "@/components/ButtonModal";
import { SingleDropdown } from "@/components/SingleDropdown";
import { Formik } from "formik";
import { FormInput, Submit } from "@/components/FormInput";
import { capitalise } from "@/utils";

interface FormIngredient {
  ingredient: string;
  amount: string;
}

function AddIngredient({ refresh }: { refresh: () => void }) {
  const { data } = useGet<SupermarketResponse>("/supermarket/all", []);
  const add = useApi<IngredientAddReq, undefined>("/pantry/items", "POST");

  async function handleSubmit(values: FormIngredient) {
    await add({
      items: [
        { item_id: values.ingredient, quantity: parseInt(values.amount) },
      ],
    });
    refresh();
    // TODO: close modal
  }

  // TODO: prevent user from doing < 1
  return (
    <View style={styles.addButton}>
      <ButtonModal title="Add Ingredient">
        <Formik
          onSubmit={handleSubmit}
          initialValues={{ ingredient: "", amount: "1" }}
        >
          {(form) => (
            <>
              <SingleDropdown
                form={form}
                options={data.map((item) => item.name)}
                name="ingredient"
                label="Select Ingredient"
              />
              <FormInput
                name="amount"
                label="Amount"
                inputMode="numeric"
                form={form}
              />
              <Submit form={form}>Add</Submit>
            </>
          )}
        </Formik>
      </ButtonModal>
    </View>
  );
}

export default function Pantry() {
  const { uuid } = useContext(GlobalContext);
  const { refreshData, data } = useGet<Ingredients>("/pantry/items", {});
  const [ys, setYs] = useState<Record<string, number>>({});

  const navigation = useNavigation();

  const scrollViewRef = useRef<ScrollView | null>(null);

  async function editIngredient(name: string, quantity: string) {
    await apiRequest(`${BACKEND_URL}/pantry/items/${name}`, "PATCH", uuid, {
      quantity: parseInt(quantity),
    });
    refreshData();
  }

  function handleScroll(type: string) {
    scrollViewRef.current?.scrollTo({
      y: ys[type],
      animated: true,
    });
  }

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [currentItem, setCurrentItem] = useState<string>("");
  const [newQuantity, setNewQuantity] = useState("");
  const [inputError, setInputError] = useState<string | null>(null);

  const handleEditClick = (ingredient: Ingredient) => {
    setCurrentItem(ingredient.item_name);
    setNewQuantity(ingredient.quantity.toString());
    setIsModalVisible(true);
  };

  const validateQuantity = (value: string) => {
    const num = parseInt(value);
    if (isNaN(num)) {
      setInputError("Please enter a valid number");
      return false;
    }
    if (num < 0) {
      setInputError("Quantity cannot be negative");
      return false;
    }
    setInputError(null);
    return true;
  };

  async function handleSave() {
    if (!currentItem) return;
    if (!validateQuantity(newQuantity)) {
      return;
    }

    await editIngredient(currentItem, newQuantity);
    setIsModalVisible(false);
  }

  const handleCancel = () => {
    setIsModalVisible(false);
  };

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
        <Text style={styles.headingText}>Pantry</Text>
      </View>

      <View style={styles.searchContainer}>
        <MaterialIcons
          name="search"
          size={28}
          color={GlobalColours.darkGreen}
          style={styles.searchIcon}
        />
        <TextInput
          style={styles.searchText}
          placeholder="Search for ingredient..."
          placeholderTextColor={GlobalColours.darkGreen}
        />
      </View>

      <ScrollView
        ref={scrollViewRef}
        style={{ marginTop: 20 }}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        <View style={styles.contentsContainer}>
          {Object.entries(data).map(([key, value]) => (
            <TouchableOpacity key={key} onPress={() => handleScroll(key)}>
              <View style={styles.contentsBlock}>
                <Text style={styles.sectionText}>{capitalise(key)}</Text>
                <Text style={styles.sectionQuantityText}>{value.length}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {Object.entries(data).map(([key, value]) => (
          <View
            key={key}
            style={styles.sectionContainer}
            onLayout={(event) => {
              const layout = event.nativeEvent.layout;
              setYs((y) => ({ ...y, [key]: layout.y }));
            }}
          >
            <View style={styles.contentsBlock}>
              <Text style={styles.sectionText}>{capitalise(key)}</Text>
            </View>
            {value.map(({ item_name: name, quantity }) => (
              <View key={name} style={styles.ingredientContents}>
                <Text style={styles.ingredientText}>{capitalise(name)}</Text>
                <View style={styles.rightDisplay}>
                  <Text style={styles.quantityText}>{quantity}</Text>
                  <TouchableOpacity
                    onPress={() =>
                      handleEditClick({ item_name: name, quantity })
                    }
                  >
                    <MaterialIcons
                      name="edit"
                      size={22}
                      color={GlobalColours.darkGreen}
                    />
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        ))}
        <AddIngredient refresh={refreshData} />
      </ScrollView>
      <PopupModal
        title="Edit Item"
        visible={isModalVisible}
        onClose={() => setIsModalVisible(false)}
      >
        <View style={{ alignItems: "center" }}>
          <View>
            <Text style={{ textAlign: "center" }}>
              Edit {currentItem} Quantity
            </Text>

            <TextInput
              style={[styles.input, inputError && styles.errorText]}
              keyboardType="numeric"
              value={newQuantity}
              onChangeText={setNewQuantity}
              placeholder="Enter new quantity"
            />
            {inputError && <Text style={styles.errorText}>{inputError}</Text>}

            <View style={{ flexDirection: "row", justifyContent: "center" }}>
              <TouchableOpacity
                onPress={handleCancel}
                style={styles.editButtons}
              >
                <Text style={styles.editButtonText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={handleSave} style={styles.editButtons}>
                <Text style={styles.editButtonText}>Save</Text>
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
    padding: 0,
    width: "90%",
    alignSelf: "center",
    borderRadius: 16,
  },
  header: {
    width: "90%",
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
    marginBottom: 10,
    justifyContent: "center",
  },
  headingText: {
    textAlign: "center",
    fontSize: 28,
    color: GlobalColours.darkGreen,
    fontWeight: "bold",
  },
  backButton: {
    position: "absolute",
    left: 20,
    top: 17,
  },
  searchContainer: {
    marginTop: 15,
    alignSelf: "center",
    width: "90%",
    backgroundColor: GlobalColours.beige,
    borderRadius: 50,
    padding: 2,
    flexDirection: "row",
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
    width: "90%",
    backgroundColor: GlobalColours.green,
    alignSelf: "center",
    marginTop: 10,
    padding: 15,
    borderRadius: 20,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  sectionText: {
    fontSize: 18,
    color: GlobalColours.white,
    fontWeight: "bold",
  },
  sectionQuantityText: {
    fontSize: 18,
    color: GlobalColours.white,
    fontWeight: "bold",
  },
  sectionContainer: {
    marginTop: 15,
  },
  ingredientContents: {
    width: "80%",
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  ingredientText: {
    fontSize: 16,
    marginTop: 10,
    color: GlobalColours.darkGreen,
  },
  rightDisplay: {
    marginTop: 10,
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
    alignSelf: "center",
  },
  quantityText: {},
  editIcon: {
    color: GlobalColours.darkGreen,
  },
  input: {
    color: "black",
    fontSize: 16,
    marginTop: 5,
    marginBottom: 8,
    textAlign: "center",
    backgroundColor: GlobalColours.white,
    borderRadius: 8,
  },
  errorText: {
    color: "red",
    fontSize: 12,
    marginTop: 4,
    marginBottom: 8,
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
  },
  addButton: {
    width: "90%",
    alignSelf: "center",
  },
});
