import {
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useContext } from "react";
import Header from "../../components/Header";
import { useNavigation } from "expo-router";
import { BuyerContext } from "../../hooks/BuyerContext";
import { colors } from "../../constants/Constants";

const { width } = Dimensions.get("window");

const servicesDetail = () => {
  const { servicesId, services } = useContext(BuyerContext);

  const serviceDetail = services.filter((items) => items.id == servicesId);
  const navigation = useNavigation();

  return (
    <>
      <Header
        title="Services Details"
        onBackPress={() =>
          navigation.navigate("buyerDetail", { screen: "buyerDetail" })
        }
      />
      <ScrollView style={styles.container}>
        <Image
          source={{ uri: serviceDetail[0].imageUrl }}
          style={styles.image}
        />
        <Text numberOfLines={1} style={styles.category}>
          {serviceDetail[0].category}
        </Text>
        <Text numberOfLines={1} style={styles.title}>
          {serviceDetail[0].title}
        </Text>
        <Text numberOfLines={1} style={styles.price}>
          Rs.{serviceDetail[0].price}
        </Text>
        <Text style={styles.description}>{serviceDetail[0].description}</Text>
      </ScrollView>
      <View
        style={{
          width: "100%",
          bottom: "6%",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <TouchableOpacity
          onPress={() =>
            navigation.navigate("bookingScreen", { screen: "bookingScreen" })
          }
          style={styles.btnContainer}
        >
          <Text style={styles.btnText}>Book Now</Text>
        </TouchableOpacity>
      </View>
    </>
  );
};

export default servicesDetail;

const styles = StyleSheet.create({
  container: {
    padding: "6%",
    backgroundColor: "#fff",
    flexGrow: 1,
    paddingTop: "8%",
  },
  image: {
    width: "100%",
    height: 200,
    borderRadius: 10,
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
    color: "#333",
    marginBottom: 2,
  },
  author: {
    fontSize: 16,
    color: "#555",
    marginBottom: 16,
  },
  description: {
    fontSize: 14,
    lineHeight: 24,
    color: "#444",
    marginBottom: "6%",
    // height: 170,
  },
  category: {
    fontSize: 14,
    fontWeight: "400",
    color: "#333",
    marginBottom: 4,
  },
  price: {
    fontSize: 14,
    fontWeight: "400",
    color: "green",
    marginBottom: 4,
  },
  btnContainer: {
    borderWidth: 2,
    backgroundColor: colors,
    borderColor: colors,
    borderRadius: 8,
    position: "absolute",
    padding: 8,
    paddingHorizontal: width / 2 - 54,
  },
  btnText: {
    fontWeight: "400",
    color: "#fff",
  },
});
