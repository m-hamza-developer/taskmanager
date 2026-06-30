import React, { useEffect, useState } from "react";
import { View, StyleSheet, TouchableOpacity } from "react-native";
import { useLocalSearchParams, router } from "expo-router";

import CustomInput from "@/components/CustomInput";
import CustomButton from "@/components/CustomButton";

import Colors from "@/utils/colors";
import { getTasks, saveTasks } from "@/services/taskStorage";
import { Ionicons } from "@expo/vector-icons";

export default function EditTask() {
  const { id } = useLocalSearchParams();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    loadTask();
  }, []);

  const loadTask = async () => {
    const tasks = await getTasks();

    const task = tasks.find((t) => t.id === id);

    if (task) {
      setTitle(task.title);
      setDescription(task.description);
    }
  };

  const updateTask = async () => {
    const tasks = await getTasks();

    const updatedTasks = tasks.map((t) => {
      if (t.id === id) {
        return {
          ...t,
          title,
          description,
        };
      }
      return t;
    });

    await saveTasks(updatedTasks);

    alert("Task Updated");

    router.replace("/(tabs)/home");
  };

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
        leftIcon="document-text-outline"
        multiline
        numberOfLines={4}
      />

      <CustomButton
        title="Update Task"
        onPress={updateTask}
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