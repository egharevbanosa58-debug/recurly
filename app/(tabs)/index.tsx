import { Link } from "expo-router";
import { View, Text } from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";
import { styled } from "nativewind";


const SafeAreaView = styled(RNSafeAreaView)
const Homescreen = () => {
  return (
    <SafeAreaView className="flex-1 items-center justify-center bg-yellow-100/60 gap-5">
      <Text className="text-green-400 text-center font-bold text-xl">
        Native Wind!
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
    </SafeAreaView>
  );
}

export default Homescreen