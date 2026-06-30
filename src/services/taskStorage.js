import AsyncStorage from "@react-native-async-storage/async-storage";

const TASK_KEY = "tasks";

// 🟢 Get all tasks
export const getTasks = async () => {
  try {
    const data = await AsyncStorage.getItem(TASK_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.log("Get Tasks Error:", error);
    return [];
  }
};

// 🟢 Save all tasks
export const saveTasks = async (tasks) => {
  try {
    await AsyncStorage.setItem(
      TASK_KEY,
      JSON.stringify(tasks)
    );
  } catch (error) {
    console.log("Save Tasks Error:", error);
  }
};

// 🟢 Add Task
export const addTask = async (task) => {
  try {
    const tasks = await getTasks();

    const newTask = {
      id: Date.now().toString(),
      title: task.title,
      description: task.description,
      status: "Pending",
      createdAt: new Date().toISOString(),
    };

    const updatedTasks = [...tasks, newTask];

    await saveTasks(updatedTasks);

    return updatedTasks;
  } catch (error) {
    console.log("Add Task Error:", error);
  }
};

// 🟢 Delete Task
export const deleteTask = async (id) => {
  try {
    const tasks = await getTasks();

    const filtered = tasks.filter(
      (item) => item.id !== id
    );

    await saveTasks(filtered);

    return filtered;
  } catch (error) {
    console.log("Delete Task Error:", error);
  }
};

// 🟢 Toggle Status
// export const toggleTaskStatus = async (id) => {
//   try {
//     const tasks = await getTasks();

//     const updated = tasks.map((item) => {
//       if (item.id === id) {
//         return {
//           ...item,
//           status:
//             item.status === "Pending"
//               ? "Completed"
//               : "Pending",
//         };
//       }
//       return item;
//     });

//     await saveTasks(updated);

//     return updated;
//   } catch (error) {
//     console.log("Toggle Error:", error);
//   }
// };



// 🟢 Toggle Status (Pending → InProgress → Completed → Pending)
export const toggleTaskStatus = async (id) => {
  try {
    const tasks = await getTasks();

    const updated = tasks.map((item) => {
      if (item.id === id) {
        let newStatus;

        if (item.status === "Pending") {
          newStatus = "InProgress";
        } else if (item.status === "InProgress") {
          newStatus = "Completed";
        } else {
          newStatus = "Pending";
        }

        return {
          ...item,
          status: newStatus,
        };
      }
      return item;
    });

    await saveTasks(updated);
    return updated;
  } catch (error) {
    console.log("Toggle Error:", error);
  }
};