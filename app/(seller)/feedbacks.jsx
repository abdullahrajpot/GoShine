import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from "react-native";
import React from "react";
import Header from "../../components/Header";
import { DrawerActions } from "@react-navigation/native";
import { useNavigation } from "expo-router";
import { SellerContext } from "../../hooks/SellerContext";
import { useContext } from "react";
import { colors } from "../../constants/Constants";
import { Rating } from "react-native-ratings";
import { Ionicons } from "@expo/vector-icons";

const feedbacks = () => {
  const { feedback } = useContext(SellerContext);

  const navigation = useNavigation();

  const renderFeedbackCard = ({ item }) => (
    <View style={styles.card}>
      {/* Rating Component */}
      <View style={styles.ratingWrapper}>
        <Rating
          type="star"
          readonly
          startingValue={item.rating}
          imageSize={20}
        />
        <Text style={styles.ratingText}>{item.rating}</Text>
      </View>

      {/* Name and Message */}
      <Text style={styles.name}>{item.userName}</Text>
      <Text style={styles.message}>{item.feedback}</Text>
    </View>
  );

  return (
    <>
      <Header
        title="Feedbacks"
        icon={<Ionicons name="menu" size={30} color="white" />}
        onBackPress={() => navigation.dispatch(DrawerActions.openDrawer())}
      />

      {feedback ? (
        feedback?.length == 0 ? (
          <View
            style={{
              justifyContent: "center",
              alignContent: "center",
              paddingTop: "50%",
              alignItems: "center",
            }}
          >
            <Text style={{ fontSize: 16, fontWeight: "500" }}>
              Have no FeedBacks!
            </Text>
          </View>
        ) : (
          <View style={{ width: "100%", paddingHorizontal: "3%" }}>
            <FlatList
              data={feedback}
              keyExtractor={(item) => item.id}
              renderItem={renderFeedbackCard}
              contentContainerStyle={styles.listContainer}
            />
          </View>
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

export default feedbacks;

const styles = StyleSheet.create({
  listContainer: {
    padding: 10,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 15,
    marginVertical: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  ratingWrapper: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 5,
  },
  ratingText: {
    marginLeft: 10,
    fontSize: 16,
    fontWeight: "600",
  },
  name: {
    fontSize: 18,
    fontWeight: "700",
    marginVertical: 5,
  },
  message: {
    fontSize: 16,
    color: "#555",
  },
});
