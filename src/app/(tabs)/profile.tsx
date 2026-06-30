import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import AsyncStorage from "@react-native-async-storage/async-storage";

import CustomButton from "@/components/CustomButton";
import Colors from "@/utils/colors";
import { router } from "expo-router";
import { clearSession, getUser } from "@/services/storage";

const PHOTO_KEY = "profile_photo";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [photo, setPhoto] = useState(null);

  useEffect(() => {
    loadUser();
    loadPhoto();
  }, []);

  const loadUser = async () => {
    const data = await getUser();
    setUser(data);
  };

  const loadPhoto = async () => {
    const saved = await AsyncStorage.getItem(PHOTO_KEY);
    if (saved) setPhoto(saved);
  };

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert("Permission needed", "Please allow access to your gallery.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });

    if (!result.canceled) {
      const uri = result.assets[0].uri;
      setPhoto(uri);
      await AsyncStorage.setItem(PHOTO_KEY, uri);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
        <TouchableOpacity  onPress={()=>router.back()} style={{backgroundColor: "lightgray", alignSelf: "flex-start", padding: 10 , borderRadius: 50}}> 
                <Ionicons name="arrow-back-sharp" size={24} color="black" />
            </TouchableOpacity>
      {/* Avatar */}
      <TouchableOpacity style={styles.avatarWrapper} onPress={pickImage}>
        {photo ? (
          <Image source={{ uri: photo }} style={styles.avatar} />
        ) : (
          <View style={styles.avatarPlaceholder}>
            <Ionicons name="person" size={50} color={Colors.white} />
          </View>
        )}
        <View style={styles.editBadge}>
          <Ionicons name="camera" size={14} color={Colors.white} />
        </View>
      </TouchableOpacity>

      {/* User Info */}
      <View style={styles.infoCard}>
        <View style={styles.infoRow}>
          <Ionicons name="person-outline" size={20} color={Colors.primary} />
          <View style={styles.infoText}>
            <Text style={styles.infoLabel}>Full Name</Text>
            <Text style={styles.infoValue}>
              {user?.name || "N/A"}
            </Text>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.infoRow}>
          <Ionicons name="mail-outline" size={20} color={Colors.primary} />
          <View style={styles.infoText}>
            <Text style={styles.infoLabel}>Email</Text>
            <Text style={styles.infoValue}>
              {user?.email || "N/A"}
            </Text>
          </View>
        </View>
      </View>

      {/* Logout */}
      <CustomButton
        title="Logout"
        style={{ width: "100%",
    backgroundColor: Colors.primary}}
        onPress={async () => {
          await clearSession();
          router.replace("/login");
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    alignItems: "center",
    paddingTop: "10%",
    padding: 16,
  },

  avatarWrapper: {
    marginBottom: 24,
  },

  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 3,
    borderColor: Colors.primary,
  },

  avatarPlaceholder: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: Colors.primary,
    justifyContent: "center",
    alignItems: "center",
  },

  editBadge: {
    position: "absolute",
    bottom: 2,
    right: 2,
    backgroundColor: Colors.secondary,
    borderRadius: 12,
    padding: 5,
    borderWidth: 2,
    borderColor: Colors.white,
  },

  infoCard: {
    width: "100%",
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },

  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    gap: 14,
  },

  infoText: {
    flex: 1,
  },

  infoLabel: {
    fontSize: 12,
    color: Colors.gray,
    marginBottom: 2,
  },

  infoValue: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.text,
  },

  divider: {
    height: 1,
    backgroundColor: Colors.border,
  },

//   logoutBtn: {
//     width: "100%",
//     backgroundColor: Colors.primary,
//   },
});
