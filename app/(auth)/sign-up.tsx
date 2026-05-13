import { View, Text } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'

const SignUp = () => {
  return (
    <SafeAreaView>
      <View>
        <Text>SignUp</Text>
        <Link href="/(auth)/sign-in">Already have an account? Sign In</Link>
      </View> 
    </SafeAreaView>
  )
}

export default SignUp