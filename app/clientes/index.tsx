import { useRouter } from "expo-router";
import { StyleSheet, View } from "react-native";
import { Button, Text } from "react-native-paper";

export default function indexClientes() {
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
      <Text variant="headlineMedium">Clientes</Text>
      <Button mode="contained" onPress={() => router.push("/clientes/alta")}>
        Ir a la pantalla ALTA
      </Button>
      <Button mode="contained" onPress={() => router.push("/clientes/baja")}>
        Ir a la pantalla BAJA
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({});
