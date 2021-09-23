import React from 'react'
import {View, StyleSheet, Text, TouchableOpacity} from 'react-native'
import { colors, fonts, gaps, sizes, icons } from '../themes'

export const Header = (props) => {
    const { options, navigation, route, showRight = true} = props
    const { title = 'VDD GROUP' } = options

    const showScan = () => (
        <TouchableOpacity onPress={() => navigation.navigate("ScanStack", { title : 'Сканирование' })}>
            { icons.scan(24, colors.light) }
        </TouchableOpacity>
    )

    return (
        <View style={ styles.header }>
            <View style={ styles.gaps }>
                <TouchableOpacity onPress={() => navigation.toggleDrawer()}>
                    { icons.menu(24, colors.light) }
                </TouchableOpacity>
            </View>
            <View style={ styles.gaps }>
                <Text style={ styles.title }>{ title }</Text>
            </View>
            <View style={ styles.gaps }>
                { showRight == true ? showScan() : null }
            </View>
        </View>
    )
}

export const HeaderDetail = (props) => {
    const { options, navigation, route } = props
    const { 
        title = 'Документ', 
        docID = null, 
        hidden = false 
    } = route.params

    const rightSide = () => {
        return (
            <TouchableOpacity onPress={() => navigation.navigate("DocumentSettings", { title : 'Настройки', docID : docID, hidden : true })}>
                { icons.settings(24, colors.light) }
            </TouchableOpacity> 
        )
    }

    return (
        <View style={ styles.header }>
            <View style={ styles.gaps }>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    { icons.back(24, colors.light) }
                </TouchableOpacity>
            </View>
            <View style={ styles.gaps }>
                <Text style={ styles.title }>{ title }</Text>
            </View>
            <View style={ styles.gaps }>
                { hidden ? null : rightSide() }
            </View>           
        </View>
    )
}

const styles = StyleSheet.create({
    header : {
        alignItems: 'center',
        justifyContent: 'space-between',
        flexDirection: 'row',
        backgroundColor: colors.primary,
        paddingVertical: 15,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: .25,
        shadowRadius: 2.25,
        elevation: 3
    },
    gaps : {
        paddingHorizontal: gaps.medium
    },
    title : {
        color: colors.secondary,
        fontSize: sizes.medium,
        fontFamily: fonts.black
    },
})