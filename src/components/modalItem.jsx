import React from 'react'
import {View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView} from 'react-native'
import { config } from '../api'
import { Document } from '../helper'
import { colors, fonts, GlobalStyle, height, sizes, width } from '../themes'

export const ModalItemDocument = (props) => {
    const { 
        product_name,
        parameter_value,
        parameter_code,
        stock,
        product_code,
        product_sku,
        product_counter,
        prices,
        scan,
        addProduct,
        state
    } = props
    const [ quantity, setQuantity ] = React.useState("")
    const [ price, setPrice ] = React.useState(null)
    const getTitle = () => {
        if(parameter_value !== null) {
            return product_name + ' Хар(' + parameter_value + ')'
        }

        return product_name
    }

    const onChangeQuantity = (text) => {
        let newText = '';
        let numbers = '0123456789.';
        
        for (var i=0; i < text.length; i++) {
            if(numbers.indexOf(text[i]) > -1 ) {
                newText = newText + text[i];
                if(text[i]=="."){
                  numbers = '0123456789'
                }
            }
            else {
                // your call back function
                alert("Пожалуйста укажите числовое или дробное значение");
                return;
            }
        }

        setQuantity( newText )
    }

    const getCountScan = () => {
        let count = scan
        // state.itemlist.map(item => {
        //     if(item.product_code == product_code && item.parameter_code === parameter_code) {
        //         count = item.count
        //     }
        // })

        return count
    }

    const addProductHandle = () => {
        let price_store = 0;

        prices.map(item => {
            if(item.price_code === config.price_code) {
                price_store = parseFloat(item.price)
            }
        })

        const item = {
            hash : state.hash,
            docID : state.document.id,
            product_code : product_code,
            parameter_code : parameter_code,
            count : parseFloat(quantity) + parseFloat(scan),
            price : price_store
        }

        addProduct(item)
    }

    React.useEffect(() => setQuantity('1'), [])

    return (
        <View style={ styles.item }>
            <View style={ styles.row }>
                <Text style={{ fontSize: sizes.small }}>Код товара: { product_code }</Text>
                <Text style={{ fontSize: sizes.small }}>Артикул: { product_sku }</Text>
            </View>
            <Text style={ styles.title }>{ getTitle() }</Text>
            <View style={ styles.quantity }>
                <Text style={{ fontSize: sizes.small }}>Сканированно: { getCountScan() }</Text>
                <TextInput
                    style={ styles.quantityInput }
                    keyboardType='numeric'
                    value={(quantity).toString()}
                    onChangeText={ text => onChangeQuantity(text) }
                    onSubmitEditing={() => addProductHandle() }
                />
                <TouchableOpacity style={ styles.add } onPress={() => addProductHandle() }>
                    <Text style={ styles.addText }>Добавить</Text>
                </TouchableOpacity>
            </View>
            <ScrollView style={styles.scrollView}>
                <TableStore stores={ state.stores } stock={ stock } productCounter={ product_counter } />
                <TablePrice prices={ state.prices } pricesProduct={ prices } level={ state.level } />
            </ScrollView>
        </View>
    )
}


export const ModalItemScanner = (props) => {
    const { 
        product_name,
        parameter_value,
        parameter_code,
        stock,
        product_code,
        product_sku,
        product_counter,
        prices,
        state
    } = props

    const getTitle = () => {
        if(parameter_value !== null) {
            return product_name + ' Хар(' + parameter_value + ')'
        }

        return product_name
    }

    return (
        <View style={ styles.item }>
            <View style={ styles.row }>
                <Text style={{ fontSize: sizes.small }}>Код товара: { product_code }</Text>
                <Text style={{ fontSize: sizes.small }}>Артикул: { product_sku }</Text>
            </View>
            <Text style={ styles.title }>{ getTitle() }</Text>
            <ScrollView style={styles.scrollView}>
                <TableStore stores={ state.stores } stock={ stock } productCounter={ product_counter } />
                <TablePrice prices={ state.prices } pricesProduct={ prices } level={ state.level } />
            </ScrollView>
        </View>
    )
}

