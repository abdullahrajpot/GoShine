import React, { useContext, useEffect } from "react";
import { useNavigation, Link } from "expo-router";
import { BuyerContext } from "../../hooks/BuyerContext";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  SafeAreaView,
  Image,
  FlatList,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
  Linking,
} from "react-native";
import { Entypo, Feather, Ionicons } from "@expo/vector-icons";
import { colors } from "../../constants/Constants";
import ServiceCard from "../../components/home/buyer/ServiceCard";
import Header from "../../components/Header";
import { Rating } from "react-native-ratings";

const CardDetail = ({ imageSource, address, phone, name, location }) => {
  const { updateDetail, setUpdateDetail } = useContext(BuyerContext);
  const navgation = useNavigation();

  const goToFeedback = () => {
    setUpdateDetail(!updateDetail);
    navgation.navigate("feedback", { screen: "feedback" });
  };
  const openGoogleMaps = () => {
    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      address
    )}`;

    Linking.openURL(url).catch((err) =>
      console.error("Failed to open Google Maps", err)
    );
  };

  const openLink = async () => {
    // Check if the link can be opened
    let url = location;
    console.log(url, "url");

    const supported = await Linking.canOpenURL(url);

    if (supported) {
      // If the link is supported, open it
      await Linking.openURL(url);
    } else {
      // If not supported, show an error message
      Alert.alert(`Don't know how to open this URL: ${url}`);
    }
  };
  return (
    <View style={{}}>
      <Image
        source={{ uri: imageSource || "https://via.placeholder.com/120" }}
        style={styles.image}
      />
      <View style={{ padding: 6, paddingHorizontal: 10 }}>
        <View style={{ flexDirection: "row" }}>
          {/* <Text style={{ fontWeight: "bold" }}>Name: </Text> */}
          {/* <Text numberOfLines={1} style={styles.name}>
            {name}
          </Text> */}

          {/* <Link
            href={{
              pathname: "feedback",
            }}
            style={{
              borderWidth: 2,
              borderColor: colors,
              borderRadius: 4,
              backgroundColor: colors,
              paddingHorizontal: 20,
              padding: 8,
            }}
          > */}
          {/* <Pressable
            onPress={() => goToFeedback()}
            style={{
              borderWidth: 2,
              borderColor: colors,
              borderRadius: 4,
              backgroundColor: colors,
              paddingHorizontal: 20,
              padding: 8,
            }}
          >
            <Text style={{ color: "#ffffff", fontWeight: "400" }}>
              Feedbacks
            </Text>
          </Pressable> */}
          {/* </Link> */}
        </View>
        <View style={{ flexDirection: "row" }}>
          <Text numberOfLines={2} style={styles.name}>
            {name}
          </Text>
        </View>
        <View style={{ flexDirection: "row" }}>
          <Entypo name="location-pin" size={20} color="black" />
          <Text numberOfLines={2} style={styles.address}>
            {address}
          </Text>
        </View>
        <TouchableOpacity
          onPress={openLink}
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            gap: 8,
            marginTop: 10,
          }}
        >
          <Entypo name="direction" size={20} color="black" />

          <Text style={{ color: "black" }}>Get Live Location</Text>
        </TouchableOpacity>
        <View style={{ flexDirection: "row", marginTop: 10 }}>
          <Feather
            name="phone"
            size={16}
            color="black"
            style={{ marginLeft: 5 }}
          />
          <Text numberOfLines={2} style={styles.address}>
            {phone}
          </Text>
        </View>
      </View>
    </View>
  );
};

