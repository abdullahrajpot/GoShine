import { useNavigation } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useState, useContext } from "react";
import { colors } from "../constants/Constants";
import LogoImage from "../assets/images/loginscreen-logo.png";
import { doc, setDoc } from "firebase/firestore";
import { FIREBASE_AUTH, FIRESTORE_DB } from "../FirebaseConfig";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { Context } from "../hooks/Context";
import { Ionicons } from "@expo/vector-icons";
import {
  View,
  Text,
  TextInput,
  Image,
  StyleSheet,
  Dimensions,
  Pressable,
  ScrollView,
  ToastAndroid,
  ActivityIndicator,
  TouchableOpacity,
  SafeAreaView,
} from "react-native";

const { width } = Dimensions.get("window");
const { height } = Dimensions.get("window");

const SignUpScreen = () => {
  const [userDetail, setUserDetail] = useState({
    fullName: "",
    email: "",
    password: "",
    phone: "",
  });

  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const { userRole } = useContext(Context);
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation();

  const handleInputChange = (name, value) => {
    setUserDetail({ ...userDetail, [name]: value });
  };

  const togglePasswordVisibility = () => {
    setIsPasswordVisible(!isPasswordVisible);
  };

  const handleRegister = async () => {
    const { fullName, email, password, phone } = userDetail;
    // console.log({ user: userRole, fullName, email, password, phone });

    if (
      [userRole, fullName, email, password, phone].some(
        (items) => items.trim() == ""
      )
    ) {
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
    const nameRegex = /[a-zA-Z]+/;
    if (!nameRegex.test(fullName)) {
      return ToastAndroid.showWithGravity(
        "Full Name must contain at least one English word",
        ToastAndroid.SHORT,
        ToastAndroid.CENTER
      );
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return ToastAndroid.showWithGravity(
        "Please enter a valid email address",
        ToastAndroid.SHORT,
        ToastAndroid.CENTER
      );
    }

    const phoneRegex = /^\d{11}$/;
    if (!phoneRegex.test(phone)) {
      return ToastAndroid.showWithGravity(
        "Phone number must be exactly 11 digits",
        ToastAndroid.SHORT,
        ToastAndroid.CENTER
      );
    }
    try {
      setLoading(true);
      const userCredential = await createUserWithEmailAndPassword(
        FIREBASE_AUTH,
        email,
        password
      );

      const user = userCredential.user;

      // Save user details in Firestore
      await setDoc(doc(FIRESTORE_DB, "profile", user.uid), {
        userRole,
        fullName,
        email,
        phone,
        address: "",
        image_url: "",
        feedbacks: 0,
        location: "",
      });

      ToastAndroid.showWithGravity(
        "Account Created Successfully",
        ToastAndroid.SHORT,
        ToastAndroid.CENTER
      );

      navigation.navigate("loginscreen", { screen: "loginscreen" });
    } catch (error) {
      switch (error.code) {
        case "auth/email-already-in-use":
          setErrorMessage("Email is already in use!");
          break;
        case "auth/invalid-email":
          setErrorMessage("Invalid email address!");
          break;
        case "auth/weak-password":
          setErrorMessage("Password is too weak!");
          break;
        default:
          setErrorMessage("Error: " + error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView keyboardShouldPersistTaps="handled">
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
          <View style={styles.scrollContainer}>
            <View
              style={{
                paddingTop: "15%",
                justifyContent: "center",
                alignContent: "centert",
                alignItems: "center",
                paddingHorizontal: "5%",
              }}
            >
              {errorMessage ? (
                <Text style={{ color: "red", paddingVertical: "4%" }}>
                  {errorMessage}
                </Text>
              ) : null}
            </View>
            <Text style={{ margin: 2, fontWeight: "500" }}>Full Name</Text>
            <TextInput
              style={styles.input}
              placeholder="John Adam"
              placeholderTextColor="gray"
              value={userDetail.fullName}
              onChangeText={(value) => handleInputChange("fullName", value)}
            />
            <Text style={{ margin: 2, fontWeight: "500" }}>Email</Text>
            <TextInput
              style={styles.input}
              placeholder="john@gmail.com"
              placeholderTextColor="gray"
              value={userDetail.email}
              onChangeText={(value) => handleInputChange("email", value)}
              keyboardType="email-address"
            />
            <Text style={{ margin: 2, fontWeight: "500" }}>Phone</Text>
            <TextInput
              style={styles.input}
              placeholder="03100000000"
              value={userDetail.phone}
              onChangeText={(value) => handleInputChange("phone", value)}
              keyboardType="phone-pad"
            />
            <Text style={{ margin: 2, fontWeight: "500" }}>Password</Text>

            <View style={styles.inputContainer}>
              <TextInput
                style={styles.inputpass}
                placeholder="Password"
                value={userDetail.password}
                onChangeText={(value) => handleInputChange("password", value)}
                secureTextEntry={!isPasswordVisible} // Toggles visibility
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
                marginTop: 20,
                borderColor: colors,
                borderWidth: 1,
                borderRadius: 8,
                padding: 10,
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: colors,
                marginHorizontal: "1.2%",
              }}
              onPress={handleRegister}
            >
              <Text style={{ color: "#fff", fontWeight: "600", fontSize: 18 }}>
                {loading ? (
                  <ActivityIndicator size="small" color="#ffffff" />
                ) : (
                  "SignUp"
                )}
              </Text>
            </TouchableOpacity>

            <View
              style={{
                flexDirection: "row",
                gap: 4,
                marginTop: "2%",
                alignItems: "center",
                justifyContent: "center",
                marginTop: 20,
              }}
            >
              <Text
                style={{
                  color: "gray",
                  fontWeight: "600",
                  textAlign: "center",
                }}
              >
                you have an account,
              </Text>
              <Pressable
                onPress={() =>
                  navigation.navigate("loginscreen", { screen: "loginscreen" })
                }
              >
                <Text
                  style={{
                    color: colors,
                    fontWeight: "bold",
                    fontStyle: "italic",
                    textDecorationLine: "underline",
                  }}
                >
                  SignIn?
                </Text>
              </Pressable>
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
  scrollContainer: {
    paddingHorizontal: "5%",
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

  checkContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  checkboxContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    marginHorizontal: "2%",
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: "#000",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  checked: {
    width: 12,
    height: 12,
    backgroundColor: colors,
  },
  textContainer: {
    flexDirection: "column",
  },
  label: {
    fontSize: 16,
    fontWeight: "bold",
  },
  additionalText: {
    fontSize: 14,
    color: "#666",
  },
  passwordContainer: {
    // marginVertical: 10,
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
  },
  icon: {
    padding: 10,
  },
});

export default SignUpScreen;
