import React from 'react'
import { View, Text, Image, StyleSheet } from "react-native";

export default function ProfileCard() {
  return (
    <View style={styles.card}>
      <Image
        source={{ uri: "https://i.pravatar.cc/150" }}
        style={styles.avatar}
      />
      <Text style={styles.name}>Lê Minh Anh</Text>
      <Text style={styles.job}>Software Engineer | Mobile Developer</Text>
    </View>
  )
}

const styles = StyleSheet.create({
    card: {
      alignItems: "center",
      backgroundColor: "#fff",
      borderRadius: 12,
      padding: 20,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 4, // cho Android
      margin: 16,
    },
    avatar: {
      width: 100,
      height: 100,
      borderRadius: 50,
      borderWidth: 2,
      borderColor: "#007bff",
      marginBottom: 12,
    },
    name: {
      fontSize: 18,
      fontWeight: "bold",
      marginBottom: 6,
    },
    job: {
      fontSize: 14,
      fontStyle: "italic",
      color: "gray",
      textAlign: "center",
    },
  });