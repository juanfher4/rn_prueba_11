import { useRouter } from "expo-router";
import { StyleSheet, View } from "react-native";
import { Button, Text } from "react-native-paper";

export default function alta() {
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
      <Text variant="headlineMedium">Alta de clientes</Text>
      <Button mode="contained" onPress={() => router.back()}>
        Volver atrás
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({});
