import { router } from "expo-router";
import { Text, View, StyleSheet, Pressable, Image, Animated } from "react-native";
import { useRef, useState } from "react";
import { Ionicons } from "@expo/vector-icons";

export default function Index() {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const [pressed, setPressed] = useState(false);

  const handlePressIn = () => {
    setPressed(true);
    Animated.spring(scaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    setPressed(false);
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  return (
    <View style={styles.container}>
      <View style={styles.box}>
        <Image
          source={require("@/assets/images/paul.jpg")}
          style={styles.profileImage}
        />
        <Text style={styles.welcomeText}>Welcome.</Text>
        <Text style={styles.subtitle}>Tap to start your journey</Text>
        <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
          <Pressable
            style={[styles.button, pressed && styles.buttonPressed]}
            onPress={() => router.push("/login")}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
          >
            <Ionicons name="arrow-forward" size={20} color="#fff" style={styles.icon} />
            <Text style={styles.buttonText}>Start</Text>
          </Pressable>
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FF6B35",
  },
  box: {
    width: 320,
    borderRadius: 25,
    backgroundColor: "rgba(255,255,255,0.95)",
    borderColor: "#E65100",
    borderWidth: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 40,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 8,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20,
    borderWidth: 4,
    borderColor: "#F7931E",
  },
  welcomeText: {
    fontSize: 32,
    fontWeight: "700",
    marginBottom: 10,
    color: "#333",
  },
  subtitle: {
    fontSize: 18,
    color: "#666",
    marginBottom: 30,
    textAlign: "center",
  },
  button: {
    flexDirection: "row",
    backgroundColor: "#F7931E",
    paddingVertical: 15,
    paddingHorizontal: 50,
    borderRadius: 12,
    alignItems: "center",
    shadowColor: "#F7931E",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
  },
  buttonPressed: {
    backgroundColor: "#E65100",
    shadowOpacity: 0.5,
  },
  icon: {
    marginRight: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});