import React from 'react'
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native'
import { DoucmentAPI } from '../api'
import { DocumentList, EmptyList } from '../components/document'
import { Waiting } from '../components/waiting'
import { AppContext } from '../store'
import { colors, fonts, GlobalStyle, sizes, width } from '../themes'


export const RecieptScreen = (props) => {
    const { route, navigation } = props
    const [ documents, setDocuments ] = React.useState([])
    const [ status, setStatus ] = React.useState(0)
    const [ isLoaded, setLoaded ] = React.useState(false)

    const { state } = React.useContext(AppContext)

    const initialApp = async() => {
        setLoaded(false)

        //TODO : Load documents
        let rest = await DoucmentAPI.getDocuments({ hash : state.hash, type : 'reciept' })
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
        initialApp()
    }, [])

    if(!isLoaded) return <Waiting />

    return (
        <View style={{ flex : 1 }}>
            <View style={ [GlobalStyle.header, { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center'} ]}>
                <TouchableOpacity 
                    style={ status == '0' ? styles.filterIn : styles.filterOut }
                    onPress={() => setStatus('0')}
                >
                    <Text style={ status == '0' ? styles.filterTxtIn : styles.filterTxtOut }>Новые</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                    style={ status == '1' ? styles.filterIn : styles.filterOut }
                    onPress={() => setStatus('1')}
                >
                    <Text style={ status == '1' ? styles.filterTxtIn : styles.filterTxtOut }>Проведенные</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                    style={ status == '2' ? styles.filterIn : styles.filterOut }
                    onPress={() => setStatus('2')}
                >
                    <Text style={ status == '2' ? styles.filterTxtIn : styles.filterTxtOut }>Архивы</Text>
                </TouchableOpacity>
            </View>
            <View style={ [GlobalStyle.content, { backgroundColor: '#FFF'}] }>
                <FlatList
                    data={ documents.filter(item => item.status == status)}
                    keyExtractor={ item => (item.id).toString() }
                    renderItem={item => <DocumentList item={ item.item } {...props} /> }
                    ItemSeparatorComponent={() => <View style={{ height: 5}} /> }
                    ListEmptyComponent={() =>  <EmptyList /> }
                    refreshing={ !isLoaded }
                    onRefresh={ initialApp }
                />
            </View>
            <View style={ [GlobalStyle.footer, { }] }>
                <TouchableOpacity style={ GlobalStyle.bottomButton } onPress={() => navigation.navigate("DocumentCreate", { title : 'Создание документ', hidden : true, type : 'reciept' })}>
                    <Text style={ styles.textCreate }>Создать документ</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    filterIn : {
        backgroundColor: colors.primary,
        width: width * 0.3,
        paddingHorizontal: 5,
        paddingVertical: 10,
        borderRadius: 5
    },
    filterOut : {
        backgroundColor: colors.secondary,
        width: width * 0.3,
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