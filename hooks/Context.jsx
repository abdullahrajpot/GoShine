import { colors } from "@/constants/Constants";
import { useNavigation, useRouter } from "expo-router";
import { createContext, useEffect, useState } from "react";
import * as Font from "expo-font";

export const Context = createContext();

const ServiceCardData = [
  {
    id: "1",
    userId: "1",
    image: "https://via.placeholder.com/150",
    title: "Item 1",
    price: "$10",
  },
  {
    id: "2",
    userId: "1",
    image: "https://via.placeholder.com/150",
    title: "Item 2",
    price: "$20",
  },
  {
    id: "3",
    userId: "2",
    image: "https://via.placeholder.com/150",
    title: "Item 1",
    price: "$10",
  },
  {
    id: "4",
    userId: "2",
    image: "https://via.placeholder.com/150",
    title: "Item 2",
    price: "$20",
  },
];

const UserServicesDetail = [
  {
    id: "1",
    userId: "1",
    image: "https://via.placeholder.com/150",
    title: "Services Item 1",
    price: "$10",
    categary: "categary",
  },
  {
    id: "2",
    userId: "1",
    image: "https://via.placeholder.com/150",
    title: "Services Item 2",
    price: "$20",
    categary: "categary",
  },
  {
    id: "3",
    userId: "1",
    image: "https://via.placeholder.com/150",
    title: "Services Item 3",
    price: "$10",
    categary: "categary",
  },
  {
    id: "4",
    userId: "1",
    image: "https://via.placeholder.com/150",
    title: "Services Item 4",
    price: "$20",
    categary: "categary",
  },
];

export function ContextProvider({ children }) {
  const [user, setUser] = useState(null);
  const [userRole, setUserRole] = useState("");
  const [userProfile, setUserProfile] = useState("");
  const [loginUserId, setLoginUserId] = useState("");

  const router = useRouter();

  useEffect(() => {
    if (user === "SELLER") {
      return router.replace("/(seller)");
    } else if (user === "BUYYER") {
      return router.replace("/(buyyer)");
    } else if (user === null) return;
    else {
      return router.replace("/welcome");
    }
  }, [user]);

  return (
    <Context.Provider
      value={{
        colors,
        user,
        setUser,
        userRole,
        setUserRole,
        ServiceCardData,
        UserServicesDetail,
        userProfile,
        setUserProfile,
        loginUserId,
        setLoginUserId,
      }}
    >
      {children}
    </Context.Provider>
  );
}
