import { SafeAreaView, StyleSheet, Text, View } from "react-native";
import React, { useContext, useEffect } from "react";
import CardsList from "../../components/home/buyer/CardsList";
import { StatusBar } from "expo-status-bar";
import { colors } from "../../constants/Constants";
import { getDocumentData } from "../../utills/functions";
import { BuyerContext } from "../../hooks/BuyerContext";
import { ActivityIndicator } from "react-native";
import Header from "../../components/Header";
import { useNavigation } from "expo-router";
import { DrawerActions } from "@react-navigation/native";
import Ionicons from "@expo/vector-icons/Ionicons";

const BuyyerScreen = () => {
  const {
    userProfile,
    setUserProfile,
    setServices,
    setBlogs,
    setUserFeedbcks,
    updateDetail
  } = useContext(BuyerContext);

  const navigation = useNavigation();

  useEffect(() => {
    const fetchUserDate = async () => {
      const getUserProfile = await getDocumentData("profile");
      const getServices = await getDocumentData("services");
      const getBlogs = await getDocumentData("blogs");
      const getFeedbacks = await getDocumentData("feedbacks");

      const filterData = getUserProfile.filter(
        (item) => item.userRole === "SELLER"
      );

      setUserFeedbcks(getFeedbacks);
      setUserProfile(filterData);
      setServices(getServices);
      setBlogs(getBlogs);
    };
    fetchUserDate();
  }, [updateDetail]);

  return (
    <>
      <Header
        title="𝓖𝓸 𝓢𝓱𝓲𝓷𝓮"
        onBackPress={() => navigation.dispatch(DrawerActions.openDrawer())}
        icon={<Ionicons name="menu" size={30} color="white" />}
      />
      <SafeAreaView style={{ flex: 1, padding: "1%", paddingHorizontal: "2%" }}>
        <StatusBar backgroundColor={colors} style="light" />

        {userProfile ? (
          userProfile?.length == 0 ? (
            <View
              style={{
                justifyContent: "center",
                alignContent: "center",
                paddingTop: "50%",
                alignItems: "center",
              }}
            >
              <Text style={{ fontSize: 16, fontWeight: "500" }}>
                Have no Shops yet!
              </Text>
            </View>
          ) : (
            <CardsList data={userProfile} />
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
      </SafeAreaView>
    </>
  );
};

export default BuyyerScreen;
