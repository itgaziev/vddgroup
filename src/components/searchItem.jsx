import React from 'react'
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import { AppContext } from '../store'
import { colors, fonts, sizes } from '../themes'

export const SearchItemDocument = (props) => {

    const { state } = React.useContext(AppContext)

    const { 
        product_name,
        parameter_value,
        parameter_code,
        stock,
        product_code,
        product_sku,
        product_counter,
        changeProduct
    } = props


    const getCountScan = () => {
        let count = 0
        state.itemlist.map(item => {
            if(item.product_code == product_code && item.parameter_code === parameter_code) {
                count = item.count
            }
        })

        return count
    }

    const getStoreCount = () => {
        const { store_code } = state.document
        let result = stock.find(x => x.store_code === store_code)
        if(result === undefined) return 0
        return result.count
    }

    const getTitle = () => {
        if(parameter_value !== null) {
            return product_name + ' Хар(' + parameter_value + ')'
        }

        return product_name
    }

    return (
        <TouchableOpacity style={ styles.box} onPress={() => changeProduct(props)} key={product_code + parameter_value}>
            <Text style={ styles.title }>{ getTitle() }</Text>
            <View style={ styles.row }>
                <View style={ styles.left }>
                    <Text style={ styles.text }>На складе: { getStoreCount() } { product_counter }</Text>
                    <Text style={ styles.text }>Сканированно: { getCountScan() } { product_counter }</Text>
                </View>
                <View style={ styles.right }>
                    <Text style={ styles.text }>Артикул: { product_sku }</Text>
                    <Text style={ styles.text }>Код товара: { product_code }</Text>
                </View>
            </View>
        </TouchableOpacity>
    ) 
}

export const SearchItemScanner = (props) => {

    const { state } = React.useContext(AppContext)

    const { 
        product_name,
        parameter_value,
        parameter_code,
        stock,
        product_code,
        product_sku,
        product_counter,
        changeProduct
    } = props

    const getTitle = () => {
        if(parameter_value !== null) {
            return product_name + ' Хар(' + parameter_value + ')'
        }

        return product_name
    }

    return (
        <TouchableOpacity style={ styles.box} onPress={() => changeProduct(props)} key={product_code + parameter_value}>
            <Text style={ styles.title }>{ getTitle() }</Text>
            <View style={ styles.row }>
                <View style={ styles.left }>
                    <Text style={ styles.text }>Артикул: { product_sku }</Text>
                </View>
                <View style={ styles.right }>
                    <Text style={ styles.text }>Код товара: { product_code }</Text>
                </View>
            </View>
        </TouchableOpacity>
    ) 
}


const styles = StyleSheet.create({
    box : {
        paddingHorizontal: 15,
        paddingVertical: 10,
        borderRadius: 5,
        borderWidth: 1,
        borderColor: colors.lightDark,
        marginBottom: 2,
    },
    title : {
        fontFamily: fonts.regular,
        fontSize: sizes.medium,
        height: 35,
        overflow: 'hidden'
    },
    row : {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start'
    },
    right : {
        alignItems: 'flex-end'
    },
    text : {
        fontFamily: fonts.regular,
        color: colors.lightDark,
        fontSize: sizes.small
    }
})