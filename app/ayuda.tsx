import { Stack, useRouter } from "expo-router";
import { StyleSheet, View } from "react-native";
import { Button, IconButton, Text } from "react-native-paper";

export default function ayuda() {
  const router = useRouter();
  function llamarServicioTecnico() {
    console.log("Llamando al servicio técnico");
  }
  return (
    <>
      <Stack.Screen
        options={{
          headerRight: () => (
            <IconButton
              icon={"headset"}
              iconColor="white"
              onPress={llamarServicioTecnico}
            />
          ),
        }}
      />
      <View
        style={{
          flex: 1,
          gap: 12,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text variant="headlineMedium">Ayuda</Text>
        <Button mode="contained" onPress={() => router.back()}>
          Volver atrás
        </Button>
      </View>
    </>
  );
}

const styles = StyleSheet.create({});
