import { router, useLocalSearchParams } from "expo-router";
import { Text, Image, View, TouchableOpacity, StyleSheet, Animated } from "react-native";
import { useRef, useState } from "react";
import { Ionicons } from "@expo/vector-icons";

const Profile = () => {
  const { email } = useLocalSearchParams();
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
        <Text style={styles.status}>🟢 Active</Text>
        <Text style={styles.email}>{email}</Text>

        <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={[styles.button, pressed && styles.buttonPressed]}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
          >
            <Ionicons name="arrow-back" size={20} color="#fff" style={styles.icon} />
            <Text style={styles.buttonText}>Back to Dashboard</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FF6B35",
  },
  box: {
    width: 340,
    backgroundColor: "rgba(255,255,255,0.95)",
    padding: 30,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 20,
    borderColor: "#E65100",
    borderWidth: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 8,
  },
  profileImage: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 20,
    borderWidth: 4,
    borderColor: "#F7931E",
  },
  status: {
    fontSize: 18,
    marginBottom: 10,
    color: "#333",
    fontWeight: "bold",
  },
  email: {
    fontSize: 16,
    marginBottom: 30,
    color: "#666",
    fontWeight: "500",
  },
  button: {
    flexDirection: "row",
    width: "100%",
    backgroundColor: "#F7931E",
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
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
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default Profile;