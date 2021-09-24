import React from 'react'
import {View, Text, TouchableOpacity, StyleSheet, FlatList} from 'react-native'
import { BarCodeScanner } from 'expo-barcode-scanner'
import ActionSheet from "react-native-actions-sheet"
import { Search } from '../api/api'
import { colors, fonts, GlobalStyle, height, sizes, width } from '../themes'
import { ModalItemScanner } from '../components/modalItem'
import { AppContext } from '../store'
import { SearchItemScanner } from '../components/searchItem'
import { EmptyList } from '../components/document/emptyList'

const actionSheetRef = React.createRef()

export const ScanScreen = (props) => {
    const { state } = React.useContext(AppContext)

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
    
    const changeProduct = (item) => {
        setSingleProduct(<ModalItemScanner {...item} state={ state }/>)
        actionSheetRef.current?.show()
    }

    const onCloseAction = () => {
        if(result === null) setScanned(false)
    }
    
    const clearResult = () => {
        actionSheetRef.current?.hide()
        setResult(null)
        setScanned(false)
    }
    
    const btnScan = () => (
        <TouchableOpacity style={ styles.footerBtn } onPress={() => { if(scanned) setScanned(false) }}>
            <Text style={ styles.footerBtnTxt }>Сканировать</Text>
        </TouchableOpacity>
    )

    React.useEffect(() => {
        givePermissions()
    }, [])

    return (
        <View style={{ flex: 1, backgroundColor: '#000'}}>
            <View style={ GlobalStyle.header }></View>
            <View style={ GlobalStyle.content }>
                <View style={ styles.scannerBox }>
                    { scanner() }
                </View>
            </View>
            <View style={ [GlobalStyle.footer, { paddingVertical: 15, paddingHorizontal: 15 } ]}>
                { scanned ? btnScan() : <Text style={{ fontSize: sizes.big, color : colors.cancel, textAlign: 'center' }}>Поиск штрих кода</Text> }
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
                    renderItem={item => <SearchItemScanner { ...item.item } changeProduct={ props.changeProduct }/> }
                    ItemSeparatorComponent={() => <View style={{ height: 1}} /> }
                    ListEmptyComponent={() =>  <EmptyList text={ `Такого штрих кода нет в базе {${props.barcode}}` } /> }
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
        justifyContent : 'center',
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