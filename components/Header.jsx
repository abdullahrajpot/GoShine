import React from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../constants/Constants";

const Header = ({ title, onBackPress, icon }) => {
  return (
    <View style={styles.headerContainer}>
      <Pressable onPress={onBackPress}>
        {icon || <Ionicons name="arrow-back" size={30} color="white" />}
      </Pressable>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
    paddingHorizontal: 10,
    backgroundColor: colors,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 2,
    paddingTop: "20%",
    borderWidth: 0,
    borderBottomRightRadius: 20,
    borderBottomLeftRadius: 20,
  },
  // backButton: {
  //   position: "absolute",
  //   left: 12,
  //   paddingTop: "18%",
  // },
  title: {
    flex: 1,
    textAlign: "center",
    fontSize: 28,
    fontWeight: "bold",
    color: "#ffffff",
    paddingBottom: 2,
  },
});

export default Header;
