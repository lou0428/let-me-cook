import { GlobalContext } from "@/context/global";
import { useContext, useEffect, useState } from "react";
import {
  Text,
  View,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
  TextInput,
} from "react-native";
import GlobalColours from "../styles/colours";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import { useNavigation } from "@react-navigation/native";
import { useApi, useCvApi } from "@/hooks/useApi";
import {
  ClassifyResponse,
  ImageReq,
  Ingredient,
  IngredientAddReq,
  ScanReponse,
} from "@/api/types";
import { ImageManipulator } from "expo-image-manipulator";
import { useRouter } from "expo-router";
import { capitalise } from "@/utils";
import PopupModal from "@/components/PopupModal";

function clamp(n: number) {
  return Math.min(Math.max(n, 0), 640);
}

function rect(box: ScanReponse["boxes"][number]) {
  return {
    originX: clamp(box.x1),
    originY: clamp(box.y1),
    width: clamp(box.x2 - box.x1),
    height: clamp(box.y2 - box.y1),
  };
}

function renderedRect(box: ScanReponse["boxes"][number]) {
  const r = rect(box);
  return {
    left: r.originX / 2,
    top: r.originY / 2,
    width: r.width / 2,
    height: r.height / 2,
  };
}

interface EditResultProps {
  inits: [string, number][];
}

function EditResult({ inits }: EditResultProps) {
  const add = useApi<IngredientAddReq, undefined>("/pantry/items", "POST");
  const router = useRouter();
  const [ings, setIngs] = useState(new Map<string, number>(inits));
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

    setIngs((prev) => new Map(prev.set(currentItem, parseInt(newQuantity))));
    setIsModalVisible(false);
  }

  async function submit() {
    const items = Array.from(ings.entries()).map(([ingredient, quantity]) => ({
      item_id: ingredient,
      quantity,
    }));
    // const items = inits.map(([ingredient, quantity]) => ({
    //   item_id: ingredient,
    //   quantity,
    // }));
    await add({ items });
    router.push("/pantry");
  }

  return (
    <View>
      {Array.from(ings.entries()).map(([name, quantity]) => (
        <View key={name} style={styles.ingredientContents}>
          <Text style={styles.ingredientText}>{capitalise(name)}</Text>
          <View style={styles.rightDisplay}>
            <Text style={styles.quantityText}>{quantity}</Text>
            <TouchableOpacity
              onPress={() => handleEditClick({ item_name: name, quantity })}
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
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.optionButton}>
          <Text style={styles.optionText}>Replace</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.optionButton} onPress={submit}>
          <Text style={styles.optionText}>Update</Text>
        </TouchableOpacity>
      </View>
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
                onPress={() => setIsModalVisible(false)}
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

/**
 * Page the user is directed to when they finish scanning so they can manually adjust the
 * ingredients and choose whether to update or replace.
 */
export default function ScanResult() {
  const navigation = useNavigation();
  const scanItems = useCvApi<ImageReq, ScanReponse>("/fridge/scan_items");
  const classifyItem = useCvApi<ImageReq, ClassifyResponse>(
    "/fridge/classify_item",
  );

  const { image } = useContext(GlobalContext);
  const [uri, setUri] = useState<string>("");
  const [boxes, setBoxes] = useState<ScanReponse["boxes"]>([]);
  const [classifications, setClassifications] = useState<
    Record<number, ClassifyResponse>
  >({});
  const [classified, setClassified] = useState(0);
  // const [done, setDone] = useState(false);

  const [theInitThings, setTheInitThings] = useState<[string, number][]>([]);

  useEffect(() => {
    async function inner() {
      const scannedResult = await scanItems({ image: image!.base64! });
      setUri(image!.uri);
      setBoxes(scannedResult.boxes);

      for (let i = 0; i < scannedResult.boxes.length; i++) {
        const box = scannedResult.boxes[i];
        try {
          const cropped = await ImageManipulator.manipulate(image!.uri)
            .crop(rect(box))
            .renderAsync();
          const saved = await cropped.saveAsync({ base64: true });
          classifyItem({ image: saved.base64! }).then((res) => {
            setClassifications((prev) => ({ ...prev, [i]: res }));
            setClassified((x) => x + 1);
          });
        } catch (err) {
          console.warn(i, err);
        }
      }
    }
    inner();
  }, []);

  useEffect(() => {
    if (classified === boxes.length && theInitThings.length === 0) {
      // setDone(true);
      let fuck = new Map<string, number>();
      for (const c of Object.values(classifications)) {
        const old = fuck.has(c.ingredient) ? fuck.get(c.ingredient)! : 0;
        fuck.set(c.ingredient, old + 1);
      }
      setTheInitThings([...fuck.entries()]);
    }
  }, [classified]);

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
        <Text style={styles.headingText}>Adjust Scan Results</Text>
      </View>

      <ScrollView>
        <View style={styles.imageContainer}>
          {uri && <Image source={{ uri }} style={styles.image} />}
          {boxes.map((box, index) => (
            <View
              key={index}
              style={[
                styles.box,
                renderedRect(box),
                classifications[index] && {
                  borderColor: "rgb(0, 255, 0)",
                  backgroundColor: "rgba(0, 255, 0, 0.1)",
                },
              ]}
            >
              {classifications[index] && (
                <Text style={styles.boxText}>
                  {classifications[index].ingredient}
                </Text>
              )}
            </View>
          ))}
        </View>

        {theInitThings.length === 0 && (
          <View style={styles.outerBar}>
            <View
              style={[
                styles.innerBar,
                { width: `${Math.round((classified / boxes.length) * 100)}%` },
              ]}
            />
          </View>
        )}

        {theInitThings.length > 0 && <EditResult inits={theInitThings} />}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: GlobalColours.lightGreen,
    width: "95%",
    alignSelf: "center",
    borderRadius: 18,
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
    top: 17,
  },
  buttonContainer: {
    flexDirection: "row",
    gap: 20,
    marginTop: 10,
  },
  optionText: {
    color: GlobalColours.white,
    fontWeight: "bold",
    fontSize: 18,
  },
  optionButton: {
    flex: 1,
    backgroundColor: GlobalColours.darkGreen,
    padding: 12,
    borderRadius: 100,
    alignItems: "center",
  },
  imageContainer: {
    height: 320,
    width: 320,
    position: "relative",
  },
  image: {
    height: "100%",
    width: "100%",
  },
  box: {
    borderWidth: 2,
    borderColor: "red",
    position: "absolute",
    backgroundColor: "rgba(255, 0, 0, 0.2)",
  },
  boxText: {
    position: "absolute",
    fontSize: 10,
    top: -17,
    color: "rgb(0,255,0)",
    width: 200,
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
  outerBar: {
    marginTop: 10,
    height: 20,
    width: "100%",
    backgroundColor: GlobalColours.white,
  },
  innerBar: {
    position: "absolute",
    backgroundColor: GlobalColours.green,
    height: 20,
    zIndex: 2,
    left: 0,
    top: 0,
  },
});
