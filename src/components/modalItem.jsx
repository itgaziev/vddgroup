import React from 'react'
import {View, Text, TextInput, TouchableOpacity, StyleSheet} from 'react-native'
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

    const storeView = (store, index) => {
        let count = 0;
        stock.map(value => {
            if(value.store_code == store.store_code) count = value.count
        })

        return <Text key={index} style={ { fontSize: sizes.small } }>{ store.store_name + ': ' }<Text style={ GlobalStyle.primaryText }>{count + ' ' + product_counter}</Text></Text>
    }

    const priceView = (price, index) => {
        let priceNum = 0;
        prices.map(value => {
            if(value.price_code == price.price_code) priceNum = value.price
        })

        return <Text key={index} style={ { fontSize: sizes.small } }>{ price.price_name + ': ' } <Text style={ GlobalStyle.primaryText }>{ Document.priceFormat(priceNum) + ' руб.' }</Text></Text>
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
        let count = 0
        state.itemlist.map(item => {
            if(item.product_code == product_code && item.parameter_code === parameter_code) {
                count = item.count
            }
        })

        return count
    }

    const addProductHandle = () => {
        const item = {
            prices : prices,
            stock : stock,
            product_code : product_code,
            parameter_code : parameter_code,
            parameter_value : parameter_value,
            product_sku : product_sku,
            product_counter : product_counter,
            product_name : product_name,
            count : parseFloat(quantity),
            price : price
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
            <View style={ styles.row }>
                <View style={ styles.left }>
                    {
                        state.stores !== null ? state.stores.map((store, index) => {
                            return storeView(store, index)
                        }) : null
                    }
                </View>
                <View style={ styles.right }>
                    {
                        state.prices !== null ? state.prices.map((price, index) => {
                            if(config.price_code == price.price_code && state.level < 1) return null
                            return priceView(price, index)
                        }) : null
                    }
                </View>
            </View>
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

    const storeView = (store, index) => {
        let count = 0;
        stock.map(value => {
            if(value.store_code == store.store_code) count = value.count
        })

        return <Text key={index} style={ { fontSize: sizes.small } }>{ store.store_name + ': ' }<Text style={ GlobalStyle.primaryText }>{count + ' ' + product_counter}</Text></Text>
    }

    const priceView = (price, index) => {
        let priceNum = 0;
        prices.map(value => {
            if(value.price_code == price.price_code) priceNum = value.price
        })

        return <Text key={index} style={ { fontSize: sizes.small } }>{ price.price_name + ': ' } <Text style={ GlobalStyle.primaryText }>{ Document.priceFormat(priceNum) + ' руб.' }</Text></Text>
    }

    return (
        <View style={ styles.item }>
            <View style={ styles.row }>
                <Text style={{ fontSize: sizes.small }}>Код товара: { product_code }</Text>
                <Text style={{ fontSize: sizes.small }}>Артикул: { product_sku }</Text>
            </View>
            <Text style={ styles.title }>{ getTitle() }</Text>
            <View style={ styles.row }>
                <View style={ styles.left }>
                    {
                        state.stores !== null ? state.stores.map((store, index) => {
                            return storeView(store, index)
                        }) : null
                    }
                </View>
                <View style={ styles.right }>
                    {
                        state.prices !== null ? state.prices.map((price, index) => {
                            if(config.price_code == price.price_code && state.level < 1) return null
                            return priceView(price, index)
                        }) : null
                    }
                </View>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    item : {
        paddingVertical: 15,
        paddingHorizontal: 15,
        height: height * .6,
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
        height: 45,
        marginVertical: 30,
        overflow: 'hidden'
    },
    quantity: {
        flex: 1,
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
})