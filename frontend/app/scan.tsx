import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  Button,
} from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import { launchImageLibraryAsync, ImagePickerAsset } from "expo-image-picker";
import { ImageManipulator } from "expo-image-manipulator";
import { useRef, useState } from "react";

/** A photo picker. */
function Photo() {
  const [photo, setPhoto] = useState<ImagePickerAsset | null>(null);

  /** Set the photo the the selected image. */
  async function handleImagePress() {
    const result = await launchImageLibraryAsync({
      allowsEditing: true,
    });

    // If the user didn't cancel and an image is selected, update the state
    if (!result.canceled && result.assets && result.assets.length > 0) {
      setPhoto(result.assets[0]);
    }
  }

  return (
    <TouchableOpacity onPress={handleImagePress}>
      {photo ? (
        <Image source={{ uri: photo.uri }} style={styles.image} />
      ) : (
        <View style={[styles.image, styles.addPhoto]}>
          <Text>Tap to add photo</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

function Camera() {
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<CameraView>(null);
  const [uri, setUri] = useState<string | null>(null);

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
            setUri(picture.uri);
            const resized = await ImageManipulator.manipulate(picture.uri)
              .resize({
                width: 640,
                height: 640,
              })
              .renderAsync();
            const saved = await resized.saveAsync({ base64: true });
            console.log(saved.base64);
          }
        }}
      />
      {uri && <Image source={{ uri }} style={styles.image} />}
    </>
  );
}

export default function Scan() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>Scan</Text>

      <Camera />

      <Photo />
    </View>
  );
}

const styles = StyleSheet.create({
  camera: {
    width: 300,
    maxHeight: 300,
    height: 300,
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
