import { View, Text } from 'react-native'
import React from 'react'
import { Link, useLocalSearchParams } from 'expo-router'

const SubscriptionsDetails = () => {
    const { id } = useLocalSearchParams<{ id: string }>();
  return (
    <View>
      <Text>Subscriptions Details: {id}</Text>
      <Link href=".." className="mt-4 rounded bg-black p-4 text-white">
        Go Back
      </Link>
    </View>
  )
}

export default SubscriptionsDetails