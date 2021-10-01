import React from 'react'
import {View, StyleSheet, FlatList, TouchableOpacity, Text } from 'react-native'
import ActionSheet from "react-native-actions-sheet"
import { DoucmentAPI } from '../../api'

import { DocumentProductEditModal, EmptyList, ItemList } from '../../components/document'
import { Waiting } from '../../components/waiting'
import { Document } from '../../helper'
import { AppContext } from '../../store'
import { colors, fonts, GlobalStyle, icons, sizes } from '../../themes'

const actionSheetRef = React.createRef()

export const DocumentEdit = (props) => {
    const [ isLoaded, setLoaded ]= React.useState(false)
    const { route, navigation } = props
    const { state, setDocumentState, setItemList } = React.useContext(AppContext)
    const [editProduct, setEditProduct] = React.useState(null)
    const initialApp = async () => {
        setLoaded(false)

        let rest = await setDocumentState(state.hash, route.params.docID)
        let prevItems = []
        rest.data.items.map(item => {
            let user = item.users.find(x => x.user_id === state.userID)
            if(user !== undefined) {
                prevItems.push({
                    item_id : item.id,
                    parameter_code : item.parameter_code,
                    parameter_value : item.parameter_value,
                    prices : item.prices,
                    product_code : item.product_code,
                    product_sku : item.product_sku,
                    product_name : item.product_name,
                    product_counter : item.product_counter,
                    stock : item.stock,
                    count : user.count,
                    price : user.price
                })
            }
        })

        setItemList(prevItems)
        setLoaded(true)
    }

    const changeProduct = (product) => {
        setEditProduct(<DocumentProductEditModal {...product} saveProduct={ saveProduct }/> )
        actionSheetRef.current?.setModalVisible()
    }

    const saveProduct = (product, quantity) => {
        setItemList(state.itemlist.map(item => (item.product_code === product.product_code && item.parameter_code === product.parameter_code) ? Object.assign(item, { count : quantity}) : item))
        actionSheetRef.current?.hide()
    }

    const handleSave = async () => {
        let rest = await DoucmentAPI.updateItems({
            hash : state.hash,
            userID : state.userID,
            docID : state.document.id,
            data : state.itemlist
        })
        //console.log(rest)
        if(rest.result == 'ok') {
            let title = Document.getTitle(state.document.type, state.document.id)
            let accessUser = getAccess()
            navigation.navigate("DocumentRead", { 
                title : title, 
                docID : state.document.id, 
                access : accessUser, 
                hidden : accessUser !== 2, type : 'read' })

            //navigation.navigate("DocumentRead", { title : title, docID : state.document.id })
        }
    }

    const getAccess = () => {
        let prevAccess = JSON.parse(state.document.access)
        if(state.document.user_id == state.userID) return 2
        return prevAccess.indexOf(state.userID) !== -1 ? 1 : 0
    }

    React.useEffect(() => {
        initialApp()
    }, [])

    if(!isLoaded) return <Waiting />

    return (
        <View style={{ flex : 1 }}>
            <View style={ [GlobalStyle.header, { 
                flexDirection : 'row', 
                justifyContent: 'flex-end', 
                alignItems: 'center',
                paddingHorizontal: 15,
                }] }>
                <TouchableOpacity style={ styles.btnIcon } onPress={() => navigation.navigate('DocumentScanner', {
                    title : 'Сканнер товаров',
                    docID : state.document.id,
                    hidden : false,
                    type : 'scan'
                })}>
                    { icons.scan(24, colors.primary )}
                </TouchableOpacity>
                <TouchableOpacity style={ styles.btnIcon } onPress={() => navigation.navigate('DocumentSearch', {
                    title : 'Поиск товаров',
                    docID : state.document.id,
                    hidden : false,
                    type : 'search'
                })}>
                    { icons.search(24, colors.primary )}
                </TouchableOpacity>
            </View>
            <View style={ [GlobalStyle.content, { backgroundColor: '#FFF' }] }>
                <FlatList
                    data={ state.itemlist }
                    keyExtractor={ item => item.parameter_code + item.product_code }
                    renderItem={item => <ItemList { ...item.item } {...props} storeCode={ state.document.store_code } changeProduct={ changeProduct } userEditID={ state.userID } /> }
                    ItemSeparatorComponent={() => <View style={{ height: 1}} /> }
                    ListEmptyComponent={() =>  <EmptyList /> }
                />
            </View>
            <View style={ GlobalStyle.footer }>
                <TouchableOpacity style={ styles.save} onPress={() => handleSave() }>
                    <Text style={ styles.saveText }>Сохранить товары</Text>
                </TouchableOpacity>
            </View>

            <ActionSheet ref={actionSheetRef}>
                { editProduct }
            </ActionSheet>
        </View>
    )

}

const styles = StyleSheet.create({
    save : {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 55,
        backgroundColor: colors.primary,
        justifyContent: 'center',
        alignItems: 'center'
    },
    saveText : {
        fontSize: sizes.medium,
        fontFamily: fonts.bold,
        color: colors.secondary
    },
    btnIcon : {
        marginHorizontal: 5,
        paddingHorizontal: 10,
        paddingVertical: 10
    }
})