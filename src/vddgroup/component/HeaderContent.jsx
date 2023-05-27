import React from 'react'
import { View, StyleSheet } from 'react-native'

export const HeaderContent = (props) => {
    const { children, style } = props
    return (
        <View style={[ styles.header, style ]}>
            { children }
        </View>
    )
}

const styles = StyleSheet.create({
    header : {
        height: 55
    }
})