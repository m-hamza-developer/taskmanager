import React, { useState } from "react";
import { View, StyleSheet, TouchableOpacity } from "react-native";

import CustomInput from "@/components/CustomInput";
import CustomButton from "@/components/CustomButton";
import Colors from "@/utils/colors";
import { router } from "expo-router";
import { addTask } from "@/services/taskStorage";
import { Ionicons } from "@expo/vector-icons";

export default function AddTask() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  return (
    <View style={styles.container}>

       <TouchableOpacity  onPress={()=>router.back()} style={{backgroundColor: "lightgray", alignSelf: "flex-start", padding: 10 , borderRadius: 50}}> 
        <Ionicons name="arrow-back-sharp" size={24} color="black" />
       </TouchableOpacity>

      <CustomInput
        placeholder="Task Title"
        value={title}
        onChangeText={setTitle}
        leftIcon="create-outline"
      />

      <CustomInput
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
        multiline
        numberOfLines={4}
        leftIcon="document-text-outline"
      />

      <CustomButton
  title="Add Task"
  onPress={async () => {
    if (!title || !description) {
      alert("Please fill all fields");
      return;
    }

    await addTask({
      title,
      description,
    });

    alert("Task Added");

    setTitle("");
    setDescription("");

    router.push("/(tabs)/home");
  }}
/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    paddingTop:"10%",
    backgroundColor: Colors.background,
    gap: 10,
    // justifyContent: "center",
  },
});