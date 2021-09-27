import React from 'react'
import {View, StyleSheet, Text, TouchableOpacity} from 'react-native'
import { colors, fonts, gaps, sizes, icons } from '../themes'

export const Header = (props) => {
    const { options, navigation, route, showRight = true, right = null } = props
    const { title = 'VDD GROUP' } = options

    const showScanStack = () => (
        <TouchableOpacity onPress={() => navigation.navigate("ScanStack", { title : 'Сканирование' })}>
            { icons.scan(24, colors.light) }
        </TouchableOpacity>
    )

    const showScan = () => (
        <TouchableOpacity onPress={() => navigation.navigate("Scan", { title : 'Сканирование' })}>
            { icons.scan(24, colors.light) }
        </TouchableOpacity>
    )

    const showSearch = () => (
        <TouchableOpacity onPress={() => navigation.navigate("Search", { title : 'Поиск товаров' })}>
            { icons.search(24, colors.light) }
        </TouchableOpacity>
    )

    const rightRender = (type) => {
        switch (type) {
            case 'search': 
                return showScan()
            case 'scan': 
                return showSearch()
            default: return null
        }
    }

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
                { showRight == true ? showScanStack() : rightRender(right) }
            </View>
        </View>
    )
}

export const HeaderDetail = (props) => {
    const { options, navigation, route } = props
    const { 
        title = 'Документ', 
        docID = null, 
        hidden = false,
        type = ''
    } = route.params

    const rightSide = () => (
            <TouchableOpacity onPress={() => navigation.navigate("DocumentSettings", { title : 'Настройки', docID : docID, hidden : true })}>
                { icons.settings(24, colors.light) }
            </TouchableOpacity> 
    )

    const editSide = () => null
    const scanSide = () => (
        <TouchableOpacity onPress={() => navigation.navigate("DocumentSearch", { title : 'Поиск товара', docID : docID, hidden : false, type : 'search' })}>
            { icons.search(24, colors.light) }
        </TouchableOpacity>        
    )

    const searchSide = () => (
        <TouchableOpacity onPress={() => navigation.navigate("DocumentScanner", { title : 'Сканнер товара', docID : docID, hidden : false, type : 'scan' })}>
            { icons.scan(24, colors.light) }
        </TouchableOpacity>    
    )
    const typeRight = (type) => {
        switch(type) {
            case 'read':
                return rightSide()
            case 'edit': 
                return editSide()
            case 'scan':
                return scanSide()
            case 'search':
                return searchSide()
            default: return null            
        }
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
                { hidden ? null : typeRight(type) }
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