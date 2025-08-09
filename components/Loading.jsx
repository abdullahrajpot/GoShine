import React from "react";
import {
  View,
  ActivityIndicator,
  StyleSheet,
  Text,
  Dimensions,
} from "react-native";
import { colors } from "../constants/Constants";

const Loading = ({
  message = "Loading...",
  size = "large",
  color = "#0000ff",
}) => {
  return (
    <View style={styles.overlay}>
      <ActivityIndicator size={size} color={color} />
      {/* <Text style={styles.message}>{message}</Text> */}
    </View>
  );
};

const { height, width } = Dimensions.get("window");

const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    // top: "50%",
    // left: "10%",
    width: width,
    height: height,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.3)",
    zIndex: 9999,
  },
  message: {
    marginTop: 10,
    fontSize: 16,
    color: "#fff",
  },
});

export default Loading;
