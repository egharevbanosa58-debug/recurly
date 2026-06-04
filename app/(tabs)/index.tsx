import { Link } from "expo-router";
import { Text } from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";
import { styled } from "nativewind";


const SafeAreaView = styled(RNSafeAreaView);

const Homescreen = () => {
  return (
    <SafeAreaView className="flex-1 bg-background p-5">
      <Text className="text-primary font-sans-extrabold text-7xl">Home</Text>

      <Link href="/(auth)/sign-up" className="mt-4 rounded bg-black p-4 text-white font-sans-bold">Go to Sign Up</Link>
      <Link href="/(auth)/sign-in" className="mt-4 rounded bg-black p-4 text-white font-sans-bold">Go to Sign In</Link>
      <Link href="./subscriptions/spotify" className="mt-4 rounded bg-black p-4 text-white font-sans-bold">Spotify Subscriptions</Link>
      
    </SafeAreaView>
  );
}

export default Homescreen