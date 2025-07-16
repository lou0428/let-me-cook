import { GlobalContext } from "@/context/global";
import { useContext, useEffect, useState } from "react";
import {
  Text,
  View,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
} from "react-native";
import GlobalColours from "../styles/colours";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import { useNavigation } from "@react-navigation/native";
import { useApi, useCvApi } from "@/hooks/useApi";
import {
  ClassifyResponse,
  ImageReq,
  IngredientAddReq,
  ScanReponse,
} from "@/api/types";
import { ImageManipulator } from "expo-image-manipulator";
import { useRouter } from "expo-router";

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

  async function submit() {
    const items = inits.map(([ingredient, quantity]) => ({
      item_id: ingredient,
      quantity,
    }));
    await add({ items });
    router.push("/pantry");
  }

  return (
    <View style={styles.buttonContainer}>
      <TouchableOpacity style={styles.optionButton}>
        <Text style={styles.optionText}>Replace</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.optionButton} onPress={submit}>
        <Text style={styles.optionText}>Update</Text>
      </TouchableOpacity>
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
            <View key={index} style={[styles.box, renderedRect(box)]} />
          ))}
        </View>

        <View>
          {Object.entries(classifications).map(([index, ingredient]) => (
            <Text key={index}>
              {ingredient.ingredient} confidence {ingredient.confidence}
            </Text>
          ))}
        </View>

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
    borderWidth: 1,
    borderColor: "red",
    position: "absolute",
  },
});
