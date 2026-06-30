import React from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import Colors from "../utils/colors";
import Constants from "../utils/constants";

export default function CustomInput({
  placeholder,
  value,
  onChangeText,

  keyboardType = "default",
  secureTextEntry = false,
  autoCapitalize = "none",

  leftIcon,
  rightIcon,
  onRightIconPress,

  multiline = false,
  numberOfLines = 1,

  error,
  style,
}) {
  return (
    <View style={{ marginBottom: 18 }}>
      <View style={[styles.container, style]}>
        {leftIcon && (
          <Ionicons
            name={leftIcon}
            size={22}
            color={Colors.gray}
            style={styles.leftIcon}
          />
        )}

        <TextInput
          style={[
            styles.input,
            multiline && styles.multiline,
          ]}
          placeholder={placeholder}
          placeholderTextColor={Colors.gray}
          value={value}
          onChangeText={onChangeText}
          keyboardType={keyboardType}
          secureTextEntry={secureTextEntry}
          autoCapitalize={autoCapitalize}
          multiline={multiline}
          numberOfLines={numberOfLines}
        />

        {rightIcon && (
          <TouchableOpacity onPress={onRightIconPress}>
            <Ionicons
              name={rightIcon}
              size={22}
              color={Colors.gray}
            />
          </TouchableOpacity>
        )}
      </View>

      {error ? (
        <Text style={styles.error}>{error}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",

    borderWidth: 1,
    borderColor: Colors.border,

    backgroundColor: Colors.white,

    borderRadius: Constants.radius,

    paddingHorizontal: 15,

    minHeight: Constants.inputHeight,
  },

  input: {
    flex: 1,
    fontSize: 16,
    color: Colors.text,
  },

  multiline: {
    minHeight: 100,
    textAlignVertical: "top",
    paddingTop: 15,
  },

  leftIcon: {
    marginRight: 10,
  },

  error: {
    color: Colors.danger,
    marginTop: 5,
    marginLeft: 5,
    fontSize: 13,
  },
});