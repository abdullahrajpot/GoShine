import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  ToastAndroid,
  View,
} from "react-native";
import React, { useContext } from "react";
import { Link, useNavigation } from "expo-router";
import Header from "../../components/Header";
import { SellerContext } from "../../hooks/SellerContext";
import PreviousServicesCard from "../../components/home/seller/PreviousServicesCard";
import { deleteDocumentById } from "../../utills/functions";
import { colors } from "../../constants/Constants";

const previousServicesDetail = () => {
  const navigation = useNavigation();
  const { servicesDetails, setServicesDetails } = useContext(SellerContext);

  const onDeleteHandle = async (id) => {
    try {
      console.log(id);
      await deleteDocumentById("services", id);
      const filterData = servicesDetails.filter((item) => item.id !== id);
      // console.log(filterData);

      setServicesDetails(filterData);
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
        title="My Services"
        onBackPress={() => navigation.navigate("index", { screen: "index" })}
      />
      {servicesDetails ? (
        servicesDetails?.length == 0 ? (
          <View
            style={{
              justifyContent: "center",
              alignContent: "center",
              paddingTop: "50%",
              alignItems: "center",
            }}
          >
            <Text style={{ fontSize: 16, fontWeight: "500" }}>
              You have no Services!
            </Text>
          </View>
        ) : (
          <PreviousServicesCard
            details={servicesDetails}
            onDelete={onDeleteHandle}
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
    </>
  );
};

export default previousServicesDetail;

const styles = StyleSheet.create({});
