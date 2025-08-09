import { View, Text, StyleSheet, Pressable } from "react-native";
import React, { useContext } from "react";
import { useNavigation } from "expo-router";
import ServiceCard from "../../components/home/buyer/ServiceCard";
import { BuyerContext } from "../../hooks/BuyerContext";
import Header from "../../components/Header";

const servicesScreen = () => {
  const { services, buyerId } = useContext(BuyerContext);
  const navigation = useNavigation();

  const servicesDetail = services.filter((items) => items.userId == buyerId);
  // console.log(servicesDetail);

  return (
    <>
      <Header
        title="Services"
        onBackPress={() =>
          navigation.navigate("buyerDetail", { screen: "buyerDetail" })
        }
      />

      {servicesDetail && <ServiceCard data={servicesDetail} />}
    </>
  );
};

export default servicesScreen;

const styles = StyleSheet.create({});
