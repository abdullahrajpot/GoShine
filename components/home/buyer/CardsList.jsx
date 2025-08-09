import React from "react";
import { View, FlatList, StyleSheet } from "react-native";
import Card from "./Card";

const CardsList = ({ data }) => {
  const renderItem = ({ item }) => (
    <Card
      imageUrl={item?.image_url}
      title={item.fullName}
      address={item?.address}
      id={item.id}
      phone={item.phone}
      feedbacks={item.feedbacks}
    />
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: "1%",
  },
});

export default CardsList;
