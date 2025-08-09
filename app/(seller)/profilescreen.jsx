import React, { useContext, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Image,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Dimensions,
  Pressable,
  ScrollView,
  ToastAndroid,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { useNavigation } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../../constants/Constants";
import { Context } from "../../hooks/Context";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  updateDocumentById,
  uploadImageToFirebase,
} from "../../utills/functions";
import Header from "../../components/Header";
import { DrawerActions } from "@react-navigation/native";

const { width } = Dimensions.get("window");

const ProfileScreen = () => {
  const { userProfile, setUserProfile } = useContext(Context);

  const [loading, setLoading] = useState(false);

  const navigation = useNavigation();

  const handleImageUpload = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (status !== "granted") {
      Alert.alert(
        "Permission Denied",
        "You need to allow permission to access the photo library."
      );
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      const selectedAsset = result.assets[0];
      setUserProfile({
        ...userProfile,
        image_url: selectedAsset.uri,
      });
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    const userId = await AsyncStorage.getItem("userId");
    if (!userId) {
      return Alert.alert("Error", "Something wrong, login again");
    }

    const { fullName, phone, address, location } = userProfile;

    try {
      let image_url = "";
      if (userProfile.image_url.match("file:")) {
        image_url = await uploadImageToFirebase(userProfile.image_url);
      }

      if (
        userProfile.image_url.match("https://firebasestorage.googleapis.com")
      ) {
        image_url = userProfile.image_url;
      }

      const nameRegex = /[a-zA-Z]+/;
      if (!nameRegex.test(fullName)) {
        return ToastAndroid.showWithGravity(
          "Full Name must contain at least one English word",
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

      await updateDocumentById("profile", userId, {
        fullName,
        phone,
        address,
        image_url,
        location,
      });

      ToastAndroid.showWithGravity(
        "Update Successfully",
        ToastAndroid.SHORT,
        ToastAndroid.CENTER
      );
    } catch (error) {
      console.log(error);
      ToastAndroid.showWithGravity(
        "Error for Update Successfully",
        ToastAndroid.SHORT,
        ToastAndroid.CENTER
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Header
        title="Profile"
        onBackPress={() => navigation.dispatch(DrawerActions.openDrawer())}
        icon={<Ionicons name="menu" size={30} color="white" />}
      />
      <ScrollView keyboardShouldPersistTaps="handled">
        {userProfile && (
          <View style={styles.container}>
            <TouchableOpacity
              style={{
                alignItems: "center",
                justifyContent: "center",
                alignItems: "center",
              }}
              onPress={handleImageUpload}
            >
              <Image
                source={
                  userProfile.image_url
                    ? {
                        uri: userProfile.image_url,
                      }
                    : require("../../assets/images/user.png")
                }
                style={styles.image}
              />
              <Text style={styles.uploadText}>Upload Image</Text>
            </TouchableOpacity>
            <View style={styles.inputWrapper}>
              <TextInput
                style={styles.input}
                placeholder="Name"
                value={userProfile?.fullName}
                onChangeText={(text) =>
                  setUserProfile({ ...userProfile, fullName: text })
                }
              />
              <Ionicons
                name="pencil"
                size={20}
                color="gray"
                style={styles.editIcon}
              />
            </View>

            <View style={styles.inputWrapper}>
              <TextInput
                style={styles.input}
                placeholder="Email"
                value={userProfile?.email}
                editable={false}
              />
              <Ionicons
                name="pencil"
                size={20}
                color="gray"
                style={styles.editIcon}
              />
            </View>

            <View style={styles.inputWrapper}>
              <TextInput
                style={styles.input}
                placeholder="Phone"
                value={userProfile?.phone}
                onChangeText={(text) =>
                  setUserProfile({ ...userProfile, phone: text })
                }
              />
              <Ionicons
                name="pencil"
                size={20}
                color="gray"
                style={styles.editIcon}
              />
            </View>

            <View style={styles.inputWrapper}>
              <TextInput
                style={styles.input}
                placeholder="Address"
                value={userProfile?.address}
                onChangeText={(text) =>
                  setUserProfile({ ...userProfile, address: text })
                }
              />
              <Ionicons
                name="pencil"
                size={20}
                color="gray"
                style={styles.editIcon}
              />
            </View>
            <View style={styles.inputWrapper}>
              <TextInput
                style={styles.input}
                placeholder="Paste Your Link"
                value={userProfile?.location}
                onChangeText={(text) =>
                  setUserProfile({ ...userProfile, location: text })
                }
              />
              <Ionicons
                name="pencil"
                size={20}
                color="gray"
                style={styles.editIcon}
              />
            </View>

            <Pressable style={styles.submitButton} onPress={handleSubmit}>
              <Text style={styles.submitButtonText}>
                {loading ? "Updating..." : "Update Profile"}
              </Text>
            </Pressable>
          </View>
        )}
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f5f5",
    paddingTop: "8%",
  },
  image: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 10,
    backgroundColor: "#ddd",
  },
  uploadText: {
    color: "#000000",
    marginBottom: 20,
    marginHorizontal: 4,
  },
  inputContainer: {
    width: "100%",
    marginBottom: 12,
  },
  label: {
    margin: 2,
    fontWeight: "400",
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    position: "relative",
    width: "100%",
    marginBottom: "6%",
  },
  input: {
    width: "100%",
    height: 44,
    borderColor: "gray",
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingRight: 40,
  },
  editIcon: {
    position: "absolute",
    right: "6%",
    top: 12,
  },
  submitButton: {
    borderColor: colors,
    borderWidth: 1,
    borderRadius: 10,
    padding: 8,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors,
    width: "100%",
  },
  submitButtonText: {
    color: "#fff",
    fontWeight: "400",
  },
});

export default ProfileScreen;
