import { colors } from "@/constants/Constants";
import { useNavigation, useRouter } from "expo-router";
import { createContext, useEffect, useState } from "react";

export const SellerContext = createContext();

export function SellerContextProvider({ children }) {
  const [createdServices, setCreatedServices] = useState(false);
  const [servicesDetails, setServicesDetails] = useState("");
  const [createdBlogs, setCreatedBlogs] = useState(false);
  const [blogDetails, setBlogDetails] = useState("");
  const [feedback, setFeedback] = useState("");

  return (
    <SellerContext.Provider
      value={{
        servicesDetails,
        setServicesDetails,
        createdServices,
        setCreatedServices,
        createdBlogs,
        setCreatedBlogs,
        blogDetails,
        setBlogDetails,
        feedback,
        setFeedback,
      }}
    >
      {children}
    </SellerContext.Provider>
  );
}
