import { Link, useNavigation, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useContext, useState } from "react";
import { colors } from "../constants/Constants";
import LogoImage from "../assets/images/adaptive-icon.png";
import { Ionicons } from "@expo/vector-icons";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Dimensions,
  SafeAreaView,
  Pressable,
  ToastAndroid,
  Image,
  Alert,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import { FIREBASE_AUTH, FIRESTORE_DB } from "../FirebaseConfig";
import { signInWithEmailAndPassword } from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getDocumentById } from "../utills/functions";
import { Context } from "../hooks/Context";

const { width } = Dimensions.get("window");
const { height } = Dimensions.get("window");

const LoginScreen = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [loading, setLoading] = useState(false);

  const { setUserProfile } = useContext(Context);

  const router = useRouter();

  const togglePasswordVisibility = () => {
    setIsPasswordVisible(!isPasswordVisible);
  };

  const handleRegister = async () => {
    if ([email, password].some((items) => items.trim() == "")) {
      return ToastAndroid.showWithGravity(
        "All fields are require",
        ToastAndroid.SHORT,
        ToastAndroid.CENTER
      );
    }

    if (password.length < 8) {
      return ToastAndroid.showWithGravity(
        "Password atleast 8 character",
        ToastAndroid.SHORT,
        ToastAndroid.CENTER
      );
    }

    try {
      setLoading(true);
      const userCredential = await signInWithEmailAndPassword(
        FIREBASE_AUTH,
        email,
        password
      );

      const user = userCredential?.user;
      if (!user) return null;
      const userProfile = await getDocumentById("profile", user?.uid);

      await AsyncStorage.setItem("userId", user.uid);

      if (userProfile.userRole === "SELLER") {
        router.replace("/(seller)");
      } else if (userProfile.userRole === "BUYYER") {
        router.replace("/(buyyer)");
      } else {
        router.replace("/loginscreen");
      }

      setUserProfile(userProfile);
      setErrorMessage("");
    } catch (error) {
      console.log(error.code);
      switch (error.code) {
        case "auth/invalid-credential":
          setErrorMessage("Provide correct credentials");
          break;
        case "auth/invalid-email":
          setErrorMessage("Provide correct email");
          break;
        default:
          setErrorMessage("Login failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView>
      <StatusBar backgroundColor={colors} style="light" />
      <SafeAreaView style={styles.container}>
        <View
          style={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            height: 300,
          }}
        >
          <Text
            style={{
              color: "white",
              fontSize: 14,
              fontWeight: "600",
              textAlign: "center",
            }}
          >
            Welcome!
          </Text>
          <Text style={{ fontSize: 48, color: "white" }}>𝓖𝓸𝓢𝓱𝓲𝓷𝓮</Text>
          {/* <Image
            source={LogoImage}
            style={{ width: 150, height: 200, objectFit: "contain" }}
          /> */}
          <Text
            style={{
              color: "white",
              fontSize: 14,
              fontWeight: "600",
              textAlign: "center",
            }}
          >
            Let's Login to Connect
          </Text>
        </View>

        <View style={styles.innerWrapper}>
          <View style={{ paddingHorizontal: "5%" }}>
            <View
              style={{
                paddingTop: "20%",
                justifyContent: "center",
                alignContent: "centert",
                alignItems: "center",
              }}
            >
              {errorMessage ? (
                <Text style={{ color: "red", paddingVertical: "4%" }}>
                  {errorMessage}
                </Text>
              ) : null}
            </View>

            <Text style={{ margin: 2, fontWeight: "500" }}>Email</Text>
            <TextInput
              style={styles.input}
              placeholder="Email"
              placeholderTextColor="gray"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
            />

            <Text style={{ margin: 2, fontWeight: "500" }}>Password</Text>

            <View style={styles.inputContainer}>
              <TextInput
                style={styles.inputpass}
                placeholder="Password"
                value={password}
                onChangeText={(value) => setPassword(value)}
                secureTextEntry={!isPasswordVisible}
              />
              <TouchableOpacity
                onPress={togglePasswordVisibility}
                style={styles.icon}
              >
                <Ionicons
                  name={isPasswordVisible ? "eye" : "eye-off"}
                  size={24}
                  color="gray"
                />
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={{
                marginTop: 30,
                borderColor: colors,
                borderWidth: 1,
                borderRadius: 8,
                padding: 10,
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: colors,
                // paddingHorizontal:30
              }}
              onPress={handleRegister}
            >
              <Text style={{ color: "#fff", fontWeight: "600", fontSize: 18 }}>
                {loading ? (
                  <ActivityIndicator size="small" color="#ffffff" />
                ) : (
                  "SignIn"
                )}
              </Text>
            </TouchableOpacity>

            <View
              style={{
                flexDirection: "row",
                gap: 4,
                marginHorizontal: "8%",
                marginTop: 20,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text style={{ color: "gray", fontWeight: "400" }}>
                create new account,
              </Text>
              <Link href="/userTypeScreen">
                <Text
                  style={{
                    color: colors,
                    fontWeight: "bold",
                    fontStyle: "italic",
                    textDecorationLine: "underline",
                  }}
                >
                  SignUp?
                </Text>
              </Link>
            </View>
          </View>
        </View>
      </SafeAreaView>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors,
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    height: height,
  },
  innerWrapper: {
    width: "100%",
    backgroundColor: "#ffffff",
    height: 500,
    borderTopRightRadius: 100,
    // borderTopLeftRadius: 100,
  },
  header: {
    fontSize: 16,
    fontWeight: "bold",
  },
  input: {
    width: "100%",
    height: 44,
    borderRadius: 8,
    marginBottom: 10,
    paddingHorizontal: 10,
    borderColor: "#D3D3D3",
    borderWidth: 1,
  },
  inputContainer: {
    flexDirection: "row",
    width: "100%",
    height: 44,
    borderColor: "#D3D3D3",
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 10,
    paddingHorizontal: 10,
  },
  inputpass: {
    flex: 1,
    width: "100%",
  },
  icon: {
    padding: 10,
  },
});

export default LoginScreen;
