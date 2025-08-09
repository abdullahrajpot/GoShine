import { SellerContextProvider } from "../../hooks/SellerContext";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Drawer } from "expo-router/drawer";
import { StatusBar } from "expo-status-bar";
import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import Entypo from "@expo/vector-icons/Entypo";
import {
  DrawerContentScrollView,
  DrawerItemList,
} from "@react-navigation/drawer";
import { colors } from "../../constants/Constants";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { Context } from "../../hooks/Context";
import { useContext } from "react";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";

export default function RootLayout() {
  return (
    <SellerContextProvider>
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
          drawerContent={(props) => <CustomDrawerContent {...props} />} // Use custom drawer content here
        >
          <Drawer.Screen
            name="index"
            options={{
              headerShown: false,
              drawerLabel: "GoShine",
              drawerLabelStyle: {
                color: colors,
                fontSize: 16,
              },
              drawerIcon: () => <Entypo name="home" size={24} color={colors} />,
            }}
          />
          <Drawer.Screen
            name="profilescreen"
            options={{
              headerShown: false,
              drawerLabel: "Profile",
              drawerLabelStyle: {
                color: colors,
                fontSize: 16,
              },
              drawerIcon: () => (
                <FontAwesome5 name="user-edit" size={24} color={colors} />
              ),
            }}
          />
          <Drawer.Screen
            name="blogs"
            options={{
              headerShown: false,
              drawerLabel: "My Blogs",
              drawerLabelStyle: {
                color: colors,
                fontSize: 16,
              },
              drawerIcon: () => (
                <MaterialIcons name="article" size={24} color={colors} />
              ),
            }}
          />
          <Drawer.Screen
            name="feedbacks"
            options={{
              headerShown: false,
              drawerLabel: "Feedbacks",
              drawerLabelStyle: {
                color: colors,
                fontSize: 16,
              },
              drawerIcon: () => (
                <MaterialIcons name="feedback" size={24} color={colors} />
              ),
            }}
          />
          <Drawer.Screen
            name="createBlogs"
            options={{
              headerShown: false,
              drawerItemStyle: { display: "none" },
            }}
          />
          <Drawer.Screen
            name="createServices"
            options={{
              headerShown: false,
              drawerItemStyle: { display: "none" },
            }}
          />
          <Drawer.Screen
            name="bookingDetail"
            options={{
              headerShown: false,
              drawerItemStyle: { display: "none" },
            }}
          />
          <Drawer.Screen
            name="myServices"
            options={{
              headerShown: false,
              drawerItemStyle: { display: "none" },
            }}
          />
        </Drawer>
      </GestureHandlerRootView>
    </SellerContextProvider>
  );
}

// Custom Drawer Content with Logout button at the bottom
const CustomDrawerContent = (props) => {
  const router = useRouter();
  const { userProfile, setUserProfile } = useContext(Context);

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
