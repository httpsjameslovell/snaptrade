import { useRouter } from "expo-router";
import { addDoc, collection } from "firebase/firestore";
import { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { db } from "../../firebaseConfig";

export default function CreateSession() {
  const router = useRouter();
  const [sessionName, setSessionName] = useState("");

const handleCreate = async () => {
  try {
    const docRef = await addDoc(collection(db, "sessions"), {
      name: sessionName,
      createdAt: new Date(),
    });

    alert("Session created!");
    router.push("/home");

  } catch (error: any) {
    console.log("Firestore error:", error);
    alert(error.message);
  }
};


  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Session</Text>

      <TextInput
        placeholder="Session name"
        placeholderTextColor="#94a3b8"
        style={styles.input}
        value={sessionName}
        onChangeText={setSessionName}
      />

      <TouchableOpacity style={styles.button} onPress={handleCreate}>
        <Text style={styles.buttonText}>Create</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push("/home")}>
        <Text style={styles.back}>Back</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    color: "white",
    fontSize: 28,
    marginBottom: 30,
  },
  input: {
    backgroundColor: "#f6f7f8",
    color: "white",
    width: "100%",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  button: {
    backgroundColor: "#222ac5",
    padding: 15,
    borderRadius: 10,
    width: "100%",
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
  back: {
    color: "#94a3b8",
    marginTop: 20,
  },
});
