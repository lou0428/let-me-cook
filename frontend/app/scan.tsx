import { ImageReq } from "@/api/types";
import { GlobalContext } from "@/context/global";
import { useCvApi } from "@/hooks/useApi";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";
import { CameraView, ScanningResult, useCameraPermissions } from "expo-camera";
import { ImageManipulator } from "expo-image-manipulator";
import { launchImageLibraryAsync } from "expo-image-picker";
import { useRouter } from "expo-router";
import { useContext, useRef, useState } from "react";
import {
  Button,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import GlobalColours from "../styles/colours";

interface PhotoTakerProps {
  onPhotoTaken: (uri: string) => void;
}

/** A photo picker. */
function Photo({ onPhotoTaken }: PhotoTakerProps) {
  /** Set the photo to the selected image. */
  async function handleImagePress() {
    const result = await launchImageLibraryAsync({
      allowsEditing: true,
    });

    // If the user didn't cancel and an image is selected, update the state
    if (!result.canceled && result.assets && result.assets.length > 0) {
      onPhotoTaken(result.assets[0].uri);
    }
  }

  return (
    <TouchableOpacity onPress={handleImagePress}>
      <View style={[styles.image, styles.addPhoto]}>
        <Ionicons
          name="images"
          size={26}
          color={GlobalColours.green}
          style={styles.galleryIcon}
        />
      </View>
    </TouchableOpacity>
  );
}

function Camera({ onPhotoTaken }: PhotoTakerProps) {
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<CameraView>(null);

  if (!permission) {
    return <Text>Loading</Text>;
  }

  if (!permission.granted) {
    return (
      <Button title="Grant Camera Permission" onPress={requestPermission} />
    );
  }

  return (
    <>
      <CameraView style={styles.camera} ref={cameraRef} />
      <View style={styles.cameraButtonSection}>
        <TouchableOpacity
          onPress={async () => {
            const picture = await cameraRef.current?.takePictureAsync();
            if (picture) {
              onPhotoTaken(picture.uri);
            }
          }}
        >
          <MaterialIcons
            name="circle"
            size={58}
            color={GlobalColours.green}
            style={styles.cameraButton}
          />
        </TouchableOpacity>
      </View>
    </>
  );
}

export default function Scan() {
  const [isReceiptScan, setIsReceiptScan] = useState(false);
  const { setScanningResult } = useContext(GlobalContext);
  const [uri, setUri] = useState<string | null>(null);
  const scanItems = useCvApi<ImageReq, ScanningResult>("/fridge/scan_items");
  const router = useRouter();
  const navigation = useNavigation();

  async function scanPhoto(uri: string) {
    const resized = await ImageManipulator.manipulate(uri)
      .resize({
        width: 640,
        height: 640,
      })
      .renderAsync();
    const saved = await resized.saveAsync({ base64: true });
    const promise = scanItems({ image: saved.base64! });
    setScanningResult(promise);
    router.push("/scan-result");
  }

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
        <Text style={styles.headingText}>Scan Image</Text>
      </View>

      <View style={styles.cameraSection}>
        <View style={{ flexDirection: "row", marginTop: 50, marginBottom: 10 }}>
          <TouchableOpacity
            style={[
              styles.scanType,
              !isReceiptScan && styles.active,
              isReceiptScan && styles.notActive,
            ]}
            onPress={() => setIsReceiptScan(false)}
          >
            <Text style={styles.sectionText}>Items</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.scanType,
              isReceiptScan && styles.active,
              !isReceiptScan && styles.notActive,
            ]}
            onPress={() => setIsReceiptScan(true)}
          >
            <Text style={styles.sectionText}>Receipt</Text>
          </TouchableOpacity>
        </View>

        <Camera onPhotoTaken={scanPhoto} />

        <View style={styles.chooseImage}>
          <Photo onPhotoTaken={scanPhoto} />
          {uri && <Image source={{ uri }} style={styles.image} />}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: GlobalColours.lightGreen,
  },
  notActive: {
    backgroundColor: GlobalColours.white,
  },
  active: {
    backgroundColor: GlobalColours.green,
  },
  scanType: {
    padding: 10,
    width: "38%",
    borderRadius: 8,
    alignItems: "center",
    margin: 5,
  },
  sectionText: {
    fontSize: 18,
    color: GlobalColours.darkGreen,
    fontWeight: "bold",
  },
  camera: {
    width: 300,
    maxHeight: 400,
    height: 400,
  },
  image: {
    height: 50,
    width: 50,
    borderRadius: 8,
  },
  addPhoto: {
    backgroundColor: "#ddd",
    justifyContent: "center",
    alignItems: "center",
  },
  cameraButtonSection: {
    paddingTop: 10,
    paddingBottom: 10,
  },
  cameraButton: {
    borderColor: GlobalColours.green,
    borderWidth: 4,
    borderRadius: 100,
  },
  cameraSection: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  header: {
    width: "90%",
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    marginTop: 0,
    marginBottom: -75,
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
    top: 5,
  },
  chooseImage: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    bottom: 70,
    right: 95,
  },
  galleryIcon: {
    alignItems: "center",
  },
});
