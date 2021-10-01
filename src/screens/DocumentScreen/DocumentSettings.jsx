import React from 'react'
import { Text, View, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native'
import SelectDropdown from 'react-native-select-dropdown'

import { DoucmentAPI } from '../../api'
import { UserItem } from '../../components/userAcess'
import { Waiting } from '../../components/waiting'
import { Document } from '../../helper'
import { AppContext } from '../../store'
import { colors, fonts, GlobalStyle, icons, sizes } from '../../themes'

export const DocumentSettings = (props) => {
    const { route, navigation } = props
    const { docID } = route.params
    const { state, updateDocumentSettings } = React.useContext(AppContext)
    
    const [ isLoaded, setLoaded ] = React.useState(false)
    const [ store, setStore ] = React.useState(null)
    const [ access, setAccess ] = React.useState([])
    const [ status, setStatus ] = React.useState(null)
    const [ dataname, setDataname] = React.useState({})

    const initialApp = async() => {
        setLoaded(false)
        setDataname(Document.getNameData(state.document, state))
        let storeChange = {}
        state.stores.map(item => {
            if(item.store_code == state.document.store_code) storeChange = item
        })
        setStore(storeChange)
        setStatus(parseInt(state.document.status))

        let prevAccess = []
        let parseAccess = JSON.parse(state.document.access)
        state.users.map(user => {
            if(user.id !== state.document.user_id) {
                prevAccess.push({
                    id : user.id,
                    name : user.name,
                    access : parseAccess.indexOf(user.id) != -1 ? 1 : 0
                })
            }
        })
        setAccess(prevAccess)

        setLoaded(true)
    }

    const getStoreIndex = () => {
        let index = 0;
        state.stores.map((item, i) => {
            if(state.document.store_code == item.store_code) index = i
        })

        return index
    }

    const toggleAccess = (userID) => {
        setAccess(access.map(item => (item.id == userID ? Object.assign(item, { access : item.access ? 0 : 1}) : item)))
    }

    const saveSettings = async() => {
        let arAccess = []
        access.map(item => {
            if(item.access == 1) arAccess.push(item.id)
        });

        const table = {
            access : arAccess,
            store_code : store.store_code,
            status : status
        }

        await updateDocumentSettings(state.hash, { docID : docID, table : table })
        navigation.goBack()
    }

    const accessUser = () => (
        <View style={ styles.label }>
            <Text style={ styles.labelTitle }>Доступ: </Text>
            <FlatList
                data={access}
                keyExtractor={ item => item.id}
                renderItem={(item, index) => <UserItem item={item.item} index={index} handle={toggleAccess} /> }
                style={ styles.listUser }
            />
        </View>
    )

    const aproveModalRemove = () => {
        Alert.alert(
            "Удаление документа",
            "Вы уверены что хотите удалить документ?",
            [
              {
                text: "Отмена",
                onPress: () => console.log("Cancel Pressed"),
                style: "cancel"
              },
              { text: "Да", onPress: () => removeDocument() }
            ]
        );
    }

    const removeDocument = async() => {
        let rest = await DoucmentAPI.removeDocument({ hash : state.hash, docID : docID })
        if(rest.result == 'ok') {
            //navigation.navigate("DocumentRead", { title : getTitle(docID), docID : docID })
            navigation.popToTop()
        }
    }

    React.useEffect(() => {
        initialApp()
    }, [])


    if(!isLoaded) return <Waiting />

    return (
        <View style={{ flex: 1 }}>
            <View style={ styles.content }>
                <View style={ [styles.head, { position: 'relative' }] }>
                    <Text style={ styles.title }>{ dataname.title }</Text>
                    <TouchableOpacity style={ styles.remove } onPress={() => aproveModalRemove() }>
                        { icons.trash(24, colors.cancel) }
                    </TouchableOpacity>
                </View>

                <View style={ styles.label }>
                    <Text style={ styles.labelTitle }>Статус документа: </Text>
                    <SelectDropdown
                        data={ Document.getStatusData() }
                        onSelect={(selectedItem, index) => { setStatus(selectedItem.id) }}
                        defaultValueByIndex={ status }
                        defaultButtonText="Выберите новый статус"
                        buttonTextAfterSelection={(selectedItem, index) => { return selectedItem.name }}
                        rowTextForSelection={(item, index) => { return item.name }}
                        buttonStyle={ [GlobalStyle.dropdown] }
                        buttonTextStyle={ [GlobalStyle.dropdownText ] }
                        renderDropdownIcon={() => icons.down(18, colors.primary ) }
                    />
                </View>
                <View style={ styles.label }>
                    <Text style={ styles.labelTitle }>Склад: </Text>
                    <SelectDropdown
                        data={ state.stores }
                        onSelect={(selectedItem, index) => { setStore(selectedItem) }}
                        defaultValueByIndex={ getStoreIndex() }
                        buttonTextAfterSelection={(selectedItem, index) => { return selectedItem.store_name }}
                        rowTextForSelection={(item, index) => { return item.store_name }}
                        buttonStyle={ [GlobalStyle.dropdown] }
                        buttonTextStyle={ [GlobalStyle.dropdownText ] }
                        renderDropdownIcon={() => icons.down(18, colors.primary ) }
                    />
                </View>
                
                { state.document.type == 'stock' ? accessUser() : null }

                <TouchableOpacity style={ styles.save } onPress={() => saveSettings() }>
                    <Text style={ styles.saveText }>Сохранить настройки</Text>
                </TouchableOpacity>
            </View>
        </View>
    )

}

const styles = StyleSheet.create({
    content : {
        flex: 1,
        paddingBottom: 60
    },
    head: {
        flexDirection: 'column',
        backgroundColor: colors.light,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 15,
        paddingHorizontal: 15,
        height: 55,
    },
    title : {
        fontFamily: fonts.black,
        fontSize: sizes.medium
    },
    label: {
        paddingHorizontal: 15,
        marginTop : 15,
    },
    labelTitle : {
        paddingBottom: 10,
        fontFamily: fonts.bold,
        fontSize: sizes.medium
    },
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
    remove : {
        position: 'absolute',
        right: 15,
        top: 0,
        bottom: 0,
        alignItems: 'center',
        justifyContent: 'center'
    }
})