import React from 'react'
import { StyleSheet, TouchableOpacity, Text, ActivityIndicator, Dimensions } from 'react-native'

import { MaterialIcons, Entypo, MaterialCommunityIcons, AntDesign, Ionicons, Octicons, Feather } from '@expo/vector-icons'; 

export const { width, height } = Dimensions.get('screen')
const sizeDef = height * .019

export const expoFont = {
    'Lato-Black' : { uri: require('../assets/fonts/Lato-Black.ttf') },
    'Lato-BlackItalic' : { uri : require('../assets/fonts/Lato-BlackItalic.ttf') },
    'Lato-Bold' : { uri : require('../assets/fonts/Lato-Bold.ttf') },
    'Lato-BoldItalic' : { uri : require('../assets/fonts/Lato-BoldItalic.ttf') },
    'Lato-Italic' : { uri : require('../assets/fonts/Lato-Italic.ttf') },
    'Lato-Light' : { uri : require('../assets/fonts/Lato-Light.ttf') },
    'Lato-LightItalic' : { uri : require('../assets/fonts/Lato-LightItalic.ttf') },
    'Lato-Regular' : { uri : require('../assets/fonts/Lato-Regular.ttf') },
    'Lato-Thin' : { uri : require('../assets/fonts/Lato-Thin.ttf') },
    'Lato-ThinItalic' : { uri : require('../assets/fonts/Lato-ThinItalic.ttf') },
}

export const fonts = {
    black : 'Lato-Black',
    blackItalic : 'Lato-BlackItalic',
    bold : 'Lato-Bold',
    boldItalic : 'Lato-Italic',
    light : 'Lato-Light',
    lightItalic : 'Lato-LightItalic',
    regular : 'Lato-Regular',
    thin : 'Lato-Thin',
    thinItalic : 'Lato-ThinItalic'
}

export const sizes = {
    extraSmall : sizeDef * .7,
    small : sizeDef * 0.8,
    medium : sizeDef,
    big : sizeDef * 1.2,//height * .05,
    head : sizeDef * 1.4
}

export const colors = {
    primary : '#19A6C5',
    secondary: '#FFF',
    safe : '#FFF',
    white : '#FFF',
    light : '#e5e5e5',
    lightDark : '#939393',
    dark : '#333',
    cancel : '#F11E1E',
    succes : '#28F424'
}

export const gaps = {
    small : 5,
    medium : 10,
    big : 15,
    large : 30
}

export const icons = {
    menu : (size, color) => <Entypo name="menu" size={size} color={color} />,
    scan : (size, color) => <MaterialCommunityIcons name="barcode-scan" size={size} color={color} />,
    back : (size, color) => <AntDesign name="back" size={size} color={color} />,
    down : (size, color) => <AntDesign name="caretdown" size={size} color={color} />,
    update : (size, color) => <MaterialIcons name="update" size={size} color={color} />,
    plus : (size, color) => <Ionicons name="add-circle" size={size} color={color} />,
    minus : (size, color) => <Ionicons name="md-remove-circle" size={size} color={color} />,
    settings : (size, color) => <Octicons name="settings" size={size} color={color} />,
    refresh : (size, color) => <Ionicons name="refresh" size={size} color={ color } />,
    search : (size, color) => <MaterialIcons name="search" size={size} color={color} />,
    edit : (size, color) => <Feather name="edit" size={size} color={ color } />,
    trash : (size, color) => <Ionicons name="md-trash-bin-sharp" size={size} color={color} />
}

export const images = {
    logo : require('../assets/logo.png')
}

export const themes = {
    input : {
        borderBottomWidth: 1,
        borderBottomColor: colors.light,
        paddingHorizontal: gaps.big,
        paddingVertical: gaps.big,
        fontFamily: fonts.regular,
        marginBottom: 25,
        backgroundColor: '#FFF',
        borderRadius: 5,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
}

export const btn = {
    enter : (press, text, isWait) => {
        if(isWait) {
            return (
                <ActivityIndicator color="#333" size="small" />
            )
        }
        return (
            <TouchableOpacity style={ styles.btnEnter } onPress={ press }>
                <Text style={ styles.btnText }>{ text }</Text>
            </TouchableOpacity>
        )
    }
}

export const GlobalStyle = StyleSheet.create({
    droidSafeArea: {
        flex: 1,
        backgroundColor: colors.primary,
        paddingTop: Platform.OS === 'android' ? 0 : 40,
        paddingBottom: Platform.OS === 'android' ? 0 : 40,
    },
    header : {
        height: 55
    },
    footer : {
        height: 55
    },
    content : {
        flex: 1
    },
    bottomButton : {
        width: '100%',
        height: '100%',
        backgroundColor: colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    dropdown : {
        marginTop: 2,
        backgroundColor: '#FFF',
        width: '100%',
        paddingHorizontal: 15,
        borderRadius: 5,
    },
    dropdownText : {
        fontFamily: fonts.regular,
        fontSize: sizes.medium,
        textAlign: 'center'
    },
    primaryText : { fontFamily: fonts.bold, color: colors.primary }
})

const styles = StyleSheet.create({
    btnEnter : {
        marginTop: 25,
        backgroundColor: colors.primary,
        paddingHorizontal: 15,
        paddingVertical: 15,
        borderRadius: 5,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    btnText : {
        fontFamily: fonts.black,
        fontSize: sizes.big,
        color: '#FFF',
        textTransform: 'uppercase',
        textAlign: 'center'
    },
})