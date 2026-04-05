import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import LoginScreen from "./screens/LoginScreen";
import RegisterScreen from "./screens/RegisterScreen";
import HomeScreen from "./screens/HomeScreen";
import CreatePostScreen from "./screens/CreatePostScreen";
import PostDetailScreen from "./screens/PostDetailScreen";
import ProfileScreen from "./screens/ProfileScreen";

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabs({ route }) {
  const userEmail = route.params?.userEmail || "";
  const userName = route.params?.userName || "";

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "#ffffff",
          borderTopColor: "#000000",
          borderTopWidth: 1,
        },
        tabBarActiveTintColor: "#000000",
        tabBarInactiveTintColor: "#888888",
        tabBarIconStyle: { display: "none" },
        tabBarLabelStyle: {
          fontSize: 14,
          fontWeight: "bold",
          marginBottom: 15,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        initialParams={{ userEmail, userName }}
        options={{ tabBarLabel: " HOME " }}
      />
      <Tab.Screen
        name="CreatePost"
        component={CreatePostScreen}
        initialParams={{ userEmail, userName }}
        options={{ tabBarLabel: " POST " }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        initialParams={{ userEmail, userName }}
        options={{ tabBarLabel: " ME " }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen name="MainTabs" component={MainTabs} />
        <Stack.Screen
          name="PostDetail"
          component={PostDetailScreen}
          options={{
            headerShown: true,
            headerTitle: "Detail",
            headerStyle: { backgroundColor: "#ffffff" },
            headerTintColor: "#000000",
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
