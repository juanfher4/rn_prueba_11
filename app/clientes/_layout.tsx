import { Tabs } from "expo-router";
import { StyleSheet } from "react-native";
import { Icon } from "react-native-paper";

export default function _layouts() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: {
          backgroundColor: "brown",
        },
        headerTintColor: "yellow",
        headerTitleStyle: {
          fontSize: 30,
          fontWeight: "bold",
        },
        headerTitleAlign: "center",
        tabBarActiveTintColor: "#F59E0B",
        tabBarInactiveTintColor: "#94A3B8",
        tabBarStyle: {
          backgroundColor: "yellow",
        },
      }}
    >
      <Tabs.Screen
        name="alta"
        options={{
          title: "Alta",
          tabBarIcon: () => (
            <Icon source="account-plus" size={30} color="black" />
          ),
        }}
      />
      <Tabs.Screen
        name="baja"
        options={{
          title: "Baja",
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({});
