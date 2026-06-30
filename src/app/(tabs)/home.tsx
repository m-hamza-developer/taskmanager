import React, { useCallback, useState } from "react";
import { View, Text, FlatList, StyleSheet, TextInput, TouchableOpacity, ScrollView } from "react-native";

import Colors from "@/utils/colors";
import { getTasks } from "@/services/taskStorage";
import TaskCard from "@/components/TaskCard";
import { deleteTask, toggleTaskStatus } from "@/services/taskStorage";
import { useFocusEffect } from "expo-router";
import CustomInput from "@/components/CustomInput";

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");

 useFocusEffect(
  useCallback(() => {
    loadTasks();
  }, [])
);

  const completed = tasks.filter(
  (t) => t.status === "Completed"
).length;

const pending = tasks.filter(
  (t) => t.status === "Pending"
).length;


const inProgress  = tasks.filter(
  (t) => t.status === "InProgress"
).length;
  const loadTasks = async () => {
    setRefreshing(true);
    const data = await getTasks();
    setTasks(data);
    setRefreshing(false);
  };

  const STATUS_FILTERS = ["All", "Pending", "InProgress", "Completed"];

  const filteredTasks = tasks.filter((t) => {
    const matchSearch =
      t.title.toLowerCase().includes(search.toLowerCase()) ||
      t.description.toLowerCase().includes(search.toLowerCase());
    const matchStatus =
      selectedStatus === "All" || t.status === selectedStatus;
    return matchSearch && matchStatus;
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🏠 My Tasks</Text>

<View style={styles.statsContainer}>
  <View style={styles.card}>
    <Text style={styles.num}>{tasks.length}</Text>
    <Text>Total</Text>
  </View>

  <View style={styles.card}>
    <Text style={styles.num}>{completed}</Text>
    <Text>Completed</Text>
  </View>

  <View style={styles.card}>
    <Text style={styles.num}>{pending}</Text>
    <Text>Pending</Text>
  </View>

   <View style={styles.card}>
    <Text style={styles.num}>{inProgress}</Text>
    <Text>InProgress</Text>
  </View>
     </View>

      {/* Search + Filter Row */}
      <View style={styles.filterRow}>
        <CustomInput
          style={styles.searchInput}
          placeholder="Search tasks..."
          value={search}
          onChangeText={setSearch}
          leftIcon={"search-outline"}
        />

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterScroll}
          contentContainerStyle={styles.filterScrollContent}
        >
          {STATUS_FILTERS.map((s) => (
            <TouchableOpacity
              key={s}
              onPress={() => setSelectedStatus(s)}
              style={[
                styles.filterChip,
                selectedStatus === s && styles.filterChipActive,
              ]}
            >
              <Text
                style={[
                  styles.filterChipText,
                  selectedStatus === s && styles.filterChipTextActive,
                ]}
              >
                {s}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {filteredTasks.length === 0 ? (
        <View style={styles.emptyBox}>
          <Text style={styles.emptyTitle}>No Tasks Found</Text>
          <Text style={styles.emptyText}>Tap + to create your first task</Text>
        </View>
      ) : (
        <FlatList
          data={filteredTasks}
          keyExtractor={(item) => item.id}
          onRefresh={loadTasks}
          refreshing={refreshing}
          renderItem={({ item }) => (
            <TaskCard
              id={item.id}
              title={item.title}
              description={item.description}
              status={item.status}
              onDelete={async () => {
                const updated = await deleteTask(item.id);
                setTasks(updated);
              }}
              onToggle={async () => {
                const updated = await toggleTaskStatus(item.id);
                setTasks(updated);
              }}
            />
          )}
        />
      )}

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    paddingTop:"10%",
    backgroundColor: Colors.background,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 15,
    color: Colors.text,
  },

emptyBox: {
  marginTop: 80,
  alignItems: "center",
},

emptyTitle: {
  fontSize: 18,
  fontWeight: "bold",
},

emptyText: {
  color: "gray",
  marginTop: 5,
},

statsContainer: {
  flexDirection: "row",
  flexWrap: "wrap",
  marginBottom: 10,
},

card: {
  width: "46.9%",
  backgroundColor: "#fff",
  padding: 15,
  margin: 5,
  borderRadius: 12,
  alignItems: "center",
  elevation: 2,
  shadowColor: "#000",
  shadowOpacity: 0.1,
},

num: {
  fontSize: 22,
  fontWeight: "bold",
},

filterRow: {
  marginBottom: 12,
},

searchInput: {
  height: 44,
  borderWidth: 1,
  borderColor: Colors.border,
  borderRadius: 10,
  paddingHorizontal: 12,
  backgroundColor: Colors.white,
  fontSize: 14,
  color: Colors.text,
  marginBottom: 8,
},

filterScroll: {
  flexGrow: 0,
},

filterScrollContent: {
  gap: 8,
},

filterChip: {
  paddingHorizontal: 14,
  paddingVertical: 7,
  borderRadius: 20,
  borderWidth: 1,
  borderColor: Colors.border,
  backgroundColor: Colors.white,
},

filterChipActive: {
  backgroundColor: Colors.primary,
  borderColor: Colors.primary,
},

filterChipText: {
  fontSize: 13,
  color: Colors.text,
  fontWeight: "500",
},

filterChipTextActive: {
  color: Colors.white,
  fontWeight: "700",
},
});