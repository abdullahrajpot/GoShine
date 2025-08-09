// app/feedback.js
import React, { useState, useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  ToastAndroid,
} from "react-native";
import { Rating } from "react-native-ratings";
import { BuyerContext } from "../../hooks/BuyerContext";
import { Context } from "../../hooks/Context";
import { collection, addDoc } from "firebase/firestore";
import { FIRESTORE_DB } from "../../FirebaseConfig";
import { updateDocumentById } from "../../utills/functions";
import Header from "../../components/Header";
import { useNavigation } from "expo-router";

const FeedbackScreen = () => {
  const [feedback, setFeedback] = useState("");
  const [rating, setRating] = useState(0);
  const [loading, setLoading] = useState(false);

  const { buyerId, userFeedbacks, updateDetail, setUpdateDetail } =
    useContext(BuyerContext);
  const { userProfile } = useContext(Context);
  const navigation = useNavigation();

  const calculateNewAverageRating = (avgRating, numberOfRatings, newRating) => {
    const totalRating = avgRating * numberOfRatings;
    const newTotalRating = totalRating + newRating;
    return newTotalRating / (numberOfRatings + 1);
  };

  const handleSubmit = async () => {
    if (feedback.trim() === "") {
      return ToastAndroid.showWithGravity(
        "Feedback is required",
        ToastAndroid.SHORT,
        ToastAndroid.CENTER
      );
    }

    let newAvgRating = 0;
    const sellerFeedbacks = userFeedbacks.filter((item) => item.sellerId === buyerId);

    if (sellerFeedbacks.length === 0) {
      newAvgRating = rating;
    } else {
      const totalRating = sellerFeedbacks.reduce((sum, f) => sum + f.rating, 0);
      const avgRating = totalRating / sellerFeedbacks.length;
      newAvgRating = calculateNewAverageRating(avgRating, sellerFeedbacks.length, rating).toFixed(2);
    }

    try {
      setLoading(true);

      await addDoc(collection(FIRESTORE_DB, "feedbacks"), {
        sellerId: buyerId,
        userName: userProfile.fullName,
        rating: parseFloat(rating),
        feedback,
      });

      await updateDocumentById("profile", buyerId, {
        feedbacks: parseFloat(newAvgRating),
      });

      setFeedback("");
      setRating(0);
      setUpdateDetail(!updateDetail);

      ToastAndroid.showWithGravity("Feedback submitted", ToastAndroid.SHORT, ToastAndroid.CENTER);
      navigation.goBack();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Header title="Give Feedback" onBackPress={() => navigation.goBack()} />
      <View style={styles.container}>
        <Text style={styles.heading}>Your Feedback</Text>

        <Rating
          type="star"
          ratingCount={5}
          imageSize={24}
          startingValue={rating}
          onFinishRating={setRating}
          style={{ marginVertical: 16 }}
        />

        <TextInput
          style={styles.input}
          placeholder="Write your feedback..."
          value={feedback}
          multiline
          onChangeText={setFeedback}
        />

        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
          <Text style={styles.buttonText}>
            {loading ? <ActivityIndicator size="small" color="#fff" /> : "Submit"}
          </Text>
        </TouchableOpacity>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flex: 1,
    backgroundColor: "#fff",
  },
  heading: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },
  input: {
    height: 100,
    borderColor: "#ccc",
    borderWidth: 1,
    padding: 12,
    borderRadius: 6,
    textAlignVertical: "top",
    backgroundColor: "#f9f9f9",
  },
  button: {
    marginTop: 20,
    backgroundColor: "#2e64e5",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});

export default FeedbackScreen;
