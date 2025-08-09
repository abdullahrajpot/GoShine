import { StyleSheet, View } from "react-native";
import { useContext, useEffect, useState } from "react";
import { colors } from "@/constants/Constants";
import { StatusBar } from "expo-status-bar";
import { useRouter } from "expo-router";
import CustomLoadingScreen from "../components/CustomLoadingScreen";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getDocumentById } from "../utills/functions";
import { Context } from "@/hooks/Context";
import Welcome from "./welcome";
import { LinearGradient } from "expo-linear-gradient";
export default function Index() {
  const { user, setUser, setUserProfile, setLoginUserId } = useContext(Context);
  const router = useRouter();

  useEffect(() => {
    const fetchUser = async () => {
      const userId = await AsyncStorage.getItem("userId");
      if (!userId) {
        return router.replace("/welcome");
      }
      const userProfile = await getDocumentById("profile", userId);
      setUser(userProfile.userRole);
      setUserProfile(userProfile);
      setLoginUserId(userId);
    };

    fetchUser();
  }, []);

  useEffect(() => {
    if (user) {
      if (user === "SELLER") {
        router.replace("/(seller)");
      } else if (user === "BUYYER") {
        router.replace("/(buyyer)");
      } else {
        router.replace("/welcome");
      }
    }
  }, [user, router]);

  return (
    
    <>
      <StatusBar backgroundColor={colors} style="light" />
      {user === null ? <CustomLoadingScreen /> : null}
    </>
  );
}

const styles = StyleSheet.create({});
