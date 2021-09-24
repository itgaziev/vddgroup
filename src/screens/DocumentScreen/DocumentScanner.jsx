import React from 'react'
import {View, Text, TouchableOpacity, StyleSheet, FlatList, Dimensions, TextInput } from 'react-native'
import { BarCodeScanner } from 'expo-barcode-scanner'
import ActionSheet from "react-native-actions-sheet"
import { AppContext } from '../../store'
import { colors, fonts, GlobalStyle, height, sizes, width } from '../../themes'
import { Search } from '../../api'
import { SearchItemDocument } from '../../components/searchItem'
import { ModalItemDocument } from '../../components/modalItem'
import { EmptyList } from '../../components/document/emptyList'
import { Scanner } from '../../components/scanner'

const actionSheetRef = React.createRef()

export const DocumentScanner = (props) => {
    const { route, navigation } = props
    const { state, addItemList } = React.useContext(AppContext)

    const [hasPermission, setHasPermission] = React.useState(false)
    const [scanned, setScanned] = React.useState(false)
    const [ result, setResult ] = React.useState(null)
    const [ singleProduct , setSingleProduct ] = React.useState(null)
    const [ items, setItems ] = React.useState(null)

    const givePermissions = () => {
        (async () => {
            const { status } = await BarCodeScanner.requestPermissionsAsync()
            setHasPermission(status === 'granted')
        })()
    }

    const handleBarCodeScanned = async ({ type, data }) => {
        // console.log(data)
        setScanned(true)
        let rest = await Search.findByBarcode({hash : state.hash, query : data})
        if(rest.result == 'ok') {
            setItems(rest.data)
            if(rest.data.length === 1) {
                changeProduct(rest.data[0])
            } else {
                setResult(<ContentResult items={ rest.data } close={ clearResult } changeProduct={changeProduct} barcode={ data }/>)
            }
        } else {
            setResult(null)
        }
    }

    const scanner = () => {
        if(!hasPermission) {
            return (
                <View style={ styles.notaccess}>
                    <Text style={{ fontSize: 16, fontFamily: fonts.regular, color : colors.cancel }}>Нет доступа к камере</Text>
                    <TouchableOpacity style={ styles.giveAccessBtn} onPress={() => givePermissions() }>
                        <Text style={{ color: '#FFF' }}>Запросить разрешение</Text>
                    </TouchableOpacity>
                </View>
            )
        }
        return (
            <BarCodeScanner 
                onBarCodeScanned={scanned ? undefined : handleBarCodeScanned} 
                style={ styles.camera } 
            />
        )
    }

    const clearResult = () => {
        actionSheetRef.current?.hide()
        setResult(null)
        setScanned(false)
    }

    const changeProduct = (item) => {
        setSingleProduct(<ModalItemDocument {...item} addProduct={ addProduct } state={ state }/>)
        actionSheetRef.current?.show()
    }

    const addProduct = (product) => {
        addItemList(product, state)
        actionSheetRef.current?.hide()
        setResult(null)
        setScanned(false)
    }
    
    const btnScan = () => (
        <TouchableOpacity style={ styles.footerBtn } onPress={() => { setScanned(false) }}>
            <Text style={ styles.footerBtnTxt }>Сканировать</Text>
        </TouchableOpacity>
    )

    const onCloseAction = () => {
        if(result === null) setScanned(false)
    }


    
    React.useEffect(() => {
        givePermissions()
    }, [])

    return (
        <View style={{ flex: 1, backgroundColor: '#000'}}>
            <View style={ GlobalStyle.header }></View>
            <View style={ GlobalStyle.content }>
                <View style={ styles.scannerBox }>
                    <Scanner handleBarCodeScanned={ handleBarCodeScanned } styles={ styles } scanned={ scanned } />
                </View>
            </View>
            <View style={ GlobalStyle.footer }>
                <View style={ [GlobalStyle.footer, { paddingVertical: 15, paddingHorizontal: 15 } ]}>
                    { scanned ? btnScan() : <Text style={{ fontSize: sizes.big, color : colors.cancel, textAlign: 'center' }}>Поиск штрих кода</Text> }
                </View>
            </View>

            <View style={ styles.results }>
                { result }
            </View>

            <ActionSheet ref={actionSheetRef} onClose={() => onCloseAction() }>
                { singleProduct }
            </ActionSheet>
        </View>
    )
}

const ContentResult = (props) => {

    return (
        <View style={  styles.content }>
            <View style={[GlobalStyle.header, { 
                justifyContent: 'center',
                alignItems: 'center'
            }]}>
                <Text style={{
                    fontFamily: fonts.black,
                    fontSize: sizes.big
                }}>Найденные товары</Text>
            </View>
            <View style={[GlobalStyle.content]}>
                <FlatList
                    data={ props.items }
                    keyExtractor={ item => item.product_code + item.parameter_code }
                    renderItem={item => <SearchItemDocument { ...item.item } changeProduct={ props.changeProduct }/> }
                    ItemSeparatorComponent={() => <View style={{ height: 1}} /> }
                    ListEmptyComponent={() =>  <EmptyList text={ `Такого штрих кода нет в базе {${props.barcode}}` }/> }
                />
            </View>
            <TouchableOpacity style={[
                GlobalStyle.footer, { 
                    backgroundColor: colors.primary, 
                    justifyContent: 'center', 
                    alignItems: 'center'
                    }
                ]}
                onPress={() => props.close() }
            >
                <Text style={{ 
                    color: colors.secondary, 
                    fontSize: sizes.big, 
                    fontFamily : fonts.regular
                }}>
                    Закрыть
                </Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    notaccess : {
        paddingVertical: 15,
        alignItems: 'center'
    },
    giveAccessBtn : {
        marginVertical: 15,
        paddingVertical: 15,
        paddingHorizontal: 25,
        backgroundColor : colors.primary,
        borderRadius: 5
    },
    camera : {
        position : 'absolute',
        left: 0,
        right : 0,
        height: height,
        top: 0,
        width: width,
        zIndex: 1
    },
    scannerBox : {
        height: height * .4,
        backgroundColor: '#000',
        alignItems: 'center',
        overflow : 'hidden'
    },
    footerBtn : {
        backgroundColor: colors.primary,
        paddingHorizontal: 15,
        paddingVertical: 15,
        alignItems: 'center',
        justifyContent : 'center'
    },
    footerBtnTxt : {
        textAlign : 'center',
        fontFamily : fonts.regular,
        fontSize: sizes.big,
        color: colors.secondary
    },
    results : {
        position: 'absolute',
        top: height * .2,
        bottom: 0,
        right: 0,
        left: 0,
    },
    content : {
        flex: 1,
        backgroundColor: '#FFF',
        justifyContent: 'space-between'
    }
})