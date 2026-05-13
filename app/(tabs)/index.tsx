import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function App() {
  return (
    <View className="flex-1 items-center justify-center bg-yellow-100/60 gap-5">
      <Text className="text-xl font-bold text-green-500">
        Deamon
      </Text>

      <Link href="/(auth)/sign-up" className="mt-4 rounded bg-black p-4 text-white">Go to Sign Up</Link>

      <Link href="/(auth)/sign-in" className="mt-4 rounded bg-black p-4 text-white">Go to Sign In</Link>

      <Link href="./subscriptions/spotify" className="mt-4 rounded bg-black p-4 text-white">
        Spotify Subscriptions
      </Link>

      <Link href={{
        pathname: "./subscriptions/[id]",
        params: { id: "claude" },
      }} className="mt-4 rounded bg-black p-4 text-white">
        Claude Max Subscriptions
      </Link>
    </View>
  );
}