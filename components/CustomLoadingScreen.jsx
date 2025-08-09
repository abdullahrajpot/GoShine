import { colors } from "@/constants/Constants";
import React from "react";
import { View, Image, StyleSheet, ActivityIndicator } from "react-native";

const CustomLoadingScreen = () => {
  return (
    <View style={styles.container}>
      <Image
        source={require("../assets/images/splashcs.png")}
        style={styles.image}
      />
      <View style={{ alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator size="large" color={colors} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ffffff",
  },
  image: {
    width: "90%",
    height: 200,
    resizeMode: "contain",
  },
  text: {
    fontSize: 16,
    color: "#333",
  },
});

export default CustomLoadingScreen;
