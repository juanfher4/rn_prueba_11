import { Stack } from "expo-router";
import { StyleSheet } from "react-native";
import { IconButton } from "react-native-paper";

export default function _layout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: "blue",
        },
        headerTintColor: "white",
        headerTitleStyle: {
          fontSize: 30,
          fontWeight: "bold",
        },
        headerTitleAlign: "center",
        headerRight: () => (
          <IconButton icon="dots-vertical" iconColor={"white"} size={30} />
        ),
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: "Pantalla de Inicio",
          headerStyle: {
            backgroundColor: "orange",
          },
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="clientes"
        options={{
          headerShown: false,
        }}
      />
    </Stack>
  );
}

const styles = StyleSheet.create({});
