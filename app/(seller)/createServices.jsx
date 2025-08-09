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
import { colors } from "../../constants/Constants";
import { useNavigation } from "expo-router";
import { SellerContext } from "../../hooks/SellerContext";
import Header from "../../components/Header";
import { FIRESTORE_DB, FIREBASE_STORAGE } from "../../FirebaseConfig";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { collection, addDoc } from "firebase/firestore";
import AsyncStorage from "@react-native-async-storage/async-storage";

const { width } = Dimensions.get("window");

const createServices = () => {
  const [serviceDetail, setServiceDetail] = useState({
    imageUri: "",
    title: "",
    price: "",
    category: "",
    description: "",
  });
  const [loading, setLoading] = useState(false);
  const { createdServices, setCreatedServices } = useContext(SellerContext);

  const navigation = useNavigation();

  const handleInputChange = (name, value) => {
    setServiceDetail({ ...serviceDetail, [name]: value });
  };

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
      setServiceDetail({ ...serviceDetail, imageUri: selectedAsset.uri });
    }
  };

  const uploadImageToFirebase = async (uri) => {
    const response = await fetch(uri);
    const blob = await response.blob();
    const filename = uri.substring(uri.lastIndexOf("/") + 1);

    const storageRef = ref(FIREBASE_STORAGE, `serviceImages/${filename}`);
    await uploadBytes(storageRef, blob);
    const downloadURL = await getDownloadURL(storageRef);
    return downloadURL;
  };

  const handleSubmit = async () => {
    const { imageUri, title, price, category, description } = serviceDetail;
    if (
      [imageUri, title, price, category, description].some(
        (items) => items.trim() == ""
      )
    ) {
      return ToastAndroid.showWithGravity(
        "All fields are require",
        ToastAndroid.SHORT,
        ToastAndroid.CENTER
      );
    }
    const nameRegex = /[a-zA-Z]+/;
    if (!nameRegex.test(title)) {
      return ToastAndroid.showWithGravity(
        "Title must contain at least one English word",
        ToastAndroid.SHORT,
        ToastAndroid.CENTER
      );
    }
    if (!nameRegex.test(category)) {
      return ToastAndroid.showWithGravity(
        "Category must contain at least one English word",
        ToastAndroid.SHORT,
        ToastAndroid.CENTER
      );
    }
    // Ensure price is only numbers
    const priceRegex = /^\d+$/;
    if (!priceRegex.test(price)) {
      return ToastAndroid.showWithGravity(
        "Price must be a number",
        ToastAndroid.SHORT,
        ToastAndroid.CENTER
      );
    }

    setLoading(true);
    try {
      let imageUrl = "";
      if (serviceDetail.imageUri) {
        imageUrl = await uploadImageToFirebase(serviceDetail.imageUri);
      }

      const userId = await AsyncStorage.getItem("userId");
      if (!userId) {
        return Alert.alert("Error", "Something wrong, login again");
      }

      await addDoc(collection(FIRESTORE_DB, "services"), {
        userId: userId,
        title: serviceDetail.title,
        description: serviceDetail.description,
        price: serviceDetail.price,
        category: serviceDetail.category,
        imageUrl: imageUrl,
      });
      setCreatedServices(!createdServices);
      setServiceDetail({
        imageUri: "",
        title: "",
        price: "",
        category: "",
        description: "",
      });
      ToastAndroid.showWithGravity(
        "Create Successfully",
        ToastAndroid.SHORT,
        ToastAndroid.CENTER
      );
    } catch (error) {
      console.error("Error uploading service:", error);
      Alert.alert("Error", "An error occurred while creating the service.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Header
        title="Create Services"
        onBackPress={() => navigation.navigate("index", { screen: "index" })}
      />
      <ScrollView keyboardShouldPersistTaps="handled">
        <View style={styles.container}>
          <TouchableOpacity
            style={{
              justifyContent: "center",
              alignItems: "center",
              alignContent: "center",
            }}
            onPress={handleImageUpload}
          >
            <Image
              source={
                serviceDetail.imageUri
                  ? {
                      uri: serviceDetail.imageUri,
                    }
                  : require("../../assets/images/upload_image.png")
              }
              style={styles.image}
            />
            <Text style={styles.uploadText}>Upload Image</Text>
          </TouchableOpacity>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Title</Text>
            <TextInput
              value={serviceDetail.title}
              onChangeText={(value) => handleInputChange("title", value)}
              style={styles.input}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Category</Text>
            <TextInput
              value={serviceDetail.category}
              onChangeText={(value) => handleInputChange("category", value)}
              style={styles.input}
            />
          </View>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Price</Text>
            <TextInput
              value={serviceDetail.price}
              onChangeText={(value) => handleInputChange("price", value)}
              style={styles.input}
              keyboardType="numeric"
            />
          </View>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Description</Text>
            <TextInput
              value={serviceDetail.description}
              onChangeText={(value) => handleInputChange("description", value)}
              style={styles.textArea}
              multiline={true}
              numberOfLines={4}
              textAlignVertical="top"
            />
          </View>

          <TouchableOpacity
            style={{
              marginTop: "1%",
              borderColor: colors,
              borderWidth: 1,
              borderRadius: 10,
              padding: 10,
              justifyContent: "center",
              alignItems: "center",
              backgroundColor: colors,
            }}
            onPress={handleSubmit}
          >
            <Text style={{ color: "#fff" }}>
              {loading ? "Creating..." : "Create New Service"}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // alignItems: "center",
    padding: 20,
    backgroundColor: "#f5f5f5",
    paddingTop: "10%",
  },
  image: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 10,
    backgroundColor: "#fff",
  },
  uploadText: {
    color: "#000000",
    marginBottom: 20,
    marginHorizontal: 4,
    fontWeight: "500",
  },
  inputContainer: {
    width: "100%",
    marginBottom: 10,
  },
  label: {
    margin: 2,
    fontWeight: "500",
  },
  input: {
    // width: width * 0.88,
    height: 44,
    borderColor: "gray",
    borderWidth: 1,
    borderRadius: 10,
    marginBottom: 10,
    paddingHorizontal: 10,
  },
  textArea: {
    height: 100,
    borderColor: "gray",
    borderWidth: 1,
    padding: 10,
    borderRadius: 10,
    fontSize: 16,
    marginBottom: 10,
  },
});

export default createServices;
