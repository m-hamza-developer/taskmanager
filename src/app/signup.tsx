import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

import CustomInput from "@/components/CustomInput";
import CustomButton from "@/components/CustomButton";
import Colors from "@/utils/colors";
import Constants from "@/utils/constants";
import { saveUser } from "@/services/storage";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] =
    useState("");
  const [showPassword, setShowPassword] =
    useState(false);

    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  

  return (
    <KeyboardAvoidingView behavior={"padding"} style={styles.container}>
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
         
        <View style={styles.icon}>
        <Ionicons
          name="person-add"
          size={80}
          color={Colors.primary}
        />
        </View>

        <Text style={styles.title}>
          Create Account
        </Text>

        <Text style={styles.subtitle}>
          Join us and manage your tasks
        </Text>

        {/* Full Name */}
        <CustomInput
          placeholder="Full Name"
          value={name}
          onChangeText={setName}
          leftIcon="person-outline"
        />

        {/* Email */}
        <CustomInput
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          leftIcon="mail-outline"
        />

        {/* Password */}
        <CustomInput
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry={!showPassword}
          leftIcon="lock-closed-outline"
          rightIcon={
            showPassword
              ? "eye-off-outline"
              : "eye-outline"
          }
          onRightIconPress={() =>
            setShowPassword(!showPassword)
          }
        />

        {/* Confirm Password */}
        {/* <CustomInput
          placeholder="Confirm Password"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
                 secureTextEntry={!showPassword}
          leftIcon="lock-closed-outline"
          rightIcon={
            showPassword
              ? "eye-off-outline"
              : "eye-outline"
          }
          onRightIconPress={() =>
            setShowPassword(!showPassword)
          }
        /> */}

         <CustomInput
          placeholder="Confirm Password"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
                 secureTextEntry={!showConfirmPassword}
          leftIcon="lock-closed-outline"
          rightIcon={
            showConfirmPassword
              ? "eye-off-outline"
              : "eye-outline"
          }
          onRightIconPress={() =>
            setShowConfirmPassword(!showConfirmPassword)
          }
        />

        {/* Button */}
        {/* <CustomButton
          title="Sign Up"
          onPress={() => {
            router.push("/login");
            console.log("Signup pressed");
          }}
        /> */}


        <CustomButton
  title="Sign Up"
  onPress={async () => {
    if (!name || !email || !password) {
      alert("Please fill all fields");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    const user = {
      name,
      email,
      password,
    };

    await saveUser(user);

    alert("Account created successfully");

   router.replace("/login");
  }}
/>

        {/* Footer */}
        <View style={styles.footer}>
          <Text>Already have an account?</Text>

          <TouchableOpacity
            onPress={() =>
              router.push("/login")
            }
          >
            <Text style={styles.login}>
              {" "}
              Login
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
    backgroundColor: "white",
  },

  content: {
    flex: 1,
    justifyContent: "center",
    padding: Constants.padding,
  },
 
  icon: {
    alignItems: "center",
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 20,
    color: Colors.text,
  },

  subtitle: {
    color: Colors.gray,
    textAlign: "center",
    marginBottom: 25,
    fontSize: 15,
  },

  footer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 20,
  },

  login: {
    color: Colors.primary,
    fontWeight: "bold",
  },
});