import React from 'react'
import {View, Text, TouchableOpacity, StyleSheet, TextInput } from 'react-native'
import { AppContext } from '../../store'
import { colors, fonts, height, sizes, width } from '../../themes'

export const DocumentProductModal = (props) => {
    const {
        id,
        product_code,
        product_sku,
        product_name,
        product_counter,
        parameter_value,
        parameter_code,
        users,
        access,
        remove
    } = props
    const { state } = React.useContext(AppContext)

    const getTitle = () => (parameter_value == null) ? product_name : product_name + ' Хар(' + parameter_value +')'

    const getUserName = (userID) => {
        let username = '';
        state.users.map(user => {
            if(user.id == userID) username = user.name
        })

        return username
    }

    const removeView = () => (
        <TouchableOpacity style={ styles.btn } onPress={() => remove() }>
            <Text style={ styles.btnTxt}>Удалить товар</Text>
        </TouchableOpacity>
    )

    return (
        <View style={ styles.modal }>
            <View style={ [styles.row, { marginTop: 25, }] }>
                <Text style={ styles.smallText }>Артикул: { product_sku } </Text>
                <Text style={ styles.smallText }>Код: { product_code }</Text>
            </View>
            <Text style={ styles.title }>{ getTitle() }</Text>
            <View style={ styles.table }>
                <Text style={ styles.tableTitle }>Сканировано</Text>
                <View>
                    <View style={ styles.tableHead}>
                        <Text style={ styles.tableTh }>Имя пользователя</Text>
                        <Text style={ styles.tableTh }>Количество</Text>
                    </View>
                    {users.map((user, index) => {
                        return (
                            <View style={ styles.tableBody } key={index}>
                                <Text style={ styles.tableTd }>{ getUserName(user.user_id)}</Text>
                                <Text style={ styles.tableTd }>{ user.count} { product_counter}</Text>
                            </View>
                        )
                    })}
                </View>
            </View>
            { access == 2 ? removeView() : null }

        </View>
    )
}

export const DocumentProductEditModal = (props) => {
    const {
        id,
        product_code,
        product_sku,
        product_name,
        product_counter,
        parameter_value,
        parameter_code,
        count,
        saveProduct
    } = props
    const { state } = React.useContext(AppContext)
    const [quantity, setQuantity] = React.useState(count + '')

    const getTitle = () => (parameter_value == null) ? product_name : product_name + ' Хар(' + parameter_value +')'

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

    return (
        <View style={ styles.modal }>
        <View style={ [styles.row, { marginTop: 25, }] }>
            <Text style={ styles.smallText }>Артикул: { product_sku } </Text>
            <Text style={ styles.smallText }>Код: { product_code }</Text>
        </View>
        <Text style={ styles.title }>{ getTitle() }</Text>
        <View style={ styles.table }>
            <View style={ styles.quantity }>
                <TextInput
                    value={quantity}
                    style={ styles.input }
                    keyboardType = 'numeric'
                    onChangeText={ text => onChangeQuantity(text) }
                />
            </View>
        </View>
        <TouchableOpacity style={ [styles.btn, { backgroundColor: colors.primary }] } onPress={() => saveProduct(props, quantity)}>
                <Text style={ styles.btnTxt}>Сохранить</Text>
        </TouchableOpacity>
    </View>
    )
}

const styles = StyleSheet.create({
    modal : {
        paddingHorizontal: 15, 
        paddingBottom: 125,
        position: 'relative'
    },
    row : {
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    smallText : {
        fontFamily: fonts.regular,
        color: colors.lightDark,
        fontSize: sizes.small
    },
    title : {
        height: 45,
        fontFamily: fonts.regular,
        fontSize : sizes.medium,
        textAlign: 'center',
        marginVertical: 10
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
    btn : {
        position: 'absolute',
        left: 15,
        right: 15,
        bottom: 0,
        height: 35,
        backgroundColor: colors.cancel,
        borderRadius: 5,
        justifyContent: 'center',
        alignItems: 'center'
    },
    btnTxt : {
        color: colors.secondary,
        fontFamily: fonts.black,
        fontSize: sizes.medium
    },
    quantity: {
        justifyContent: 'center',
        alignItems: 'center'
    },
    input : {
        borderWidth: 1,
        borderRadius: 5,
        width: width * .5,
        textAlign: 'center',
        paddingVertical: 10,
        fontSize: sizes.medium,
        fontFamily: fonts.regular,
        borderColor: colors.lightDark,
        color: colors.dark
    }
})