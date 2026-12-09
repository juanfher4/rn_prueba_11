import { useRouter } from "expo-router";
import { StyleSheet, View } from "react-native";
import { Button, Text } from "react-native-paper";

export default function index() {
  const router = useRouter();
  return (
    <View
      style={{
        flex: 1,
        gap: 12,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text variant="headlineMedium">Inicio</Text>
      <Button mode="contained" onPress={() => router.push("/ayuda")}>
        Ir a la pantalla AYUDA
      </Button>
      <Button mode="contained" onPress={() => router.push("/clientes")}>
        Ir a la pantalla CLIENTES
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({});
