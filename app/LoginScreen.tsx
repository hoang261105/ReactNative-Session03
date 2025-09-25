import React from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
} from "react-native";
import { CONTAINER_STYLES, COLORS, FONT_SIZES, SPACING } from "../constants/GlobalStyle";


export default function LoginScreen() {
  return (
    <View style={CONTAINER_STYLES.default}>
      {/* Logo */}
      <Image
        source={{
          uri: "https://rikkei.edu.vn/wp-content/uploads/2024/12/logo-rikkei2.png",
        }}
        style={styles.logo}
      />

      {/* Username Input */}
      <TextInput
        placeholder="Tên đăng nhập"
        style={styles.input}
        placeholderTextColor={COLORS.text}
      />

      {/* Password Input */}
      <TextInput
        placeholder="Mật khẩu"
        secureTextEntry
        style={styles.input}
        placeholderTextColor={COLORS.text}
      />

      {/* Login Button */}
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Đăng nhập</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  logo: {
    width: 300,
    height: 110,
    marginBottom: SPACING.lg,
    resizeMode: "contain",
  },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    fontSize: FONT_SIZES.medium,
    color: COLORS.text,
    backgroundColor: COLORS.background,
  },
  button: {
    width: "100%",
    backgroundColor: COLORS.primary,
    padding: SPACING.md,
    borderRadius: 8,
    alignItems: "center",
    marginTop: SPACING.sm,
  },
  buttonText: {
    color: COLORS.background,
    fontSize: FONT_SIZES.large,
    fontWeight: "bold",
  },
});
