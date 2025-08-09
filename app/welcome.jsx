import {
  View,
  Text,
  StatusBar,
  Image,
  TouchableOpacity,
  ImageBackground,
} from "react-native";
import React from "react";
import LogoImage from "../assets/images/car.png";
import { colors } from "@/constants/Constants";
import Entypo from "@expo/vector-icons/Entypo";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import CarWash from "../assets/images/car_wash.jpg";
const Welcome = () => {
  const router = useRouter();
  const handleNavigate = () => {
    router.replace("/loginscreen");
  };
  return (
    <View style={{ flex: 1, backgroundColor: "white" }}>
      <StatusBar backgroundColor={"transparent"} style="light" />

      {/* ImageBackground Section */}
      <ImageBackground source={CarWash} style={{ flex: 3 }}>
        {/* Gradient transition from the image to white */}
        <LinearGradient
          colors={["transparent", "rgba(255,255,255,0.2)", "white"]}
          style={{
            flex: 1,
            justifyContent: "flex-end",
          }}
        />
      </ImageBackground>

      {/* Bottom White Section */}
      <View style={{ flex: 1.4, paddingHorizontal: "5%" }}>
        <Text
          style={{
            fontSize: 35,
            fontWeight: "800",
            color: colors,
            textAlign: "center",
          }}
        >
          Give New Look
        </Text>
        <Text
          style={{
            fontSize: 35,
            fontWeight: "800",
            color: colors,
            textAlign: "center",
          }}
        >
          To Your Car
        </Text>
        <View
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Text
            style={{
              fontSize: 16,
              color: "#555",
              textAlign: "center",
              marginTop: 10,
              width: "70%",
            }}
          >
            Experience the power of perfect foam with the most luxurious wash
            around.
          </Text>
        </View>

        <View style={{ marginTop: 20, flex: 1 }}>
          <TouchableOpacity
            style={{
              backgroundColor: colors,
              paddingVertical: 12,
              borderRadius: 10,
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              gap: 7,
            }}
            onPress={handleNavigate}
          >
            <Text style={{ color: "white", fontSize: 18, fontWeight: "600" }}>
              Get Started
            </Text>
            <Entypo name="arrow-right" size={24} color="white" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default Welcome;
