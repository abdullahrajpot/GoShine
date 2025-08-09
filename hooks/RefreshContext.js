import { createContext, useState } from "react";
import { getDocumentData } from "../utills/functions";

export const RefreshContext = createContext();

export const RefreshProvider = ({ children }) => {
  const [refreshing, setRefreshing] = useState(false);
  const [refreshedData, setRefreshedData] = useState({});

  const refreshAllData = async () => {
    try {
      setRefreshing(true);

      const usersData = await getDocumentData("users");
      const ordersData = await getDocumentData("orders");
      const servicesData = await getDocumentData("services");

      // ✅ ensure new object reference (forces rerender in all screens)
      setRefreshedData({
        users: [...usersData],
        orders: [...ordersData],
        services: [...servicesData],
      });

    } catch (error) {
      console.error("Error refreshing data:", error);
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <RefreshContext.Provider value={{ refreshing, refreshAllData, refreshedData }}>
      {children}
    </RefreshContext.Provider>
  );
};
