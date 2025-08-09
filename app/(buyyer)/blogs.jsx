import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from "react-native";
import React from "react";
import BlogCard from "../../components/home/buyer/Blog";
import { BuyerContext } from "../../hooks/BuyerContext";
import { useContext } from "react";
import { colors } from "../../constants/Constants";
import Ionicons from "@expo/vector-icons/Ionicons";
import Header from "../../components/Header";
import { useNavigation } from "expo-router";
import { DrawerActions } from "@react-navigation/native";

const blogsDetail = [
  {
    id: "1",
    image: "https://example.com/image1.jpg",
    title: "Understanding React Native",
    author: "John Doe",
    description:
      "Learn the basics of React Native and how to build mobile apps.",
  },
];

const blogScreen = () => {
  const { blogs } = useContext(BuyerContext);

  const navigation = useNavigation();

  // Render function for each item in the FlatList
  const renderBlogCard = ({ item }) => (
    <BlogCard
      image={item.imageUrl}
      title={item.title}
      author={item.userName}
      description={item.description}
    />
  );

  return (
    <>
      <Header
        title="Blogs"
        onBackPress={() => navigation.dispatch(DrawerActions.openDrawer())}
        icon={<Ionicons name="menu" size={30} color="white" />}
      />
      <View style={styles.container}>
        {blogs ? (
          blogs?.length == 0 ? (
            <View
              style={{
                justifyContent: "center",
                alignContent: "center",
                paddingTop: "50%",
                alignItems: "center",
              }}
            >
              <Text style={{ fontSize: 16, fontWeight: "500" }}>
                have no blogs!
              </Text>
            </View>
          ) : (
            <FlatList
              data={blogs}
              renderItem={renderBlogCard}
              keyExtractor={(item) => item.id}
              contentContainerStyle={styles.list}
            />
          )
        ) : (
          <View
            style={{
              justifyContent: "center",
              alignContent: "center",
              paddingTop: "50%",
            }}
          >
            <ActivityIndicator size="large" color={colors} />
          </View>
        )}
      </View>
    </>
  );
};

export default blogScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    paddingTop: 10,
    paddingHorizontal: "2%",
  },
  list: {
    paddingHorizontal: 10,
  },
});
