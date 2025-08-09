import React from "react";
import { View, Text, FlatList, Image, StyleSheet } from "react-native";

const OrderCard = ({ orders }) => {
  // const userProfile = await getDocumentById("profile",item?.sellerId);

  const renderOrderCard = ({ item }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.imageUrl }} style={styles.image} />
      <View style={styles.cardContent}>
        <Text numberOfLines={1} style={styles.title}>
          {item.title}
        </Text>
        {item.description && (
          <Text numberOfLines={1} style={styles.description}>
            {item.description}
          </Text>
        )}
        <Text style={styles.price}>Rs.{item.price}</Text>

        {item?.sellerProfile && item?.sellerProfile != null && (
          <>
            <View
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <Text numberOfLines={1} style={styles.category}>
                {item?.sellerProfile?.fullName?.slice(0, 13)}
              </Text>
              <Text numberOfLines={1} style={styles.category}>
                {item?.sellerProfile?.phone}
              </Text>
            </View>
            <Text numberOfLines={1} style={styles.category}>
              {item?.sellerProfile?.address}
            </Text>
          </>
        )}

        <View
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {item.date && (
            <View style={{ flexDirection: "row" }}>
              <Text numberOfLines={1} style={styles.date}>
                {item?.date}
              </Text>
              <Text numberOfLines={1} style={styles.date}>
                {item?.time}
              </Text>
            </View>
          )}
          <Text numberOfLines={1} style={styles.category}>
            {item.category}
          </Text>
        </View>
      </View>
    </View>
  );

  return (
    <FlatList
      data={orders}
      renderItem={renderOrderCard}
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={styles.container}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 10,
    paddingHorizontal: "3%",
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 10,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 2,
    padding: 15,
    marginVertical: 10,
    marginHorizontal: 6,
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 8,
    marginRight: 10,
    marginTop: "2%",
  },
  cardContent: {
    flex: 1,
    justifyContent: "center",
  },
  title: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 5,
  },
  description: {
    fontSize: 12,
    // fontWeight: "600",
    marginBottom: 5,
  },
  price: {
    fontSize: 14,
    color: "green",
    marginBottom: 5,
  },
  category: {
    fontSize: 12,
    color: "#666",
    marginBottom: 5,
  },
  date: {
    fontSize: 10,
    color: "#666",
  },
});

export default OrderCard;
