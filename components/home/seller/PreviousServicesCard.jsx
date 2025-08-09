import React, { useContext, useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Modal,
  TextInput,
  Alert,
  Pressable,
  ToastAndroid,
} from "react-native";
import {
  updateDocumentById,
  uploadImageToFirebase,
} from "../../../utills/functions";
import * as ImagePicker from "expo-image-picker";
import { colors } from "../../../constants/Constants";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { SellerContext } from "../../../hooks/SellerContext";

const PreviousServicesCard = ({ details, onDelete }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedService, setSelectedService] = useState(null);

  const { createdServices, setCreatedServices } = useContext(SellerContext);

  const handleEdit = (item) => {
    setSelectedService(item);
    setModalVisible(true);
  };

  const handleUpdate = async () => {
    // console.log(selectedService);
    const { category, price, title, description } = selectedService;

    let imageUrl = "";
    if (selectedService.imageUrl.match("file:")) {
      imageUrl = await uploadImageToFirebase(selectedService.imageUrl);
    }

    if (
      selectedService.imageUrl.match("https://firebasestorage.googleapis.com")
    ) {
      imageUrl = selectedService.imageUrl;
    }

    await updateDocumentById("services", selectedService.id, {
      category,
      price,
      title,
      imageUrl,
      description,
    });

    setCreatedServices(!createdServices);
    setModalVisible(false);

    ToastAndroid.showWithGravity(
      "Update Successfully",
      ToastAndroid.SHORT,
      ToastAndroid.CENTER
    );
  };

  const pickImage = async () => {
    // Request permission to access photos
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (status !== "granted") {
      Alert.alert(
        "Permission Denied",
        "You need to allow permission to access the photo library."
      );
      return;
    }

    // Launch the image library
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      const selectedAsset = result.assets[0];
      setSelectedService({
        ...selectedService,
        imageUrl: selectedAsset.uri,
      });
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.imageUrl }} style={styles.image} />
      <View style={styles.infoContainer}>
        <View
          style={{
            width: "100%",
            flexDirection: "row",
            justifyContent: "space-between",
          }}
        >
          <Text numberOfLines={1} style={styles.title}>
            {item.title}
          </Text>
          <Text numberOfLines={1} style={styles.category}>
            ({item.category})
          </Text>
        </View>

        <Text numberOfLines={1} style={styles.description}>
          {item.description}
        </Text>

        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginTop: 5,
          }}
        >
          <Text numberOfLines={1} style={styles.price}>
            Rs.{item.price}
          </Text>
          <View style={styles.buttonContainer}>
            <TouchableOpacity onPress={() => handleEdit(item)}>
              <FontAwesome6 name="edit" size={20} color={colors} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => onDelete(item.id)}>
              <MaterialIcons name="delete" size={24} color="red" />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={details}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
      />

      {/* Modal for editing the service */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Edit Service</Text>

            {/* Image Section */}
            <TouchableOpacity onPress={pickImage}>
              <Image
                source={{
                  uri: selectedService?.imageUri
                    ? selectedService?.imageUri
                    : selectedService?.imageUrl,
                }}
                style={styles.modalImage}
              />
              <Text style={styles.modalUploadText}>Change Image</Text>
            </TouchableOpacity>

            {/* Edit Inputs */}
            <TextInput
              style={styles.modalInput}
              placeholder="Title"
              value={selectedService?.title}
              onChangeText={(text) =>
                setSelectedService({ ...selectedService, title: text })
              }
            />

            <TextInput
              style={styles.modalInput}
              placeholder="Price"
              value={selectedService?.price}
              onChangeText={(text) =>
                setSelectedService({ ...selectedService, price: text })
              }
              keyboardType="numeric"
            />

            <TextInput
              style={styles.modalInput}
              placeholder="Category"
              value={selectedService?.category}
              onChangeText={(text) =>
                setSelectedService({ ...selectedService, category: text })
              }
            />
            <TextInput
              style={styles.modalInput}
              placeholder="Description"
              value={selectedService?.description}
              onChangeText={(text) =>
                setSelectedService({ ...selectedService, description: text })
              }
              multiline
              numberOfLines={6}
              textAlignVertical="top"
            />

            <View style={styles.modalButtonContainer}>
              <Pressable
                style={{
                  borderColor: colors,
                  borderWidth: 1,
                  borderRadius: 10,
                  padding: 8,
                  backgroundColor: colors,
                }}
                onPress={handleUpdate}
              >
                <Text
                  style={{
                    color: "#fff",
                    fontWeight: "400",
                    paddingHorizontal: 20,
                    fontSize: 14,
                  }}
                >
                  Update
                </Text>
              </Pressable>

              <Pressable
                style={{
                  borderColor: "red",
                  borderWidth: 1,
                  borderRadius: 10,
                  padding: 8,
                  backgroundColor: "red",
                }}
                onPress={() => setModalVisible(false)}
              >
                <Text
                  style={{
                    color: "#fff",
                    fontWeight: "400",
                    fontSize: 14,
                    paddingHorizontal: 20,
                  }}
                >
                  Cancel
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: "2%",
    paddingHorizontal: "2%",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 15,
    paddingBottom: 5,
    margin: 10,
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  image: {
    width: "100%",
    height: 150,
    borderRadius: 10,
    marginBottom: 10,
  },
  infoContainer: {
    paddingHorizontal: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: "400",
    marginBottom: 5,
    width: "80%",
    textAlign: "left",
  },
  category: {
    fontSize: 12,
    fontWeight: "400",
    marginBottom: 5,
    marginTop: 4,
    width: "26%",
    textAlign: "right",
    paddingRight: "5%",
  },
  description: {
    fontSize: 12,
    fontWeight: "400",
    marginBottom: 5,
  },
  price: {
    fontSize: 16,
    color: "green",
    marginBottom: 15,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 6,
  },
  buttonText: {
    color: "#fff",
    fontSize: 14,
  },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modalContent: {
    width: "90%",
    backgroundColor: "white",
    borderRadius: 10,
    padding: 20,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  modalImage: {
    width: 100,
    height: 100,
    borderRadius: 100,
    alignSelf: "center",
    marginBottom: 10,
  },
  modalUploadText: {
    color: "#007bff",
    textAlign: "center",
    marginBottom: 20,
  },
  modalInput: {
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginBottom: 10,
    width: "100%",
  },
  modalButtonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
});

export default PreviousServicesCard;
