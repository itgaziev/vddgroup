import React from "react"
import {View, Text, StyleSheet} from 'react-native'
import { colors, fonts, sizes } from "../../themes"

export const EmptyList = (props) => {
    const { text = "Список пуст" } = props
    return (
        <View style={ styles.content }>
            <Text style={ styles.text }>{text}</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    content : {
        flex : 1,
        justifyContent: 'center',
        alignItems : 'center',
        paddingVertical: 25
    },
    text : {
        fontFamily: fonts.regular,
        fontSize: sizes.big,
        color: colors.primary
    }
})