export const TablePrice = (props) => {
    const { prices, pricesProduct, level} = props 

    if(prices === null) return null

    return (
        <View style={ styles.table }>
            <Text style={ styles.tableTitle }>Цены</Text>
            <View>
                <View style={ styles.tableHead}>
                    <Text style={ styles.tableTh }>Категория цен</Text>
                    <Text style={ styles.tableTh }>Цена</Text>
                </View>
                {
                    prices.map((price, index) => {
                        if(config.price_code == price.price_code && parseInt(level) < 1) return null
                        let filter = pricesProduct.filter(value => value.price_code == price.price_code)
                        let priceNum = 0
                        if(filter.length) priceNum =filter[0].price

                        return (
                            <View style={ styles.tableBody } key={index}>
                                <Text style={ styles.tableTd }>{ price.price_name }</Text>
                                <Text style={ styles.tableTd }>{ Document.priceFormat(priceNum) + ' руб.'  }</Text>
                            </View>                            
                        )
                    })
                }
            </View>
        </View>
    )
}

export const TableStore = (props) => {
    const { stores, stock, productCounter } = props 

    if(stores === null) return null

    return (
        <View style={ styles.table }>
            <Text style={ styles.tableTitle }>Склады</Text>
            <View>
                <View style={ styles.tableHead}>
                    <Text style={ styles.tableTh }>Имя склада</Text>
                    <Text style={ styles.tableTh }>Количество</Text>
                </View>
                {
                    stores.map((store, index) => {
                        let filter = stock.filter(value => value.store_code == store.store_code)
                        let count = 0
                        if(filter.length) count = filter[0].count

                        return (
                            <View style={ styles.tableBody } key={index}>
                                <Text style={ styles.tableTd }>{ store.store_name }</Text>
                                <Text style={ styles.tableTd }>{ count + ' ' + productCounter }</Text>
                            </View>                            
                        )
                    })
                }
            </View>
        </View>
    )    
}

const styles = StyleSheet.create({
    item : {
        paddingVertical: 15,
        paddingHorizontal: 15,
        height: height * .5,
    },
    row : {
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    right: {
        alignItems: 'flex-end'
    },
    title : {
        textAlign: 'center',
        fontFamily: fonts.regular,
        fontSize: sizes.medium,
        marginVertical: 15,
        overflow: 'hidden'
    },
    quantity: {
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 15
    },
    quantityInput : {
        marginTop: 25,
        borderRadius: 5,
        borderWidth: 1,
        borderColor: colors.lightDark,
        width: width * 0.8,
        textAlign: 'center',
        paddingVertical: 5,
        paddingHorizontal: 15,
        fontFamily: fonts.bold
    },
    add: {
        marginTop: 25,
        width: width * 0.8,
        backgroundColor: colors.primary,
        paddingVertical: 10,
        paddingHorizontal: 15,
        borderRadius: 5,
    },
    addText: {
        color: '#FFF',
        fontFamily: fonts.bold,
        fontSize: 18,
        textAlign: 'center'
    },
    table : {
        paddingVertical: 10,
    },
    tableTitle: {
        fontFamily: fonts.regular,
        fontSize: sizes.medium,
        marginBottom: 10
    },
    tableHead: {
        backgroundColor: colors.primary,
        flexDirection: 'row'
    },
    tableTh : {
        color: colors.secondary,
        flex: .5,
        borderWidth: 1,
        borderColor: colors.lightDark,
        paddingHorizontal: 10,
        paddingVertical: 5,
        fontSize: sizes.small,
        fontFamily: fonts.regular
    },
    tableBody: {
        flexDirection: 'row',
    },
    tableTd: {
        flex: .5,
        borderWidth: 1,
        borderColor: colors.lightDark,
        paddingHorizontal: 10,
        paddingVertical: 5,
        fontSize: sizes.small,
        fontFamily: fonts.regular
    },
    scrollView : {
        height: height * 0.2
    }
})