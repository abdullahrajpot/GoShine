import {
  collection,
  doc,
  getDocs,
  getDoc,
  deleteDoc,
  updateDoc,
} from "firebase/firestore";
import { FIRESTORE_DB, FIREBASE_STORAGE } from "../FirebaseConfig";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

const getDocumentById = async (collectionName, documentId) => {
  try {
    // Reference the specific document in the collection
    const docRef = doc(FIRESTORE_DB, collectionName, documentId);
    // Get the document
    const docSnapshot = await getDoc(docRef);

    // Check if the document exists
    if (docSnapshot.exists()) {
      // Return document data
      const documentData = docSnapshot.data();
      // console.log('Document data:', documentData);
      return documentData;
    } else {
      console.log("No such document!");
      return null;
    }
  } catch (error) {
    console.error("Error fetching document:", error);
  }
};

const getDocumentData = async (collectionName) => {
  try {
    const servicesCollectionRef = collection(FIRESTORE_DB, collectionName);

    // Fetch all documents in the collection
    const querySnapshot = await getDocs(servicesCollectionRef);

    const services = [];

    querySnapshot.forEach((doc) => {
      services.push({ id: doc.id, ...doc.data() });
    });

    return services;
  } catch (error) {
    console.error("Error fetching document:", error);
  }
};

const deleteDocumentById = async (collectionName, documentId) => {
  try {
    // Reference the specific document by its ID
    const deleteDocRef = doc(FIRESTORE_DB, collectionName, documentId);

    // Delete the document
    await deleteDoc(deleteDocRef);

    console.log(`Service with ID: ${documentId} has been deleted`);
  } catch (error) {
    console.error("Error deleting service:", error);
  }
};

const updateDocumentById = async (collectionName, documentId, updatedData) => {
  try {
    // Reference the specific document by its ID
    const updateDocRef = doc(FIRESTORE_DB, collectionName, documentId);

    // Update the document with the provided data
    await updateDoc(updateDocRef, updatedData);

    console.log(`Service with ID: ${documentId} has been updated`);
  } catch (error) {
    console.error("Error updating service:", error);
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

export {
  getDocumentById,
  getDocumentData,
  deleteDocumentById,
  updateDocumentById,
  uploadImageToFirebase,
};
