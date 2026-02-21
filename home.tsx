import { useRouter } from "expo-router";
import { collection, getDocs } from "firebase/firestore";
import { useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { db } from "../../firebaseConfig";

export default function HomeScreen() {
  const router = useRouter();
  const [sessions, setSessions] = useState<any[]>([]);

  useEffect(() => {
    loadSessions();
  }, []);

  const loadSessions = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "sessions"));

      const sessionList: any[] = [];

      querySnapshot.forEach((doc) => {
        sessionList.push({
          id: doc.id,
          ...doc.data(),
        });
      });

      setSessions(sessionList);

    } catch (error) {
      console.log("Error loading sessions:", error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>SnapTrade 📸</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/create-session")}
      >
        <Text style={styles.buttonText}>Create Session</Text>
      </TouchableOpacity>

      <FlatList
        data={sessions}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
  <TouchableOpacity
    style={styles.sessionCard}
    onPress={() => router.push(`/session?id=${item.id}`)}
  >
    <Text style={styles.sessionText}>{item.name}</Text>
  </TouchableOpacity>
)}

      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#100f10",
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
    fontWeight: "bold",
    textAlign: "center",
  },
  sessionCard: {
    backgroundColor: "#1e293b",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  sessionText: {
    color: "white",
    fontSize: 16,
  },
});
