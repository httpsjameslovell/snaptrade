import * as ImagePicker from "expo-image-picker";
import { useLocalSearchParams } from "expo-router";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { storage } from "../../firebaseConfig";

export default function SessionScreen() {
  const { id } = useLocalSearchParams();
  const [image, setImage] = useState<string | null>(null);

  const pickImage = async () => {

  const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();

  if (!permissionResult.granted) {
    alert("Permission required");
    return;
  }

  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ImagePicker.MediaTypeOptions.Images,
    quality: 0.8,
  });

  if (!result.canceled) {

    const uri = result.assets[0].uri;
    setImage(uri);

    // Upload to Firebase Storage
    const response = await fetch(uri);
    const blob = await response.blob();

    const filename = `sessions/${id}/${Date.now()}.jpg`;

    const storageRef = ref(storage, filename);

    await uploadBytes(storageRef, blob);

    const downloadURL = await getDownloadURL(storageRef);

    alert("Photo uploaded!");
    console.log(downloadURL);

  }
};


  return (
    <View style={styles.container}>
      <Text style={styles.title}>Session</Text>

      <TouchableOpacity style={styles.button} onPress={pickImage}>
        <Text style={styles.buttonText}>Upload Photo</Text>
      </TouchableOpacity>

      {image && (
        <Image source={{ uri: image }} style={styles.image} />
      )}

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    padding: 20,
  },
  title: {
    color: "white",
    fontSize: 28,
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#22c55e",
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },
  buttonText: {
    color: "white",
    textAlign: "center",
    fontWeight: "bold",
  },
  image: {
    width: "100%",
    height: 300,
    borderRadius: 10,
  },
});
