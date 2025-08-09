import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  FlatList,
  Alert,
  ActivityIndicator,
  Modal,
  Pressable,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import { updateDocumentById } from "../../../utills/functions"; // ✅ your Firebase update function

const ServicesBookedCard = ({ details }) => {
  const [updatingId, setUpdatingId] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState(null);

  const handleStatusChange = async (itemId, newStatus) => {
    setUpdatingId(itemId);
    try {
      await updateDocumentById("orders", itemId, {
        status: newStatus,
      });
      Alert.alert("Success", "Order status updated");
    } catch (error) {
      Alert.alert("Error", "Failed to update status");
      console.error(error);
    } finally {
      setUpdatingId(null);
    }
  };

  const confirmCancel = async () => {
    if (selectedOrderId) {
      await handleStatusChange(selectedOrderId, "Cancelled");
      setModalVisible(false);
    }
  };
  

 const renderServiceItem = ({ item }) => (
  <View style={styles.card}>
    <Image source={{ uri: item.imageUrl }} style={styles.image} />
    <View style={styles.infoContainer}>
      <View style={styles.rowSpaceBetween}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.category}>{item.category}</Text>
      </View>
      <Text style={styles.price}>Price: {item.price}</Text>
      <Text style={styles.name}>Name: {item.name}</Text>
      <Text style={styles.email}>Email: {item.email}</Text>
      <Text style={styles.phone}>Phone: {item.phone}</Text>
      <View style={styles.rowSpaceBetween}>
        <Text style={styles.name}>{item?.date}</Text>
        <Text style={styles.name}>{item?.time}</Text>
      </View>

      {/* Disable Picker if Completed or Cancelled */}
      {(item.status === "Completed" || item.status === "Cancelled") ? (
        <View
          style={{
            padding: 10,
            backgroundColor:
              item.status === "Completed" ? "#e0ffe0" : "#ffe0e0",
            borderRadius: 8,
            marginTop: 6,
          }}
        >
          <Text
            style={{
              color: item.status === "Completed" ? "green" : "red",
              fontWeight: "bold",
            }}
          >
            Status: {item.status}
          </Text>
        </View>
      ) : (
        <Picker
          enabled={updatingId !== item.id}
          selectedValue={item.status || "Pending"}
          onValueChange={(value) => {
            if (value === "Cancelled") {
              setSelectedOrderId(item.id);
              setModalVisible(true); // show modal before cancelling
            } else {
              handleStatusChange(item.id, value);
            }
          }}
          style={{
            backgroundColor: "#f0f0f0",
            borderRadius: 8,
          }}
        >
          <Picker.Item label="Pending" value="Pending" />
          <Picker.Item label="In Progress" value="In Progress" />
          <Picker.Item label="Completed" value="Completed" />
          <Picker.Item label="Cancelled" value="Cancelled" />
        </Picker>
      )}
    </View>
  </View>
);

// confirmCancel updates to Cancelled & disables it on refresh


  return (
    <>
      <FlatList
        data={details}
        keyExtractor={(item, index) => item.id || index.toString()}
        renderItem={renderServiceItem}
        contentContainerStyle={styles.listContainer}
      />

      {/* Confirmation Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalView}>
          <Text style={styles.modalText}>Are you sure you want to cancel this order?</Text>
          <View style={styles.buttonContainer}>
            <Pressable
              style={[styles.button, styles.buttonConfirm]}
              onPress={confirmCancel}
            >
              <Text style={styles.textStyle}>Yes</Text>
            </Pressable>
            <Pressable
              style={[styles.button, styles.buttonCancel]}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.textStyle}>No</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  listContainer: {
    paddingBottom: 20,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 15,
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
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
  },
  price: {
    fontSize: 16,
    color: "#888",
    marginBottom: 5,
  },
  name: {
    fontSize: 14,
    color: "#555",
    marginBottom: 5,
  },
  category: {
    fontSize: 12,
    color: "#555",
    marginBottom: 2,
  },
  email: {
    fontSize: 14,
    color: "#555",
    marginBottom: 5,
  },
  phone: {
    fontSize: 14,
    color: "#555",
    marginBottom: 5,
  },
  rowSpaceBetween: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  modalView: {
    margin: 20,
    backgroundColor: "white",
    borderRadius: 20,
    padding: 35,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },
  button: {
    borderRadius: 10,
    padding: 10,
    elevation: 2,
    margin: 5,
    width: "45%",
  },
  buttonConfirm: {
    backgroundColor: "#2196F3",
  },
  buttonCancel: {
    backgroundColor: "#f44336",
  },
  textStyle: {
    color: "white",
    textAlign: "center",
  },
  modalText: {
    marginBottom: 15,
    textAlign: "center",
  },
});

export default ServicesBookedCard;
