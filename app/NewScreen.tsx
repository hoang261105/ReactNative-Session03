import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  useWindowDimensions,
} from "react-native";
import {
  COLORS,
  FONT_SIZES,
  SPACING,
  CONTAINER_STYLES,
} from "../constants/GlobalStyle";

export default function NewsScreen() {
  const { width } = useWindowDimensions();

  const titleFontSize =
    width > 400 ? FONT_SIZES.title : FONT_SIZES.large;
  const contentFontSize =
    width > 400 ? FONT_SIZES.medium : FONT_SIZES.small;

  return (
    <View style={CONTAINER_STYLES.default}>
      <Image
        source={{
          uri: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=500&q=80",
        }}
        style={styles.banner}
      />

      <Text style={[styles.title, { fontSize: titleFontSize }]}>
        React Native: Xây dựng ứng dụng di động đa nền tảng
      </Text>

      <View style={styles.authorRow}>
        <Image
          source={{ uri: "https://i.pravatar.cc/150?u=a042581f4e29026704d" }}
          style={styles.avatar}
        />
        <View>
          <Text style={styles.authorName}>Sơn Nguyễn</Text>
          <Text style={styles.postDate}>Đăng ngày: 07/09/2025</Text>
        </View>
      </View>

      <Text style={[styles.content, { fontSize: contentFontSize }]}>
        React Native đã cách mạng hóa lĩnh vực phát triển ứng dụng di động bằng
        cách cho phép các nhà phát triển xây dựng các ứng dụng gốc cho cả iOS và
        Android từ một cơ sở mã duy nhất. Được phát triển bởi Facebook,
        framework này sử dụng thư viện React, một trong những thư viện JavaScript
        phổ biến nhất để xây dựng giao diện người dùng.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    width: "100%",
    height: 200,
    resizeMode: "cover",
    borderRadius: 8,
    marginBottom: SPACING.md,
  },
  title: {
    fontWeight: "bold",
    fontFamily: "Montserrat-Bold", // Custom font
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  authorRow: {
    flexDirection: "row",
    alignSelf: "flex-start",
    alignItems: "center",
    marginBottom: SPACING.md,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: SPACING.sm,
  },
  authorName: {
    fontWeight: "bold",
    color: COLORS.text,
  },
  postDate: {
    color: "#888",
    fontSize: FONT_SIZES.small,
  },
  content: {
    lineHeight: 24,
    fontFamily: "Merriweather-Regular", 
    color: COLORS.text,
    textAlign: "justify",
  },
});
