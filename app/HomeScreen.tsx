import React from "react";
import { View, Text, StyleSheet } from "react-native";
import Header from "../components/ui/Header";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Header />
      <View style={styles.content}>
        <Text>Nội dung của ứng dụng ở đây...</Text>
        <Text>Header ở trên sẽ tự động thay đổi theo nền tảng.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9f9f9" },
  content: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "center",
    marginBottom: 20,
  },
});
