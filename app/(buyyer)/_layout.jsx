import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Drawer } from "expo-router/drawer";
import { StatusBar } from "expo-status-bar";
import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";
import {
  DrawerContentScrollView,
  DrawerItemList,
} from "@react-navigation/drawer";
import { colors } from "../../constants/Constants";
import { BuyerContextProvider } from "../../hooks/BuyerContext";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Context } from "../../hooks/Context";
import { useRouter } from "expo-router";
import Entypo from "@expo/vector-icons/Entypo";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useContext } from "react";

export default function RootLayout() {
  return (
    <BuyerContextProvider>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <StatusBar backgroundColor={colors} style="light" />
        <Drawer
          screenOptions={{
            drawerStyle: {
              width: "60%",
              backgroundColor: "#ffffff",
              borderCurve: 2,
            },
          }}
          drawerContent={(props) => <CustomDrawerContent {...props} />}
        >
          <Drawer.Screen
            name="index"
            options={{
              headerShown: false,
              drawerLabel: "Go Shine ",
              // headerTitle: "Shine Hub",
              drawerLabelStyle: {
                color: colors,
                fontSize: 16,
              },
              drawerIcon: ({ color, size }) => (
                <Entypo name="home" size={24} color={colors} />
              ),
            }}
          />
          <Drawer.Screen
            name="profileScreen"
            options={{
              headerShown: false,
              drawerLabel: "Profile",
              drawerLabelStyle: {
                color: colors,
                fontSize: 16,
              },
              drawerIcon: ({ color, size }) => (
                <FontAwesome5 name="user-edit" size={20} color={colors} />
              ),
            }}
          />
          <Drawer.Screen
            name="blogs"
            options={{
              headerShown: false,
              drawerLabel: "Blogs",
              drawerLabelStyle: {
                color: colors,
                fontSize: 16,
              },
              drawerIcon: ({ color, size }) => (
                <MaterialIcons name="article" size={24} color={colors} />
              ),
            }}
          />
          <Drawer.Screen
            name="myOrdersScreen"
            options={{
              headerShown: false,
              drawerLabel: "My Orders",
              drawerLabelStyle: {
                color: colors,
                fontSize: 16,
              },
              drawerIcon: ({ color, size }) => (
                <MaterialCommunityIcons
                  name="cart-variant"
                  size={24}
                  color={colors}
                />
              ),
            }}
          />
          <Drawer.Screen
            name="buyerDetail"
            options={{
              headerShown: false,
              drawerItemStyle: { display: "none" },
            }}
          />
          <Drawer.Screen
            name="services"
            options={{
              headerShown: false,
              drawerItemStyle: { display: "none" },
            }}
          />
          <Drawer.Screen
            name="bookingScreen"
            options={{
              headerShown: false,
              drawerItemStyle: { display: "none" },
            }}
          />
          <Drawer.Screen
            name="blog/[detail]"
            options={{
              headerShown: false,
              drawerItemStyle: { display: "none" },
            }}
          />
          <Drawer.Screen
            name="servicesDetail"
            options={{
              headerShown: false,
              drawerItemStyle: { display: "none" },
            }}
          />
          <Drawer.Screen
  name="feedback"
  options={{
    headerShown: false,
    drawerItemStyle: { display: "none" }, // hides it from drawer
  }}
/>

        </Drawer>
      </GestureHandlerRootView>
    </BuyerContextProvider>
  );
}

// Custom Drawer Content with Logout button at the bottom
const CustomDrawerContent = (props) => {
  const router = useRouter();
  const { userProfile } = useContext(Context);

  const handleLogout = async () => {
    await AsyncStorage.removeItem("userId");
    router.replace("/loginscreen");
    console.log("User logged out");
  };

  return (
    <View style={{ flex: 1 }}>
      <View style={styles.imageContainer}>
        <Image
          source={
            userProfile.image_url
              ? {
                  uri: userProfile?.image_url,
                }
              : require("../../assets/images/user.png")
          }
          style={styles.image}
        />
        <Text style={styles.nameText}>{userProfile?.fullName || "user"}</Text>
      </View>
      {/* /////////////// */}
      <DrawerContentScrollView {...props}>
        <DrawerItemList {...props} />
      </DrawerContentScrollView>

      {/* Logout button at the bottom */}
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  logoutButton: {
    backgroundColor: colors,
    padding: 8,
    marginHorizontal: "8%",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: "18%",
  },
  logoutText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "400",
  },
  image: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 2,
    backgroundColor: "#ddd",
    marginTop: "20%",
  },
  imageContainer: {
    borderWidth: 1,
    backgroundColor: colors,
    padding: "12%",
    justifyContent: "center",
    alignContent: "center",
    alignItems: "center",
    borderBottomRightRadius: 20,
    borderBottomLeftRadius: 20,
  },
  nameText: { color: "#ffff", fontWeight: "400", paddingTop: "6%" },
});
