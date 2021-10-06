import React from 'react'
import {StyleSheet, View, Text, TouchableOpacity, FlatList, ActivityIndicator} from 'react-native'
import ActionSheet from "react-native-actions-sheet"

import { DoucmentAPI } from '../../api'
import { DocumentProductModal, EmptyList, ItemList, ItemListOptimizate } from '../../components/document'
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
    const [ page, setPage] = React.useState(0)
    const [items, setItems] = React.useState([])
    const [end, setEnd] = React.useState(false)
    const [loadItem, setLoadItem] = React.useState(false)

    const initialApp = async () => {
        setItems([])
        setEnd(false)
        setLoadItem(false)
        setLoaded(false)
        let rest = await setDocumentState(state.hash, docID)
        if(rest.result !== 'ok') {
            //TODO : error compile

            setLoaded(true)
        } else {
            setTotal({
                price : rest.data.totalPrice,
                count : rest.data.totalCount
            })
            setItems(rest.data.items)
            //lazyLoadReset()
            setLoaded(true)
        }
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

    const unsubscribe = navigation.addListener('focus', () => {
        initialApp()
    })

    const lazyLoadReset = async() => {
        if(!loadItem) {
            setLoadItem(true)
            let nextPage = 0
            let rest = await DoucmentAPI.loadItems({
                hash : state.hash,
                docID : docID,
                page : nextPage
            })
            console.log(rest.message)
            if(rest.data !== undefined) {
                if(rest.data.length) {
                    setItems(rest.data)
                } else {
                    setEnd(true)
                }
            }
            setPage(nextPage)
            setLoadItem(false)
        }
    }

    const lazyLoad = async() => {
        //console.log(items.length)
        if(!end && !loadItem) {
            setLoadItem(true)
            let nextPage = parseInt(page) + 1
            setPage(nextPage)
            //console.log(nextPage)
            let rest = await DoucmentAPI.loadItems({
                hash : state.hash,
                docID : docID,
                page : nextPage
            })
            console.log(rest.message)

            if(rest.data !== undefined) {
                if(rest.data.length) {
                    setItems(items.concat(rest.data))
                } else {
                    setEnd(true)
                }

            }
            setLoadItem(false)
        }
    }

    const header = () => (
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
    )

    const footerLoader = () => (
        <View style={{ height: 45, justifyContent: 'center', alignItems: 'center' }}>
            { end ? <Text>Конец результата</Text> : <ActivityIndicator size="large" color="#333" />}
            
        </View>
    )

    React.useEffect(() => {
        return () => {
            setItems([])
            setEnd(false)
            setLoadItem(false)
            setLoaded(false)
        };
    }, []);

    React.useEffect(() => {
        return unsubscribe
    }, [navigation])

    // React.useEffect(() => {
    //     initialApp()
    // }, [])

    if(!isLoaded) return <Waiting />

    return (
        <View style={{ flex : 1 }}>
            { access !== 0 && state.document.status == 0 ? header() : null }

            <View style={ [GlobalStyle.content, { backgroundColor: '#FFF'}] }>
                <FlatList
                    data={ items }
                    keyExtractor={ item => (item.id).toString() }
                    renderItem={(item, index) => <ItemListOptimizate index={index} item={ item.item } {...props} storeCode={ state.document.store_code } changeProduct={ changeProduct } /> }
                    ItemSeparatorComponent={() => <View style={{ height: 1}} /> }
                    ListEmptyComponent={() =>  <EmptyList /> }       
                    refreshing={ !isLoaded }
                    onRefresh={ initialApp }
                />
            </View>
            <View style={ [GlobalStyle.footer, { height: 80, position: 'relative', justifyContent: 'center', paddingVertical: 15, paddingHorizontal: 15 }] }>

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
    },
    btnIcon : {
        marginHorizontal: 5,
        paddingHorizontal: 10,
        paddingVertical: 10
    }
})