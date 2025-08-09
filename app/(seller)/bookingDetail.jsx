import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  Text,
  View,
  ScrollView,
  RefreshControl,
} from "react-native";
import React, { useContext, useEffect, useState } from "react";
import Header from "../../components/Header";
import { useNavigation } from "expo-router";
import ServicesBookedCard from "../../components/home/seller/ServicesBookedCard";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getDocumentData } from "../../utills/functions";
import { colors } from "../../constants/Constants";
import { RefreshContext } from "../../hooks/RefreshContext";

const BookingDetail = () => {
  const [orders, setOrders] = useState([]);
  const [userId, setUserId] = useState(null);

  const navigation = useNavigation();
  const { refreshing, refreshAllData, refreshedData } = useContext(RefreshContext);

  // 🔑 Get userId once
  useEffect(() => {
    const fetchUserId = async () => {
      const id = await AsyncStorage.getItem("userId");
      if (!id) {
        return Alert.alert("Error", "Something went wrong, please login again");
      }
      setUserId(id);
    };

    fetchUserId();
  }, []);


useEffect(() => {
  if (refreshedData?.orders && userId) {
    const myOrders = refreshedData.orders.filter(
      (order) => order.sellerId === userId
    );
    setOrders(myOrders);
  }
}, [refreshedData, userId]); // ✅ This is important


  return (
    <ScrollView
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={refreshAllData} />
      }
    >
      <Header
        title="Orders Detail"
        onBackPress={() => navigation.navigate("index", { screen: "index" })}
      />

      {orders ? (
        orders.length === 0 ? (
          <View style={styles.centered}>
            <Text style={styles.emptyText}>No Orders Found!</Text>
          </View>
        ) : (
          <ServicesBookedCard details={orders} />
        )
      ) : (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      )}
    </ScrollView>
  );
};

export default BookingDetail;

const styles = StyleSheet.create({
  centered: {
    justifyContent: "center",
    alignItems: "center",
    paddingTop: "50%",
  },
  emptyText: {
    fontSize: 16,
    fontWeight: "500",
  },
});
