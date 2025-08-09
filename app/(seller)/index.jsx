import {
  Alert,
  FlatList,
  StyleSheet,
} from "react-native";
import React, { useContext, useEffect } from "react";
import { StatusBar } from "expo-status-bar";
import { colors } from "../../constants/Constants";
import Card from "../../components/home/seller/Card";
import { useNavigation } from "expo-router";
import { getDocumentData } from "../../utills/functions";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { SellerContext } from "../../hooks/SellerContext";
import { DrawerActions } from "@react-navigation/native";
import Header from "../../components/Header";
import Ionicons from "@expo/vector-icons/Ionicons";

const cardsData = [
  {
    id: "1",
    title: "Create Services",
    screen: "createServices",
  },
  {
    id: "2",
    title: "Orders",
    screen: "bookingDetail",
  },
  {
    id: "3",
    title: "My Services",
    screen: "myServices",
  },
  {
    id: "4",
    title: "Create Blogs",
    screen: "createBlogs",
  }
];

const sellerScreen = () => {
  const navigation = useNavigation();
  const { setServicesDetails, createdServices, setBlogDetails, createdBlogs, setFeedback } =
    useContext(SellerContext);

  useEffect(() => {
    const fetchUser = async () => {
      const userId = await AsyncStorage.getItem("userId");
      if (!userId) {
        return Alert.alert("Error", "Something wrong, login again");
      }

      const getServicesDetail = await getDocumentData("services");
      const getBlogDetail = await getDocumentData("blogs");
      const getFeedbacksDetail = await getDocumentData("feedbacks");

      const filterDataServicess = getServicesDetail.filter(
        (item) => item.userId === userId
      );

      const filterDataBlog = getBlogDetail.filter(
        (item) => item.userId === userId
      );

      const filterDataFeedbacks = getFeedbacksDetail.filter(
        (item) => item.sellerId === userId
      );

      setServicesDetails(filterDataServicess);
      setFeedback(filterDataFeedbacks);
      setBlogDetails(filterDataBlog);
    };

    fetchUser();
  }, [createdServices, createdBlogs]);

  const renderItem = ({ item }) => (
    <Card
      title={item.title}
      func={() => navigation.navigate(item.screen, { screen: item.screen })}
    />
  );

  return (
    <>
      <Header
        title="𝓖𝓸𝓢𝓱𝓲𝓷𝓮"
        onBackPress={() => navigation.dispatch(DrawerActions.openDrawer())}
        icon={<Ionicons name="menu" size={30} color="white" />}
      />
      <StatusBar backgroundColor={colors} style="light" />
        <FlatList
          data={cardsData}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{ padding: 20 }}
        />
    </>
  );
};

export default sellerScreen;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#f0f0f0",
    paddingTop: "2%",
  },
});
