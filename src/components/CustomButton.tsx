import React from "react";
import {
  TouchableOpacity,
  Text,
  StyleSheet,
} from "react-native";

import Colors from "../utils/colors";
import Constants from "../utils/constants";

export default function CustomButton({
  title,
  onPress,
  style,
  textStyle,
}) {
  return (
    <TouchableOpacity
      style={[styles.button, style]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={[styles.text, textStyle]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: Colors.primary,

    height: Constants.buttonHeight,

    justifyContent: "center",

    alignItems: "center",

    borderRadius: Constants.radius,
  },

  text: {
    color: Colors.white,

    fontSize: 18,

    fontWeight: "600",
  },
});