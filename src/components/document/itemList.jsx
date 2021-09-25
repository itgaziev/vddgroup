import React from 'react'
import { View, Text, TouchableOpacity, StyleSheet} from 'react-native'
import { AppContext } from '../../store'
import { colors, gaps, fonts, sizes } from '../../themes'

export const ItemList = (props) => {
    const {
        id,
        product_code,
        product_sku,
        product_name,
        product_counter,
        parameter_value,
        parameter_code,
        prices,
        stock,
        users,
        storeCode,
        changeProduct
    } = props

    const { state } = React.useContext(AppContext)

    const getTitle = () => (parameter_value == null) ? product_name : product_name + ' Хар(' + parameter_value +')'

    const countScan = () => {
        let count = 0;
        if(props.userEditID !== undefined) {
            return props.count
        } else {
            if(users !== undefined) users.map(item => count += parseFloat(item.count))
        }

        return count
    }

    const getStoreCount = () => {
        let count = 0;
        if(stock !== null && stock !== undefined) {
            stock.map(item => {
                if(item.store_code == storeCode) count = item.count
            })
        }

        return count
    }

    return (
        <TouchableOpacity style={ styles.box } onPress={ () => changeProduct(props) }>
            <Text style={ styles.title }>{ getTitle() }</Text>
            <View style={ styles.row }>
                <View style={ styles.left }>
                    <Text style={ styles.text }>На складе: { getStoreCount() } { product_counter }</Text>
                    <Text style={ styles.text }>Сканировано: { countScan() } { product_counter }</Text>
                </View>
                <View style={ styles.right }>
                    <Text style={ styles.text }>Код товара: { product_code }</Text>
                    <Text style={ styles.text }>Артикул: { product_sku }</Text>
                </View>
            </View>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    box : {
        flex: 1,
        height: 130,
        borderWidth : 1,
        borderColor : colors.light,
        paddingVertical: gaps.medium,
        paddingHorizontal: gaps.medium,
        borderRadius: 5,
    },
    title : {
        height: 45,
        fontFamily: fonts.regular,
        fontSize : sizes.medium,
        textAlign: 'center'
    },
    row : {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start'
    },
    right : {
        alignItems: 'flex-end'
    },
    left : {
        alignItems: 'flex-start'
    },
    text : {
        fontFamily: fonts.regular,
        fontSize: sizes.small,
        color: colors.lightDark,
        marginBottom: 5
    }
})