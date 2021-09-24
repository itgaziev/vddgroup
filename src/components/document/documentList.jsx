import Moment from 'moment'
import React from 'react'
import { Text, TouchableOpacity, StyleSheet, View } from 'react-native'
import { Document } from '../../helper'
import { AppContext } from '../../store'
import { colors, fonts, gaps, height, sizes } from '../../themes'

Moment.locale('ru')

export const DocumentList = (props) => {
    const {item, navigation} = props
    const { state, setDocumentState } = React.useContext(AppContext)
    const {
        title,
        access,
        status,
        username,
        storename,
        totalCount,
        totalPrice,
    } = Document.getNameData(item, state)

    const setDocument = async() => {
        // let rest = await setDocumentState(state.hash, item.id)
        // if(rest.result == 'ok') 
        let accessUser = getAccess()
        navigation.navigate("DocumentRead", { 
            title : title, 
            docID : item.id, 
            access : accessUser, 
            hidden : accessUser !== 2, type : 'read' })
    }

    const getAccess = () => {
        let prevAccess = JSON.parse(item.access)
        if(item.user_id == state.userID) return 2
        return prevAccess.indexOf(state.userID) !== -1 ? 1 : 0
    }
    const date = Document.formatDate(item.date) 

    return (
        <TouchableOpacity key={item.id} style={ styles.box } onPress={() => setDocument() }>
            <Text style={ styles.title }>{ title }</Text>

            <View style={ styles.content }>
                <Text style={ styles.name }>Дата документа: { date }</Text>
                <Text style={ styles.name }>Склад: { storename }</Text>
                <Text style={ styles.name }>Товаров: { totalCount }</Text>
                <Text style={ styles.name }>Сумма: { totalPrice }</Text>
                <Text style={ styles.name }>Владелец: { username }</Text>
            </View>
            <View style={ styles.row }>
                <Text style={ styles.name }>Доступ: <Text style={ styles.value }>{ access }</Text></Text>
                <Text style={ styles.name }>Статус: <Text style={ styles.value }>{ status }</Text></Text>
            </View>
        </TouchableOpacity>
    )

}

const styles = StyleSheet.create({
    box : {
        flex: 1,
        borderWidth : 1,
        borderColor : colors.light,
        paddingVertical: gaps.medium,
        paddingHorizontal: gaps.medium,
        borderRadius: 5,
    },
    title : {
        height: 35,
        fontFamily: fonts.bold,
        fontSize : sizes.medium,
        textAlign: 'center'
    },
    content : {
        height : 100
    },
    row : {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginVertical: 10,
    },
    name : {
        fontFamily: fonts.regular,
        marginBottom: 5,
        color: colors.dark
    },
    value : {
        fontFamily: fonts.bold,
        color : colors.primary
    }
})