import React from "react"
import { View, Text, Image, StyleSheet, Dimensions, ActivityIndicator} from 'react-native'
import { images } from "../themes"

const { height } = Dimensions.get('screen')

export const SplashScreen = () => {
    return (
        <View style={{ flex : 1 }}>
            <View style={ styles.logo }>
                <Image source={ images.logo} />
            </View>
            <View style={ styles.form }>
                <ActivityIndicator size="large" color="#333" />
            </View>
            <View style={ styles.copyright }>
                <Text>© it-gaziev.ru 2021-2024</Text>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    logo : {
        height: height * .18,
        justifyContent: 'flex-end',
        alignItems: 'center'
    },
    form : {
        height: height * .6,
        paddingVertical: 15,
        paddingHorizontal: 30,
        paddingTop: 35,
        justifyContent: 'center',
        alignItems: 'center'
    },
    copyright : {
        height: height * .1,
        justifyContent : 'flex-end',
        alignItems : 'center',
        paddingBottom : 5,
    }
})