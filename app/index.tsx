import { api } from "@/convex/_generated/api";
import { useQuery } from "convex/react";
import { Text, View } from "react-native";
import "./global.css";

export default function App() {
  const tasks = useQuery(api.tasks.get);
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-xl font-bold text-red-500">
        {tasks?.map(({ _id, text }) => (
          <Text key={_id}>{text}</Text>
        ))}
      </Text>
    </View>
  );
}
