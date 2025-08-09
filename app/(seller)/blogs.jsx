import {
  ActivityIndicator,
  StyleSheet,
  ToastAndroid,
  View,
  Text,
} from "react-native";
import React, { useContext } from "react";
import { useNavigation } from "expo-router";
import { SellerContext } from "../../hooks/SellerContext";
import { deleteDocumentById } from "../../utills/functions";
import BlogCard from "../../components/home/seller/BlogCard";
import { colors } from "../../constants/Constants";
import Ionicons from "@expo/vector-icons/Ionicons";
import { DrawerActions } from "@react-navigation/native";
import Header from "../../components/Header";

const myBlogs = () => {
  const { blogDetails, setBlogDetails } = useContext(SellerContext);
  const navigation = useNavigation();

  const onDeleteHandle = async (id) => {
    try {
      console.log(id);
      await deleteDocumentById("blogs", id);
      const filterData = blogDetails.filter((item) => item.id !== id);

      // console.log(filterData);

      setBlogDetails(filterData);
      ToastAndroid.showWithGravity(
        "Delete Successfully",
        ToastAndroid.SHORT,
        ToastAndroid.CENTER
      );
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <Header
        title="My Blogs"
        onBackPress={() => navigation.dispatch(DrawerActions.openDrawer())}
        icon={<Ionicons name="menu" size={30} color="white" />}
      />
      {blogDetails ? (
        blogDetails?.length == 0 ? (
          <View
            style={{
              justifyContent: "center",
              alignContent: "center",
              paddingTop: "50%",
              alignItems: "center",
            }}
          >
            <Text style={{ fontSize: 16, fontWeight: "500" }}>
              You have no blogs!
            </Text>
          </View>
        ) : (
          <BlogCard details={blogDetails} onDelete={onDeleteHandle} />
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
    </>
  );
};

export default myBlogs;

const styles = StyleSheet.create({});
