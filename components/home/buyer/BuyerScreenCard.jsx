import { SafeAreaView, StyleSheet, Text, View } from "react-native";
import React, { useContext } from "react";
import { Context } from "../../../hooks/Context";
import CardsList from "./CardsList";
import { StatusBar } from "expo-status-bar";
import { colors } from "../../../constants/Constants";

const BuyerScreen = () => {
  const { cardDetail } = useContext(Context);
  return (
    <SafeAreaView style={{ flex: 1, padding: "1%", paddingHorizontal: "2%" }}>
      <StatusBar backgroundColor={colors} style="light" />
      {cardDetail ? (
        <CardsList data={cardDetail} />
      ) : (
        <View>
          <Text>Loading....</Text>
        </View>
      )}
    </SafeAreaView>
  );
};

export default BuyerScreen;

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    showsVerticalScrollIndicator: true, // Ensures the vertical scroll indicator is shown
  },
});
