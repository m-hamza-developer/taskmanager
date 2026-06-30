import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useLocalSearchParams, router } from "expo-router";

import Colors from "@/utils/colors";
import CustomButton from "@/components/CustomButton";
import { getTasks } from "@/services/taskStorage";
import { Ionicons } from "@expo/vector-icons";

export default function TaskDetail() {
  const { id } = useLocalSearchParams();

  const [task, setTask] = useState(null);

  useEffect(() => {
    loadTask();
  }, []);

  const loadTask = async () => {
    const tasks = await getTasks();

    const found = tasks.find((t) => t.id === id);

    setTask(found);
  };

  if (!task) {
    return (
      <View style={styles.container}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>

    <TouchableOpacity  onPress={()=>router.back()} style={{backgroundColor: "lightgray", alignSelf: "flex-start", padding: 10 , borderRadius: 50}}> 
        <Ionicons name="arrow-back-sharp" size={24} color="black" />
    </TouchableOpacity>

      <Text style={styles.title}>
        {task.title}
      </Text>

      <Text style={styles.desc}>
        {task.description}
      </Text>

      <Text style={styles.status}>
        Status: {task.status}
      </Text>

      <CustomButton
        title="Edit Task"
        onPress={() =>
          router.push({
            pathname: "/(tabs)/task/edit",
            params: { id: task.id },
          })
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    paddingTop:"10%",
    gap: 10,
    backgroundColor: Colors.background,
    // justifyContent: "center",
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
  },

  desc: {
    fontSize: 16,
    color: Colors.gray,
    marginBottom: 10,
  },

  status: {
    fontSize: 16,
    marginBottom: 20,
  },
});