export default function BuyerDetailsScreen() {
  const { userProfile, services, buyerId, setSellerEmail, userFeedbacks } =
    useContext(BuyerContext);

  const navigation = useNavigation();

  const detail = userProfile.filter((items) => items.id == buyerId);
  const sdetail = services.filter((items) => items.userId == buyerId);
  const servicesDetail = sdetail.slice(0, 2);

  const filterFeedback = userFeedbacks.filter(
    (item) => item.sellerId === buyerId
  );

  useEffect(() => {
    setSellerEmail(detail[0].email);
  }, []);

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
      <Text style={styles.namer}>{item.userName}</Text>
      <Text style={styles.message}>{item.feedback}</Text>
    </View>
  );

  return (
    <>
      <Header
        title="Seller Detail"
        onBackPress={() => navigation.navigate("index", { screen: "index" })}
      />
      {/* Using FlatList instead of ScrollView */}
      <FlatList
        data={filterFeedback} // Feedback data for the list
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderFeedbackCard} // Rendering feedback cards
        contentContainerStyle={styles.listContainer}
        ListHeaderComponent={
          <>
            {/* Seller Detail */}
            {detail && (
              <CardDetail
                imageSource={detail[0].image_url}
                address={detail[0].address}
                phone={detail[0].phone}
                name={detail[0].fullName}
                location={detail[0]?.location}
              />
            )}

            {/* Services Section */}
            <View
              style={{
                padding: 6,
                paddingVertical: 10,
              }}
            >
              <Text
                style={{
                  color: colors,
                  fontWeight: "800",
                  fontSize: 24,
                  marginLeft: 4,
                }}
              >
                Services
              </Text>
            </View>

            {sdetail.length == 0 ? (
              <View
                style={{
                  padding: 6,
                  justifyContent: "center",
                  alignItems: "center",
                  paddingVertical: "10%",
                }}
              >
                <Text style={{ color: "#000", fontWeight: "400" }}>
                  No Services Available
                </Text>
              </View>
            ) : (
              <ServiceCard data={servicesDetail} />
            )}

            {/* "See More" link for services */}
            {sdetail.length > 2 && (
              <View
                style={{
                  borderRadius: 4,
                  marginRight: "8%",
                  justifyContent: "flex-end",
                  alignItems: "flex-end",
                  marginBottom: "3%",
                }}
              >
                <Link
                  style={{ color: colors, fontWeight: "bold" }}
                  href="/services"
                >
                  See more
                </Link>
              </View>
            )}
            <Pressable
  onPress={() => navigation.navigate("feedback")} // assumes feedback screen is at app/feedback.js
  style={{
    borderWidth: 2,
    borderColor: colors,
    borderRadius: 4,
    backgroundColor: colors,
    paddingHorizontal: 20,
    padding: 8,
    marginTop: 10,
  }}
>
  <Text style={{ color: "#ffffff", fontWeight: "400" }}>Give Feedback</Text>
</Pressable>


            {/* Reviews Section */}
            <View style={{ paddingVertical: 10 }}>
              <Text
                style={{
                  color: colors,
                  fontWeight: "800",
                  fontSize: 24,
                  marginLeft: 5,
                }}
              >
                Reviews
              </Text>
            </View>
          </>
        }
        ListFooterComponent={
          filterFeedback?.length === 0 ? (
            <View
              style={{
                justifyContent: "center",
                alignContent: "center",
                paddingTop: "3%",
                alignItems: "center",
              }}
            >
              <Text style={{ fontSize: 14, fontWeight: "400" }}>
                Have no FeedBacks!
              </Text>
            </View>
          ) : null
        }
        // ListEmptyComponent={
        //   <View
        //     style={{
        //       justifyContent: "center",
        //       alignContent: "center",
        //       paddingTop: "50%",
        //     }}
        //   >
        //     <ActivityIndicator size="large" color={colors} />
        //   </View>
        // }
        nestedScrollEnabled={true}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    width: "100%",
    height: 180,
    marginBottom: 10,
    borderRadius: 10,
  },
  name: {
    fontSize: 24,
    color: "#000",
    fontWeight: "bold",
    marginBottom: 10,
    width: "80%",
  },
  listContainer: {
    padding: 15,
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
  namer: {
    fontSize: 18,
    fontWeight: "700",
    marginVertical: 5,
  },
  message: {
    fontSize: 16,
    color: "#555",
  },
  address: {
    fontSize: 14,
    color: "black",
    marginLeft: 8,
  },
});
