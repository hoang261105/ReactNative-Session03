import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import { Heart, MessageCircle, Send } from "lucide-react-native";

export default function PostCard() {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Image
          source={{ uri: "https://i.pravatar.cc/150?u=a042581f4e29026704d" }}
          style={styles.avatar}
        />
        <Text style={styles.username}>thuy_anh26</Text>
      </View>

      {/* Content */}
      <Image
        source={{
          uri: "https://picsum.photos/500/400?random=2", // Ảnh thiên nhiên minh họa
        }}
        style={styles.postImage}
      />

      {/* Action Bar */}
      <View style={styles.actionBar}>
        <Heart size={28} color="red" strokeWidth={2} />
        <MessageCircle size={28} color="black" strokeWidth={2} />
        <Send size={28} color="black" strokeWidth={2} />
      </View>

      {/* Description */}
      <Text style={styles.description}>
        <Text style={styles.username}>thuy_anh26 </Text>
        Một buổi chiều yên bình bên bờ biển. 🌊☀️
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12, // padding cho toàn bộ post
    margin: 16,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8, // tạo khoảng cách với ảnh
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 8,
  },
  username: {
    fontWeight: "bold",
    fontSize: 14,
  },
  postImage: {
    width: "100%",
    height: 250,
    borderRadius: 8,
    marginBottom: 8,
  },
  actionBar: {
    flexDirection: "row",
    justifyContent: "flex-start",
    gap: 10,
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: "#333",
  },
});
