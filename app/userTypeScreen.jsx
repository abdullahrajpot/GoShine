import React, { useContext } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";
import { colors } from "../constants/Constants";
import { Context } from "../hooks/Context";
import { useNavigation } from "expo-router";
import LogoImage from "../assets/images/adaptive-icon.png";

const UserTypeScreen = () => {
  const { setUserRole } = useContext(Context);
  const navigation = useNavigation();

  const sellerRole = () => {
    setUserRole("SELLER");
    navigation.navigate("signupscreen", { screen: "signupscreen" });
  };

  const buyyerRole = () => {
    setUserRole("BUYYER");
    navigation.navigate("signupscreen", { screen: "signupscreen" });
  };

  return (
    <View style={styles.container}>
      <Image
        source={LogoImage}
        style={{ height: 400, width: 500, objectFit: "contain" }}
      />
      <TouchableOpacity style={styles.button} onPress={sellerRole}>
        <Text style={styles.buttonText}>Register as a Seller</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={buyyerRole}>
        <Text style={styles.buttonText}>Register as a Buyer</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f0f0f0",
  },
  button: {
    width: "80%",
    padding: 10,
    backgroundColor: colors,
    borderRadius: 8,
    marginVertical: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "400",
  },
});

export default UserTypeScreen;
