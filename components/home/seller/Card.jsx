import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import AntDesign from "@expo/vector-icons/AntDesign";
import Entypo from "@expo/vector-icons/Entypo";
import { colors } from "../../../constants/Constants";

const Card = ({ title, func }) => {
  return (
    <ScrollView>
      <TouchableOpacity onPress={func}>
        <View style={styles.cardContainer}>
          {/* Matte Black Background */}
          <View style={styles.matteBackground}>
            {/* Dotted Overlay */}
            <View style={styles.dottedOverlay}>
              {Array.from({ length: 100 }).map((_, index) => (
                <View key={index} style={styles.dot} />
              ))}
            </View>

            {/* Card Content */}
            <View style={styles.content}>
              <Text style={styles.title}>{title}</Text>
              <Entypo name="arrow-long-right" size={24} color="#fff" />
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    width: "100%",
    marginVertical: 10,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
    alignSelf: "center",
  },
  matteBackground: {
    flex: 1,
    padding: 50,
    borderRadius: 10,
    backgroundColor: colors, // Matte black color
    overflow: "hidden", // Prevent dots from overflowing the card
  },
  dottedOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: "row",
    flexWrap: "wrap",
    zIndex: 1,
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: "rgba(255, 255, 255, 0.1)", // Light black dotted color
    margin: 5,
  },
  content: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    zIndex: 2, // Content above dots
  },
  title: {
    fontSize: 18,
    fontWeight: "400",
    color: "white", // For contrast with matte black
  },
});

export default Card;
