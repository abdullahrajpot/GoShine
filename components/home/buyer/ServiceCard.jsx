import { useNavigation } from "expo-router";
import React, { useContext } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  Dimensions,
  FlatList,
  Pressable,
} from "react-native";
import { BuyerContext } from "../../../hooks/BuyerContext";

const { width } = Dimensions.get("window");

const Card = ({
  image,
  title,
  price,
  categary,
  buyerUserId,
  serviceId,
  description,
}) => {
  const { servicesId, setServicesId } = useContext(BuyerContext);
  const navigation = useNavigation();

  const func = (id) => {
    setServicesId(id);
    navigation.navigate("servicesDetail", { screen: "servicesDetail" });
  };

  return (
    <Pressable onPress={() => func(serviceId)}>
      <View style={styles.card}>
        <Image source={{ uri: image }} style={styles.image} />
        <View style={styles.textContainer}>
          <Text numberOfLines={1} style={styles.title}>
            {title}
          </Text>
          <Text numberOfLines={1} style={styles.description}>
            {description}
          </Text>
          <View
            style={{
              display: "flex",
              flexDirection: "row-reverse",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Text numberOfLines={1} style={styles.categary}>
              {categary}
            </Text>
            <Text numberOfLines={1} style={styles.price}>
              Rs.{price}
            </Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
};

const ServiceCard = ({ data }) => {
  return (
    <FlatList
      data={data}
      renderItem={({ item }) => (
        <Card
          image={item.imageUrl}
          title={item.title}
          price={item.price}
          categary={item.category}
          serviceId={item.id}
          description={item.description}
          buyerUserId={item.userId}
        />
      )}
      keyExtractor={(item, index) => index.toString()}
      numColumns={2}
      columnWrapperStyle={styles.row}
      contentContainerStyle={styles.flatList}
      // nestedScrollEnabled={true}
    />
  );
};

const styles = StyleSheet.create({
  flatList: {
    padding: 16,
  },
  row: {
    justifyContent: "space-between",
  },
  card: {
    width: width / 2 - 20,
    padding: 10,
    backgroundColor: "#fff",
    borderRadius: 8,
    elevation: 3,
    marginVertical: 1,
    marginBottom: "4%",
  },
  image: {
    width: "100%",
    height: 100,
    borderRadius: 8,
  },
  textContainer: {
    marginTop: 10,
    // alignItems: "center",
  },
  title: {
    fontSize: 16,
    fontWeight: "400",
    // textAlign: "center",
  },
  description: {
    fontSize: 12,
    fontWeight: "400",
    // textAlign: "center",
  },
  categary: {
    fontSize: 10,
    fontWeight: "400",
    marginTop: 5,
    // textAlign: "center",
  },
  price: {
    fontSize: 14,
    color: "green",
    marginTop: 5,
    // textAlign: "center",
  },
});

export default ServiceCard;
