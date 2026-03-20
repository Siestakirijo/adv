import { useEffect } from "react";
import { Text, StyleSheet, View, TouchableOpacity, Animated } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useRef, useState } from "react";
import { Ionicons } from "@expo/vector-icons";

const Dashboard = () => {
  const { email, isLoggedIn } = useLocalSearchParams();
  const scaleAnimProfile = useRef(new Animated.Value(1)).current;
  const scaleAnimLogout = useRef(new Animated.Value(1)).current;
  const [pressedProfile, setPressedProfile] = useState(false);
  const [pressedLogout, setPressedLogout] = useState(false);

  useEffect(() => {
    if (isLoggedIn !== "true") {
      router.replace("/login");
    }
  }, [isLoggedIn]);

  const handlePressIn = (anim: Animated.Value, setPressed: (value: boolean) => void) => {
    setPressed(true);
    Animated.spring(anim, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = (anim: Animated.Value, setPressed: (value: boolean) => void) => {
    setPressed(false);
    Animated.spring(anim, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  return (
    <View style={styles.container}>
      <View style={styles.box}>
        <Ionicons name="home" size={50} color="#a8edea" style={styles.icon} />
        <Text style={styles.title}>Welcome to Dashboard</Text>
        <Text style={styles.email}>{email}</Text>

        <Animated.View style={{ transform: [{ scale: scaleAnimProfile }] }}>
          <TouchableOpacity
            onPress={() =>
              router.push({ pathname: "/profile", params: { email, isLoggedIn } })
            }
            style={[styles.button, pressedProfile && styles.buttonPressed]}
            onPressIn={() => handlePressIn(scaleAnimProfile, setPressedProfile)}
            onPressOut={() => handlePressOut(scaleAnimProfile, setPressedProfile)}
          >
            <Ionicons name="person" size={20} color="#fff" style={styles.iconLeft} />
            <Text style={styles.buttonText}>Go to Profile</Text>
          </TouchableOpacity>
        </Animated.View>
        <Animated.View style={{ transform: [{ scale: scaleAnimLogout }] }}>
          <TouchableOpacity
            onPress={() => router.replace("/login")}
            style={[styles.button, styles.logoutButton, pressedLogout && styles.logoutPressed]}
            onPressIn={() => handlePressIn(scaleAnimLogout, setPressedLogout)}
            onPressOut={() => handlePressOut(scaleAnimLogout, setPressedLogout)}
          >
            <Ionicons name="log-out" size={20} color="#fff" style={styles.iconLeft} />
            <Text style={styles.buttonText}>Logout</Text>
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
  icon: {
    marginBottom: 15,
    color: "#F7931E",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#FF6B35",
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
    marginBottom: 15,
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
  logoutButton: {
    backgroundColor: "#FF6B35",
    shadowColor: "#FF6B35",
  },
  logoutPressed: {
    backgroundColor: "#DC4C23",
    shadowOpacity: 0.5,
  },
  iconLeft: {
    marginRight: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default Dashboard;