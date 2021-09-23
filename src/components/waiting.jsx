import React from "react"
import { View, ActivityIndicator } from 'react-native'

export const Waiting = () => {
    return (
        <View style={{ flex : 1, justifyContent : 'center', alignItems: 'center' }}>
            <ActivityIndicator size="large" color="#333" />
        </View>
    )
}