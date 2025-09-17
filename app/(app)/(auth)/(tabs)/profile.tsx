import { useAuth } from "@clerk/clerk-expo";
import React from "react";
import { Button, Text, View } from "react-native";

const ProfilePage = () => {
  const { signOut } = useAuth();
  return (
    <View>
      <Text>ProfilePage</Text>
      <Button title="Sign Out" onPress={() => signOut()} />
    </View>
  );
};

export default ProfilePage;
