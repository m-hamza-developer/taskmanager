import { useEffect } from "react";
import { router } from "expo-router";
import { getSession } from "@/services/storage";

export default function Index() {
  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const session = await getSession();

    if (session) {
      router.replace("/(tabs)/home");
    } else {
      router.replace("/login");
    }
  };

  return null;
}