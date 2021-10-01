import React from "react"
import { View, Text, TouchableOpacity, StyleSheet, FlatList } from 'react-native'
import { DoucmentAPI } from "../api"
import { DocumentList, EmptyList } from "../components/document"
import { Waiting } from "../components/waiting"
import { AppContext } from "../store"
import { colors, fonts, GlobalStyle, sizes, width } from "../themes"

export const ArchiveScreen = (props) => {
    const { route, navigation } = props

    const [ documents, setDocuments ] = React.useState([])
    const [ isLoaded, setLoaded ] = React.useState(false)

    const { state } = React.useContext(AppContext)

    const initialApp = async() => {
        setLoaded(false)

        //TODO : Load documents
        let rest = await DoucmentAPI.getDocuments({ hash : state.hash, type : 'archive', userID : state.userID })
        if(rest.result == 'ok') {
            if(rest.data.length) {
                setDocuments(rest.data)
            } else {
                setDocuments([])
            }
        }

        setLoaded(true)
    }

    React.useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            initialApp()
        })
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
                    data={ documents }
                    keyExtractor={ item => (item.id).toString() }
                    renderItem={item => <DocumentList item={ item.item } {...props} /> }
                    ItemSeparatorComponent={() => <View style={{ height: 5}} /> }
                    ListEmptyComponent={() =>  <EmptyList /> }
                    refreshing={ !isLoaded }
                    onRefresh={ initialApp }
                />
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    filterIn : {
        backgroundColor: colors.primary,
        width: width * 0.45,
        paddingHorizontal: 5,
        paddingVertical: 10,
        borderRadius: 5
    },
    filterOut : {
        backgroundColor: colors.secondary,
        width: width * 0.45,
        paddingHorizontal: 5,
        paddingVertical: 10,
        borderRadius: 5
    },
    filterTxtIn : {
        textAlign: 'center',
        fontFamily: fonts.regular,
        color: colors.secondary
    },
    filterTxtOut : {
        textAlign: 'center',
        fontFamily: fonts.regular,
        color: colors.primary
    },
    textCreate : {
        fontSize: sizes.big,
        fontFamily: fonts.black,
        color: colors.secondary
    }
})