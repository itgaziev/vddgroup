import React from 'react'
import {StyleSheet, View, Text, TouchableOpacity, FlatList} from 'react-native'
import ActionSheet from "react-native-actions-sheet"

import { DoucmentAPI } from '../../api'
import { DocumentProductModal, EmptyList, ItemList } from '../../components/document'
import { Waiting } from '../../components/waiting'
import { Document } from '../../helper'
import { AppContext } from '../../store'
import { colors, GlobalStyle, icons } from '../../themes'

const actionSheetRef = React.createRef()

export const DocumentRead = (props) => {
    const { route, navigation } = props
    const { docID, access } = route.params
    const { state, setDocumentState } = React.useContext(AppContext)
    const [ isLoaded, setLoaded ] = React.useState(false)
    const [ modalContent, setModalContent ]= React.useState(null)
    const [ total, setTotal ] = React.useState({ price : '0 руб.', count : '0' })
    const initialApp = async () => {
        setLoaded(false)
        let rest = await setDocumentState(state.hash, docID)
        if(rest.result !== 'ok') {
            //TODO : error compile

        } else {
            let namedata = Document.getNameData(rest.data, state)
            setTotal({
                price : namedata.totalPrice,
                count : namedata.totalCount
            })
        }

        setLoaded(true)
    }

    const changeProduct = (product) => {
        setModalContent( <DocumentProductModal {...product} access={ access } remove={() => removeItem(product)}/> )
        actionSheetRef.current?.setModalVisible()
    }

    const removeItem = async({ product_code, parameter_code}) => {
        actionSheetRef.current?.hide()
        setModalContent(null)
        setLoaded(false)

        let rest = await DoucmentAPI.removeItem({
            product_code : product_code,
            parameter_code : parameter_code,
            docID : docID,
            hash : state.hash
        })
        initialApp()
    }

    const viewEdit = () => (
        <TouchableOpacity style={ styles.edit} onPress={() => navigation.navigate("DocumentEdit", { title : 'Список товаров', hidden : true, type : 'stock', docID : docID }) }>
            { icons.edit(40, colors.primary ) }
        </TouchableOpacity>
    )

    const unsubscribe = navigation.addListener('focus', () => {
        initialApp()
    })

    React.useEffect(() => {
        return unsubscribe
    }, [navigation])

    React.useEffect(() => {
        initialApp()
    }, [])

    if(!isLoaded) return <Waiting />

    return (
        <View style={{ flex : 1 }}>
            <View style={ [GlobalStyle.content, { backgroundColor: '#FFF'}] }>
                <FlatList
                    data={ state.document.items }
                    keyExtractor={ item => (item.id).toString() }
                    renderItem={item => <ItemList { ...item.item } {...props} storeCode={ state.document.store_code } changeProduct={ changeProduct } /> }
                    ItemSeparatorComponent={() => <View style={{ height: 1}} /> }
                    ListEmptyComponent={() =>  <EmptyList /> }
                    refreshing={ !isLoaded }
                    onRefresh={ initialApp }
                />
            </View>
            <View style={ [GlobalStyle.footer, { height: 80, position: 'relative', justifyContent: 'center', paddingVertical: 15, paddingHorizontal: 15 }] }>
                { access !== 0 && state.document.status == 0 ? viewEdit() : null }

                <Text style={ styles.text }>Сумма документа: <Text>{ total.price }</Text> </Text>
                <Text style={ styles.text }>Товаров: <Text>{ total.count }</Text> </Text>
            </View>
            <ActionSheet ref={actionSheetRef}>
                { modalContent }
            </ActionSheet>
        </View>
    )
}

const styles = StyleSheet.create({
    text : {
        fontSize : 14,
        marginBottom: 5
    },
    edit : {
        position: 'absolute',
        right: 15,
        top: 20,
        zIndex: 1
    }
})