import AsyncStorage from "@react-native-async-storage/async-storage";

const USER_KEY = "user";
const SESSION_KEY = "session";


// 🟢 Save User (Signup)
export const saveUser = async (user) => {
  try {
    await AsyncStorage.setItem(
      USER_KEY,
      JSON.stringify(user)
    );
  } catch (error) {
    console.log("Save User Error:", error);
  }
};


// 🟢 Get User
export const getUser = async () => {
  try {
    const user = await AsyncStorage.getItem(USER_KEY);
    return user ? JSON.parse(user) : null;
  } catch (error) {
    console.log("Get User Error:", error);
  }
};


// 🟢 Login Session Save
export const saveSession = async (value) => {
  try {
    await AsyncStorage.setItem(
      SESSION_KEY,
      JSON.stringify(value)
    );
  } catch (error) {
    console.log("Session Save Error:", error);
  }
};


// 🟢 Get Session
export const getSession = async () => {
  try {
    const session = await AsyncStorage.getItem(SESSION_KEY);
    return session ? JSON.parse(session) : null;
  } catch (error) {
    console.log("Get Session Error:", error);
  }
};


// 🟢 Logout
export const clearSession = async () => {
  try {
    await AsyncStorage.removeItem(SESSION_KEY);
  } catch (error) {
    console.log("Logout Error:", error);
  }
};