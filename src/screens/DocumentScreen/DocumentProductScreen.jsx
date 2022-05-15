import React from 'react'
import { View, Text, StyleSheet, TextInput } from 'react-native'
import { TouchableOpacity } from 'react-native-gesture-handler'
import { config, DoucmentAPI } from '../../api'
import { TablePrice, TableStore } from '../../components/modalItem'
import { Waiting } from '../../components/waiting'
import { AppContext } from '../../store'
import { colors, fonts, sizes, width } from '../../themes'


export const DocumentProductScreen = (props) => {
    const { route, navigation } = props
    const { itemID } = route.params
    const { state } = React.useContext(AppContext)

    const [isLoaded, setLoaded] = React.useState(false)
    const [data, setData] = React.useState(null)
    const [quantity, setQuantity] = React.useState('0')

    const initialApp = async() => {
        let rest = await DoucmentAPI.getItem({
            hash : state.hash,
            itemID : itemID
        })
        setData(rest.data)
        setQuantity((rest.data.count).toString())
        setLoaded(true)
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

    const setItem = async() => {
        let price_store = 0

        data.prices.map(item => {
            if(item.price_code === config.price_code) {
                price_store = parseFloat(item.price)
            }
        })

        const item = {
            hash : state.hash,
            itemID: itemID,
            count : parseFloat(quantity),
            price : price_store
        }

        let rest = await DoucmentAPI.setItem(item)

        setTimeout(() => {
            if(rest.result == 'ok') {
                navigation.goBack()
            } else {
                alert(rest.message);
            }
        }, 1000)
    }

    const removeItem = async() => {
        let rest = await DoucmentAPI.removeItem({
            itemID: itemID,
            hash : state.hash
        })
        setTimeout(() => {
            if(rest.result == 'ok') {
                navigation.goBack()
            } else {
                alert(rest.message);
            }
        }, 1000)
    }
    
    React.useEffect(() => {
        return () => {
            setData([])
            setQuantity('0')
        };
    }, []);

    React.useEffect(() => {
        console.log('init')
        initialApp()
    }, [])

    if(!isLoaded) return <Waiting />


    return (
        <View style={{ flex: 1 }}>
            <View style={ styles.row }>
                <Text style={{ fontSize: sizes.small }}>Код товара: { data.product_code }</Text>
                <Text style={{ fontSize: sizes.small }}>Артикул: { data.product_sku }</Text>
            </View>

            <Text style={ styles.title }>{ data.product_name }</Text>
            <View style={{ flex: 1}}>
                <View style={ styles.quantity }>
                    <Text style={{ fontSize: sizes.small }}>Изменить количество</Text>
                    <TextInput
                        style={ styles.quantityInput }
                        keyboardType='numeric'
                        value={(quantity).toString()}
                        onChangeText={ text => onChangeQuantity(text) }
                    />
                </View>
                <View style={{ paddingHorizontal: 15 }}>
                    <TableStore stores={ state.stores } stock={ data.stock } productCounter={ data.product_counter } />
                    <TablePrice prices={ state.prices } pricesProduct={ data.prices } level={ state.level } />
                </View>
            </View>
            <View style={ styles.footer }>
                <TouchableOpacity style={ [styles.btn, { backgroundColor: colors.cancel} ]} onPress={() => removeItem() }>
                    <Text style={ styles.btnText }>Удалить</Text>
                </TouchableOpacity>
                <TouchableOpacity style={ [styles.btn, { backgroundColor: colors.primary} ]} onPress={() => setItem() }>
                    <Text style={ styles.btnText }>Сохранить</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    row : {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 15,
        paddingHorizontal: 15
    },
    title : {
        textAlign: 'center',
        fontFamily: fonts.bold,
        fontSize: sizes.big,
        marginVertical: 15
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
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 25,
        paddingVertical: 15,
        backgroundColor: '#FFF'
    },
    btn : {
        paddingVertical: 15,
        backgroundColor: '#333',
        width: width * .4,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 5,
    },
    btnText : {
        fontSize: sizes.medium,
        color: '#FFF',
        fontFamily: fonts.bold
    },
})