import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  Pressable,
  Linking,
} from "react-native";
import React, { useContext } from "react";
import styles from "./CardStyle";
import { Rating } from "react-native-ratings";
import AntDesignIcon from "react-native-vector-icons/AntDesign";
import FontAwesome6Icon from "react-native-vector-icons/FontAwesome6";
import { useNavigation } from "expo-router";
import { BuyerContext } from "../../../hooks/BuyerContext";
import { colors } from "../../../constants/Constants";

const Card = ({ imageUrl, title, address, id, phone, feedbacks }) => {
  const { setBuyerId } = useContext(BuyerContext);
  const navigation = useNavigation();

  const setIdHandle = (id) => {
    // seler id
    setBuyerId(id);
    navigation.navigate("buyerDetail", { screen: "buyerDetail" });
  };

  const openDialer = (number) => {
    let phoneURL = `tel:${number}`;
    Linking.canOpenURL(phoneURL)
      .then((supported) => {
        return Linking.openURL(phoneURL);
      })
      .catch((err) => console.error("Error occurred", err));
  };

  return (
    <ScrollView>
      <View style={styles.pharmacyCard}>
        <View style={styles.pharmacyDetailWrapper}>
          <Pressable onPress={() => setIdHandle(id)}>
            <View style={styles.pharmacyImage}>
              <Image
                source={{
                  uri: `${imageUrl || "https://via.placeholder.com/120"}`,
                }}
                style={styles.pharmacyImage}
              />
            </View>
          </Pressable>

          <View style={styles.contentWrapper}>
            <Text numberOfLines={1} style={styles.title}>
              {title}
            </Text>

            <View style={styles.ratingWrapper}>
              <Rating
                type="star"
                ratingCount={5}
                imageSize={16}
                startingValue={feedbacks}
                readonly={true}
              />
            </View>
            <TouchableOpacity
              onPress={() => openDialer(phone)}
              style={styles.callButton}
            >
              <AntDesignIcon name="phone" size={17} color="#ffffff" />
              <Text style={styles.callbtntext}>Call Now</Text>
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.locationWrapper}>
          <FontAwesome6Icon name="location-dot" size={15} color={colors} />
          <Text numberOfLines={1} style={styles.locationText}>
            {address}
          </Text>
        </View>
      </View>
    </ScrollView>
  );
};

export default Card;
