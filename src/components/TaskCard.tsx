import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import Colors from "@/utils/colors";
import Constants from "@/utils/constants";
import { router } from "expo-router";

export default function TaskCard({
  id,
  title,
  description,
  status,
  onDelete,
  onToggle,
}) {
  return (
    <TouchableOpacity
  onPress={() =>
    router.push(`/task/${id}`)
  }
>
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>

      <Text style={styles.description}>
        {description}
      </Text>

      <View style={styles.row}>
        <TouchableOpacity
          style={[
            styles.status,
            {
            backgroundColor:
    status === "Completed"
      ? Colors.success
      : status === "InProgress"
      ? Colors.pending   // yellow
      : Colors.danger,
            },
          ]}
          onPress={onToggle}
        >
          <Text style={styles.statusText}>
            {status}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={onDelete}>
          <Text style={styles.delete}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    padding: Constants.padding,
    borderRadius: Constants.radius,
    marginBottom: 12,
  },

  title: {
    fontSize: 18,
    fontWeight: "bold",
  },

  description: {
    color: Colors.gray,
    marginTop: 5,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 15,
    alignItems: "center",
  },

  status: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
  },

  statusText: {
    color: "white",
    fontWeight: "bold",
  },

  delete: {
    color: Colors.danger,
    fontWeight: "bold",
  },
});