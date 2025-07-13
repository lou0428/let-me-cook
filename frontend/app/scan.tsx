import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  Button,
} from "react-native";
import GlobalColours from "../styles/colours";
import { CameraView, ScanningResult, useCameraPermissions } from "expo-camera";
import { ImageManipulator } from "expo-image-manipulator";
import { launchImageLibraryAsync } from "expo-image-picker";
import { useContext, useRef, useState } from "react";
import { useCvApi } from "@/hooks/useApi";
import { ImageReq } from "@/api/types";
import { GlobalContext } from "@/context/global";
import { useRouter } from "expo-router";
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';

interface PhotoTakerProps {
  onPhotoTaken: (uri: string) => void;
}

/** A photo picker. */
function Photo({ onPhotoTaken }: PhotoTakerProps) {
  /** Set the photo the the selected image. */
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
        <Text>Tap to add photo</Text>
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
            const picture = await cameraRef.current?.takePictureAsync({
              base64: true,
            });
            if (picture) {
              onPhotoTaken(picture.base64!);
            }
          }}
        >
          <MaterialIcons name="circle" size={58} color={GlobalColours.green} style={styles.cameraButton}/>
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
        <MaterialIcons name="arrow-back-ios-new" size={30} color={GlobalColours.darkGreen} style={styles.backButton} />
      </TouchableOpacity>

      <View style={styles.header}>
        <Text style={styles.headingText}>Scan Image</Text>
      </View>

      <View style={styles.cameraSection}>
        <View style={{ flexDirection: "row" }}>
          <TouchableOpacity
            style={[
              styles.scanType,
              !isReceiptScan && styles.active,
              isReceiptScan && styles.notActive,
            ]}
            onPress={() => setIsReceiptScan(false)}
          >
          <Text style={styles.sectionText}>Item</Text>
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
        <Photo onPhotoTaken={scanPhoto} />
        {uri && <Image source={{ uri }} style={styles.image} />}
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
    width: '50%',
    borderRadius: 8,
    alignItems: 'center',
  },
  sectionText: {
    fontSize: 18,
    color: GlobalColours.darkGreen,
    fontWeight: 'bold',
  },
  camera: {
    width: 300,
    maxHeight: 400,
    height: 400,
  },
  image: {
    height: 150,
    width: 150,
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
    width: '90%',
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 0,
    marginBottom: 10,
    justifyContent: 'center',
  },
  headingText: {
    textAlign: 'center',
    fontSize: 30,
    color: GlobalColours.darkGreen,
  },
  backButton: {
    position: 'absolute',
    top: 7,
  },
});
