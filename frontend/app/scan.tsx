import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  Button,
} from "react-native";
import { CameraView, ScanningResult, useCameraPermissions } from "expo-camera";
import { ImageManipulator } from "expo-image-manipulator";
import { launchImageLibraryAsync } from "expo-image-picker";
import { useContext, useRef, useState } from "react";
import { useCvApi } from "@/hooks/useApi";
import { ImageReq } from "@/api/types";
import { GlobalContext } from "@/context/global";
import { useRouter } from "expo-router";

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
      <Button
        title="Take Photo"
        onPress={async () => {
          const picture = await cameraRef.current?.takePictureAsync();
          if (picture) {
            onPhotoTaken(picture.uri);
          }
        }}
      />
    </>
  );
}

export default function Scan() {
  const [isReceiptScan, setIsReceiptScan] = useState(false);
  const { setScanningResult } = useContext(GlobalContext);
  const [uri, setUri] = useState<string | null>(null);
  const scanItems = useCvApi<ImageReq, ScanningResult>("/fridge/scan_items");
  const router = useRouter();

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
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <View style={{ flexDirection: "row" }}>
        <TouchableOpacity
          style={[
            styles.scanType,
            !isReceiptScan && styles.active,
            isReceiptScan && styles.notActive,
          ]}
          onPress={() => setIsReceiptScan(false)}
        >
          <Text>Item</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.scanType,
            isReceiptScan && styles.active,
            !isReceiptScan && styles.notActive,
          ]}
          onPress={() => setIsReceiptScan(true)}
        >
          <Text>Receipt</Text>
        </TouchableOpacity>
      </View>

      <Camera onPhotoTaken={scanPhoto} />
      <Photo onPhotoTaken={scanPhoto} />
      {uri && <Image source={{ uri }} style={styles.image} />}
    </View>
  );
}

const styles = StyleSheet.create({
  notActive: {
    backgroundColor: "white",
  },
  active: {
    backgroundColor: "green",
  },
  scanType: {
    padding: 10,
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
});
