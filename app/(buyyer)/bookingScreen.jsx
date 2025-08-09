import React, { useContext, useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  ActivityIndicator,
  TextInput,
  Pressable,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../../constants/Constants";
import { collection, addDoc } from "firebase/firestore";
import { FIRESTORE_DB } from "../../FirebaseConfig";
import { useNavigation } from "expo-router";
import { BuyerContext } from "../../hooks/BuyerContext";
import { Context } from "../../hooks/Context";
import OrderCard from "../../components/OrderCard";
import { RFValue } from "react-native-responsive-fontsize";
import { Rating } from "react-native-ratings";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ToastAndroid } from "react-native";
import { getDocumentById, updateDocumentById } from "../../utills/functions";
import Header from "../../components/Header";
import { sendEmail } from "../../utills/sendEmail";

const BookingScreen = () => {
  const {
    services,
    updateOrders,
    setUpdateOrders,
    buyerId,
    userFeedbacks,
    sellerEmail,
    updateDetail,
    setUpdateDetail,
    servicesId,
  } = useContext(BuyerContext);
  const { userProfile } = useContext(Context);
  const [loading, setLoading] = useState(false);

  const [showModal, setShowModal] = useState(false);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);

  const [feedback, setFeedback] = useState("");
  const [rating, setRating] = useState(0);

  const [date, setDate] = useState(new Date());
  const [show, setShow] = useState(false);
  const [mode, setMode] = useState("date");

  const onChange = (event, selectedDate) => {
    const currentDate = selectedDate || date;
    setShow(false);
    setDate(currentDate);
  };

  const showMode = (currentMode) => {
    setShow(true);
    setMode(currentMode);
  };

  const serviceDetail = services.filter((items) => items.id == servicesId);
  console.log(serviceDetail[0]);
  const [seller, setSeller] = useState({});
  useEffect(() => {
    const getSellerInfo = async () => {
      const sellerProfile = await getDocumentById(
        "profile",
        serviceDetail[0]?.userId
      );
      setSeller(sellerProfile);
    };
    getSellerInfo();
  }, []);

  const navigation = useNavigation();

  const handleBooking = async () => {
    const loginUserId = await AsyncStorage.getItem("userId");

    if (!loginUserId) {
      return null;
    }
    if (!date) {
      return null;
    }
    try {
      setLoading(true);
      await addDoc(collection(FIRESTORE_DB, "orders"), {
        buyerId: loginUserId,
        sellerId: serviceDetail[0].userId,
        serviceId: serviceDetail[0].id,
        name: userProfile.fullName,
        email: userProfile.email,
        phone: userProfile.phone,
        address: userProfile.address,
        title: serviceDetail[0].title,
        price: serviceDetail[0].price,
        imageUrl: serviceDetail[0].imageUrl,
        category: serviceDetail[0].category,
        date: date.toLocaleDateString(),
        time: date.toLocaleTimeString(),
      });

      await sendEmail(
        userProfile.fullName,
        date.toLocaleDateString(),
        date.toLocaleTimeString(),
        sellerEmail,
        serviceDetail[0].title
      );

      setShowModal(true);
      setUpdateOrders(!updateOrders);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setShowModal(false);
    setShowFeedbackModal(true);
  };

  const handleCloseFeedback = () => {
    setShowFeedbackModal(false);
    navigation.navigate("buyerDetail", { screen: "buyerDetail" });
  };

  const calculateNewAverageRating = (avgRating, numberOfRatings, newRating) => {
    // Calculate the current total rating
    const totalRating = avgRating * numberOfRatings;

    // Add the new rating to the total
    const newTotalRating = totalRating + newRating;

    // Calculate the new average rating
    const newAvgRating = newTotalRating / (numberOfRatings + 1);

    return newAvgRating;
  };

  const handleSubmitFeedback = async () => {
    const numberOfRatings = 5;

    if ([feedback].some((items) => items.trim() == "")) {
      return ToastAndroid.showWithGravity(
        "Feedback are required",
        ToastAndroid.SHORT,
        ToastAndroid.CENTER
      );
    }

    const filterFeedbacks = userFeedbacks.filter(
      (item) => item.sellerId === buyerId // seller id
    );
    // console.log("filter", filterFeedbacks);

    let newAvgRating = 0;

    if (filterFeedbacks.length == 0) {
      newAvgRating = rating;
    }

    if (!filterFeedbacks.length == 0) {
      const totalRating = filterFeedbacks.reduce(
        (sum, feedback) => sum + feedback.rating,
        0
      );
      const avgRating = totalRating / filterFeedbacks.length;

      const newavgRating = calculateNewAverageRating(
        avgRating,
        numberOfRatings,
        rating
      );
      newAvgRating = newavgRating.toFixed(2);
    }

    console.log("New Average Rating:", newAvgRating);

    try {
      setLoading(true);
      await addDoc(collection(FIRESTORE_DB, "feedbacks"), {
        sellerId: buyerId,
        userName: userProfile.fullName,
        rating: parseFloat(rating),
        feedback: feedback,
      });

      // seller id
      await updateDocumentById("profile", buyerId, {
        feedbacks: parseFloat(newAvgRating),
      });

      ToastAndroid.showWithGravity(
        "Feedback Successfully",
        ToastAndroid.SHORT,
        ToastAndroid.CENTER
      );

      setRating(0);
      setFeedback("");
      setUpdateDetail(!updateDetail);

      navigation.navigate("buyerDetail", { screen: "buyerDetail" });
    } catch (error) {
      console.log(error);
    } finally {
      setShowFeedbackModal(false);
      setLoading(false);
    }
  };

  return (
    <>
      <Header
        title="Booking Details"
        onBackPress={() =>
          navigation.navigate("buyerDetail", { screen: "buyerDetail" })
        }
      />

      <View style={styles.container}>
        {userProfile && (
          <View style={{ paddingHorizontal: "2%" }}>
            <View style={styles.infoRow}>
              <Text style={styles.label}>Name</Text>
              <Text style={styles.textField}>{userProfile.fullName}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.label}>Email</Text>
              <Text style={styles.textField}>{userProfile.email}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.label}>Phone</Text>
              <Text style={styles.textField}>{userProfile.phone}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.label}>Address</Text>
              <Text style={styles.textField}>
                {userProfile?.address || "?"}
              </Text>
            </View>
          </View>
        )}

        <View>{serviceDetail && <OrderCard orders={serviceDetail} />}</View>

        {/* Date Picker */}
        <View style={styles.pickerContainer}>
          <View
            style={{
              flexDirection: "row",
              alignContent: "center",
              justifyContent: "space-between",
              paddingHorizontal: "2%",
            }}
          >
            <TouchableOpacity
              style={styles.dateButton}
              onPress={() => showMode("date")}
            >
              <Text style={{ color: "#fff" }}>Select Date</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.dateButton}
              onPress={() => showMode("time")}
            >
              <Text style={{ color: "#fff" }}>Select Time</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.selectedDate}>
            <Text style={{ fontWeight: "bold" }}>Selected: </Text>
            {date.toLocaleString()}
          </Text>
        </View>

        {show && (
          <DateTimePicker
            value={date}
            mode={mode}
            is24Hour={true}
            display="default"
            onChange={onChange}
          />
        )}

        <TouchableOpacity style={styles.bookNowButton} onPress={handleBooking}>
          <Text style={styles.bookNowButtonText}>
            {loading ? (
              <ActivityIndicator size="small" color="#ffffff" />
            ) : (
              "Book Now"
            )}
          </Text>
        </TouchableOpacity>

        {/* Modal */}
        <Modal
          transparent={true}
          visible={showModal}
          animationType="fade"
          onRequestClose={() => setShowModal(false)}
        >
          <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
              {/* Green checkmark at the top */}
              <Ionicons
                name="checkmark-circle"
                size={80}
                color="green"
                style={styles.modalIcon}
              />

              <Text style={styles.modalText}>Booked Successfully!</Text>

              <View style={{ flexDirection: "row", gap: 10 }}>
                <Text
                  style={{
                    fontSize: 24,
                    fontWeight: "bold",
                    textAlign: "center",
                    color: "black",
                  }}
                >
                  {serviceDetail[0]?.title || "Service"}
                </Text>
              </View>
              <View
                style={{
                  width: "80%",
                  alignItems: "flex-start",
                  marginTop: 10,
                }}
              >
                <Text style={{ fontSize: 18 }}>From:</Text>
                <Text style={{ fontSize: 16 }}>{userProfile?.fullName}</Text>
              </View>
              <View
                style={{
                  width: "80%",
                  alignItems: "flex-start",
                  marginTop: 10,
                }}
              >
                <Text style={{ fontSize: 18 }}>To:</Text>
                <Text style={{ fontSize: 16 }}>{seller?.fullName}</Text>
              </View>
              <View
                style={{
                  width: "80%",
                  alignItems: "flex-start",
                  marginTop: 10,
                }}
              >
                <Text style={{ fontSize: 18 }}>Date:</Text>
                <Text style={{ fontSize: 16 }}>
                  {date?.toLocaleDateString()}
                </Text>
              </View>
              <View
                style={{
                  width: "80%",
                  alignItems: "flex-start",
                  marginTop: 10,
                }}
              >
                <Text style={{ fontSize: 18 }}>Time:</Text>
                <Text style={{ fontSize: 16 }}>
                  {date.toLocaleTimeString()}
                </Text>
              </View>

              {/* Close button */}
              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => handleClose()}
              >
                <Text style={{ color: "white", fontSize: 16 }}>Close</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>

        {/* feedback Modal */}
        {/* <Modal
          transparent={true}
          visible={showFeedbackModal}
          animationType="fade"
          onRequestClose={() => setShowModal(false)}
        >
          <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
              <Text style={styles.modalText}>Feedback</Text>
              <View style={styles.ratingWrapper}>
                <Rating
                  type="star"
                  ratingCount={5}
                  imageSize={15}
                  startingValue={rating}
                  readonly={false}
                  onFinishRating={(rating) => setRating(rating)}
                />
                <View style={styles.ratingTextArea}>
                  <Text style={styles.ratingText("400")}>Up to </Text>
                  <Text style={styles.ratingText("600")}>5 Reviews</Text>
                </View>
              </View>
              <TextInput
                style={styles.textArea}
                placeholder="Write your feedback here..."
                multiline={true}
                numberOfLines={4}
                textAlignVertical="top"
                onChangeText={(text) => setFeedback(text)}
                value={feedback}
              />
              <View
                style={{
                  width: "100%",
                  paddingTop: 20,
                  flexDirection: "row-reverse",
                  gap: 10,
                }}
              >
                <TouchableOpacity
                  style={{
                    borderWidth: 2,
                    borderColor: colors,
                    borderRadius: 6,
                    padding: 4,
                    backgroundColor: colors,
                    width: "25%",
                  }}
                  onPress={() => handleSubmitFeedback()}
                >
                  <Text style={{ color: "#fff", textAlign: "center" }}>
                    {loading ? (
                      <ActivityIndicator size="small" color="#ffffff" />
                    ) : (
                      "Submit"
                    )}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={{
                    borderWidth: 2,
                    borderColor: colors,
                    borderRadius: 6,
                    padding: 4,
                    paddingHorizontal: 10,
                    backgroundColor: colors,
                  }}
                  onPress={() => handleCloseFeedback()}
                >
                  <Text style={{ color: "#fff", textAlign: "center" }}>
                    Close
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal> */}
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: "5%",
    backgroundColor: "#fff",
    flexGrow: 1,
    paddingTop: "8%",
  },
  infoRow: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  textField: {
    fontSize: 16,
    marginBottom: 10,
  },
  label: {
    fontWeight: "600",
  },
  // dateButton: {
  //   backgroundColor: "#f0f0f0",
  //   padding: 12,
  //   borderRadius: 8,
  //   marginBottom: 20,
  // },
  dateText: {
    fontSize: 16,
  },
  bookNowButton: {
    backgroundColor: colors,
    padding: 10,
    borderRadius: 8,
    position: "absolute",
    bottom: 20,
    width: "100%",
    marginLeft: "6%",
  },
  bookNowButtonText: {
    color: "#fff",
    textAlign: "center",
    fontSize: 14,
    fontWeight: "400",
  },
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
    paddingHorizontal: 10,
    backgroundColor: colors,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 2,
    paddingTop: "13%",
  },
  titlea: {
    flex: 1,
    textAlign: "center",
    fontSize: 18,
    fontWeight: "bold",
    color: "#ffffff",
  },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modalContent: {
    width: "85%",
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 10,
    alignItems: "center",
  },
  modalText: {
    fontSize: 22,
    marginBottom: 20,
    color: colors,
    // borderColor:"#000",
    // borderBottomWidth:1
  },
  ratingWrapper: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    marginTop: 1,
    marginBottom: 16,
  },
  ratingTextArea: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 9,
  },
  ratingText: () => ({
    fontSize: RFValue(8),
    color: colors,
    fontWeight: "600",
  }),
  textArea: {
    height: 100,
    borderColor: "#ccc",
    borderWidth: 1,
    padding: 10,
    borderRadius: 5,
    marginTop: 10,
    fontSize: 12,
    backgroundColor: "#f9f9f9",
    width: "100%",
  },
  pickerContainer: {
    marginTop: 20,
    gap: 6,
  },
  selectedDate: {
    marginTop: 10,
    fontSize: 16,
    marginBottom: 10,
    color: "#333",
    paddingHorizontal: "2%",
  },
  dateButton: {
    borderWidth: 1,
    borderColor: colors,
    backgroundColor: colors,
    padding: 6,
    paddingHorizontal: "10%",
    borderRadius: 8,
  },
  closeButton: {
    backgroundColor: colors,
    paddingHorizontal: 20,
    paddingVertical: 7,
    borderRadius: 5,
    marginTop: 15,
  },
});

export default BookingScreen;
