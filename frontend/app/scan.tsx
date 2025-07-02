import {
  Button,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
} from "react-native";
import { CameraView } from "expo-camera";
import { launchImageLibraryAsync, ImagePickerAsset } from "expo-image-picker";
import { useState } from "react";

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
      <Button
        onPress={() => console.log("Add Ingredient")}
        title="Add Ingredient"
      />

      <CameraView style={styles.camera} />

      <Photo />
    </View>
  );
}

const styles = StyleSheet.create({
  camera: {
    width: 300,
    maxHeight: 300,
  },
  image: {
    borderRadius: 100,
    height: 150,
    width: 150,
  },
  addPhoto: {
    backgroundColor: "#ddd",
    justifyContent: "center",
    alignItems: "center",
  },
});
