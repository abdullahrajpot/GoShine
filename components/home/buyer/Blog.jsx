import { Link } from "expo-router";
import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";

const BlogCard = ({ image, title, author, description }) => {
  return (
    <View style={styles.card}>
      <Image source={{ uri: image }} style={styles.image} />

      <View style={styles.textContainer}>
        <Text numberOfLines={1} style={styles.title}>
          <Link
            href={{
              pathname: "blog/[detail]",
              params: {
                detail: JSON.stringify({ image, title, author, description }),
              },
            }}
          >
            {title}
          </Link>
        </Text>

        <Text numberOfLines={1} style={styles.author}>
          By {author}
        </Text>
        <Text numberOfLines={2} style={styles.description}>
          {description}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
    marginBottom: 15,
    overflow: "hidden",
    marginTop: 2,
  },
  image: {
    width: "100%",
    height: 160,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  textContainer: {
    padding: 15,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
  },
  author: {
    fontSize: 12,
    color: "#888",
    marginBottom: 6,
    marginHorizontal: 2,
  },
  description: {
    fontSize: 14,
    color: "#444",
  },
});

export default BlogCard;
