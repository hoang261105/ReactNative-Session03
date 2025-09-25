import Header from "@/components/ui/Header";
import React from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  useWindowDimensions,
} from "react-native";

function getNumColumns(width: number) {
  if (width >= 900) return 4; // Tablet
  if (width >= 600) return 3; // Landscape phone
  return 2; // Portrait phone
}

const products = [
  { id: 1, name: "iPhone 15" },
  { id: 2, name: "Samsung Galaxy S23" },
  { id: 3, name: "Xiaomi 13 Pro" },
  { id: 4, name: "Oppo Find X6" },
  { id: 5, name: "MacBook Pro 16" },
  { id: 6, name: "iPad Pro 12.9" },
  { id: 7, name: "Sony WH-1000XM5" },
  { id: 8, name: "Apple Watch Ultra" },
];

export default function ProductGrid() {
  const { width } = useWindowDimensions();
  const numColumns = getNumColumns(width);

  const renderItem = ({ item }: { item: { id: number; name: string } }) => {
    const itemSize = width / numColumns - 20;
    return (
      <View style={[styles.item, { width: itemSize, height: itemSize }]}>
        <Text style={[styles.text, { fontSize: itemSize * 0.1 }]}>
          {item.name}
        </Text>
      </View>
    );
  };

  return (
    <View style={{ flex: 1 }}>
      {/* Header */}
      <Header />

      {/* Grid View */}
      <FlatList
        data={products}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        numColumns={numColumns}
        contentContainerStyle={styles.container}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 10,
  },
  item: {
    backgroundColor: "#4ade80",
    margin: 5,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 8,
  },
  text: {
    color: "#fff",
    fontWeight: "bold",
    textAlign: "center",
  },
});
