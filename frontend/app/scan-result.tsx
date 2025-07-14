import { GlobalContext } from "@/context/global";
import { useContext, useEffect, useState } from "react";
import { Text, View, TouchableOpacity, StyleSheet, Image } from "react-native";
import GlobalColours from "../styles/colours";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import { useNavigation } from "@react-navigation/native";
import { useCvApi } from "@/hooks/useApi";
import { ClassifyResponse, ImageReq, ScanReponse } from "@/api/types";
import { ImageManipulator } from "expo-image-manipulator";

function div(n: number) {
  return Math.min(Math.max(n / 2, 0), 320);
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
  const [classifications, setClassifications] = useState<string[]>([]);

  useEffect(() => {
    async function inner() {
      const scannedResult = await scanItems({ image: image!.base64! });
      console.log(scannedResult);
      setUri(image!.uri);
      setBoxes(scannedResult.boxes);

      for (const box of scannedResult.boxes) {
      }
    }
    inner();
  }, []);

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

      <View style={styles.imageContainer}>
        <Image source={{ uri }} style={styles.image} />
        {boxes.map((box, index) => (
          <View
            key={index}
            style={[
              styles.box,
              {
                left: div(box.x1),
                top: div(box.y1),
                width: div(box.x2 - box.x1),
                height: div(box.y2 - box.y1),
              },
            ]}
          />
        ))}
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.optionButton}>
          <Text style={styles.optionText}>Replace</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.optionButton}>
          <Text style={styles.optionText}>Update</Text>
        </TouchableOpacity>
      </View>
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
