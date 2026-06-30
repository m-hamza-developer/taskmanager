import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Keyboard,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import CustomInput from "@/components/CustomInput";
import CustomButton from "@/components/CustomButton";
import Colors from "@/utils/colors";
import Constants from "@/utils/constants";
import { getUser, saveSession } from "@/services/storage";
import { Platform } from "react-native";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  return (
    <KeyboardAvoidingView behavior={"padding"} style={styles.container}>
         <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.icon}>
        <Ionicons
          name="checkmark-done-circle"
          size={80}
          color={Colors.primary}
        />
        </View>

        <Text style={styles.title}>Welcome Back</Text>

        <Text style={styles.subtitle}>
          Login to continue
        </Text>

        <CustomInput
         placeholder="Enter Email"
         value={email}
         onChangeText={setEmail}
         keyboardType="email-address"
         leftIcon="mail-outline"
        //  style={{borderColor: Colors.primary}}
        />

        <CustomInput
  placeholder="Enter Password"
  value={password}
  onChangeText={setPassword}
  secureTextEntry={!showPassword}
  leftIcon="lock-closed-outline"
  rightIcon={showPassword ? "eye-off-outline" : "eye-outline"}
  onRightIconPress={() =>
    setShowPassword(!showPassword)
  }
/>

        {/* <View style={styles.passwordContainer}>
          <CustomInput
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
            style={{borderColor: Colors.primary}}
          />

          <TouchableOpacity
            style={styles.eye}
            onPress={() =>
              setShowPassword(!showPassword)
            }
          >
            <Ionicons
              name={
                showPassword
                  ? "eye-off"
                  : "eye"
              }
              size={22}
              color={Colors.gray}
            />
          </TouchableOpacity>
        </View> */}

        <CustomButton
  title="Login"
  onPress={async () => {
    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }

    const user = await getUser();

    if (!user) {
      alert("No user found. Please signup first.");
      return;
    }

    if (
      user.email === email &&
      user.password === password
    ) {
      await saveSession(true);

      alert("Login successful");

      router.replace("/(tabs)/home");
    } else {
      alert("Invalid credentials");
    }
  }}
/>

        <View style={styles.footer}>
          <Text>
            Don't have an account?
          </Text>

          <TouchableOpacity
            onPress={() =>
              router.push("/signup")
            }
          >
            <Text style={styles.signup}>
              {" "}
              Sign Up
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
    </TouchableWithoutFeedback>
  </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  content: {
    flex: 1,
    justifyContent: "center",
    padding: Constants.padding,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 20,
    color: Colors.text,
  },
  
  icon: {
    alignItems: "center",
  },

  subtitle: {
    color: Colors.gray,
     textAlign: "center",
    marginBottom: 30,
    fontSize: 16,
  },

  passwordContainer: {
    position: "relative",
  },

  eye: {
    position: "absolute",
    right: 15,
    top: 16,
  },

  footer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 25,
  },

  signup: {
    color: Colors.primary,
    fontWeight: "bold",
  },
});