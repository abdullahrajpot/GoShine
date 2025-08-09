import React from "react";
import { View, Text, Image, StyleSheet, ScrollView } from "react-native";
import Header from "../../../components/Header";
import { useLocalSearchParams, useNavigation } from "expo-router";

const BlogDetail = () => {
  const { detail } = useLocalSearchParams();
  const parsedData = JSON.parse(detail);

  const navigation = useNavigation();

  return (
    <>
      <Header
        title="Blogs"
        onBackPress={() => navigation.navigate("blogs", { screen: "blogs" })}
      />
      <ScrollView contentContainerStyle={styles.container}>
        <Image source={{ uri: parsedData.image }} style={styles.image} />
        <Text style={styles.title}>{parsedData.title}</Text>
        <Text style={styles.author}>By {parsedData.author}</Text>
        <Text style={styles.description}>{parsedData.description}</Text>
      </ScrollView>
    </>
  );
};

export default BlogDetail;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 16,
    paddingHorizontal: "5%",
    backgroundColor: "#fff",
  },
  image: {
    width: "100%",
    height: 200,
    borderRadius: 10,
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 4,
  },
  author: {
    fontSize: 16,
    color: "#555",
    marginBottom: 16,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: "#444",
  },
});
