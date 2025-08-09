import { createContext, useEffect, useState } from "react";

export const BuyerContext = createContext();

export function BuyerContextProvider({ children }) {
  const [userProfile, setUserProfile] = useState("");
  const [services, setServices] = useState("");
  const [blogs, setBlogs] = useState("");
  const [buyerId, setBuyerId] = useState("");
  const [updateOrders, setUpdateOrders] = useState(false);
  const [userFeedbacks, setUserFeedbcks] = useState("");
  const [sellerEmail, setSellerEmail] = useState("");
  const [updateDetail, setUpdateDetail] = useState(false);
  const [servicesId, setServicesId] = useState("");

  return (
    <BuyerContext.Provider
      value={{
        services,
        setServices,
        userProfile,
        setUserProfile,
        buyerId,
        setBuyerId,
        updateOrders,
        setUpdateOrders,
        blogs,
        setBlogs,
        userFeedbacks,
        setUserFeedbcks,
        sellerEmail,
        setSellerEmail,
        updateDetail,
        setUpdateDetail,
        servicesId,
        setServicesId,
      }}
    >
      {children}
    </BuyerContext.Provider>
  );
}
