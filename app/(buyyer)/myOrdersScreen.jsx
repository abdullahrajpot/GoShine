import React, { useContext, useEffect, useState } from "react";
import OrderCard from "../../components/OrderCard";
import { getDocumentById, getDocumentData } from "../../utills/functions";
import { colors } from "../../constants/Constants";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ActivityIndicator, View, Text } from "react-native";
import { BuyerContext } from "../../hooks/BuyerContext";
import { useNavigation } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";
import { DrawerActions } from "@react-navigation/native";
import Header from "../../components/Header";

const MyOrdersScreen = () => {
  const [order, setOrder] = useState(null);
  const { updateOrders } = useContext(BuyerContext);
  const navigation = useNavigation();

  useEffect(() => {
    const fetchOrders = async () => {
      const userId = await AsyncStorage.getItem("userId");
      if (!userId) return null;
      try {
        const ordersDetail = await getDocumentData("orders");
        const orders = ordersDetail.filter((item) => item.buyerId === userId);
        const ordersWithSellerData = await Promise.all(
          orders.map(async (order) => {
            const sellerProfile = await getDocumentById(
              "profile",
              order.sellerId
            );
            return { ...order, sellerProfile };
          })
        );
        setOrder(ordersWithSellerData);
      } catch (error) {
        console.log(error);
      }
    };

    fetchOrders();
  }, [updateOrders]);

  return (
    <>
      <Header
        title="My Orders"
        onBackPress={() => navigation.dispatch(DrawerActions.openDrawer())}
        icon={<Ionicons name="menu" size={30} color="white" />}
      />
      {order ? (
        order?.length === 0 ? (
          <View style={{ justifyContent: "center", alignItems: "center", paddingTop: "50%" }}>
            <Text style={{ fontSize: 16, fontWeight: "500" }}>You have no Order!</Text>
          </View>
        ) : (
          <OrderCard orders={order} />
        )
      ) : (
        <View style={{ justifyContent: "center", paddingTop: "50%" }}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      )}
    </>
  );
};

export default MyOrdersScreen;
