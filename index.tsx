import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Home() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>SnapTrade</Text>
      <Text style={styles.tagline}>
        Trade photos with friends 📸
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/signup")}
      >
        <Text style={styles.buttonText}>Sign up</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.buttonSecondary}
        onPress={() => router.push("/login")}
      >
        <Text style={styles.buttonTextSecondary}>Log in</Text>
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
  },
  logo: {
    fontSize: 42,
    color: "white",
    fontWeight: "bold",
    marginBottom: 10,
  },
  tagline: {
    color: "#94a3b8",
    marginBottom: 40,
    fontSize: 16,
  },
  button: {
    backgroundColor: "#22c55e",
    padding: 15,
    borderRadius: 10,
    width: "70%",
    alignItems: "center",
    marginBottom: 15,
  },
  buttonSecondary: {
    borderColor: "#22c55e",
    borderWidth: 1,
    padding: 15,
    borderRadius: 10,
    width: "70%",
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
  buttonTextSecondary: {
    color: "#22c55e",
    fontWeight: "bold",
  },
});
