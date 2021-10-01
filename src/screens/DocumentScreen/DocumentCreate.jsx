import React from 'react'
import { StyleSheet, View, Text, FlatList, TouchableOpacity } from 'react-native'
import SelectDropdown from 'react-native-select-dropdown'
import { DoucmentAPI } from '../../api'
import { UserItem } from '../../components/userAcess'

import { Waiting } from '../../components/waiting'
import { AppContext } from '../../store'
import { colors, fonts, GlobalStyle, icons, sizes } from '../../themes'

export const DocumentCreate = (props) => {
    const { route, navigation } = props
    const [isLoaded, setLoaded ] = React.useState(false)
    const [store, setStore] = React.useState(null)
    const [access, setAccess] = React.useState([])
    const { state } = React.useContext(AppContext)

    const getName = () => {
        const { type } = route.params
        switch (type) {
            case 'stock' : return 'инвентаризация'
            case 'order' : return 'заказ'
            case 'reciept' : return 'приходной накладной'
            default : return ''
        }
    }

    const getTitle = (id) => {
        const { type } = route.params
        switch(type) {
            case 'stock' : return 'Инвентаризация №' + id; break;
            case 'order' : return 'Заказ №' + id; break;
            case 'reciept' : return 'Приходная №' + id; break;
            default : return 'Неизвестный документ №' + id; break;
        }
    }

    const addAccess = () => {
        let prevAccess = [];
        state.users.map(user => {
            if(state.userID !== user.id) {
                prevAccess.push({
                    id : user.id,
                    name : user.name,
                    access : 0
                })
            }
        })

        setAccess(prevAccess)
    }
    const toggleAccess = (userID) => {
        setAccess(access.map(item => (item.id == userID ? Object.assign(item, { access : item.access ? 0 : 1}) : item)))
    }

    const createDocument = async () => {
        if(store === null) return false
        const { type } = route.params
        let arAccess = []
        access.map(item => {
            if(item.access == 1) arAccess.push(item.id)
        });

        const table = {
            type : type,
            user_id : state.userID,
            store_code : store.store_code,
            access : arAccess,
            status : 0,
        }

        console.log(table)
        let rest = await DoucmentAPI.createDocument({hash : state.hash, data : table})
        if(rest.result == 'ok') {
            const { docID } = rest.data
            //navigation.navigate("DocumentRead", { title : getTitle(docID), docID : docID, hidden : false })
            navigation.popToTop()
        }
    }
    
    const accessUser = () => (
        <View style={ styles.label }>
            <Text style={ styles.labelTitle }>Доступ: </Text>
            <FlatList
                data={access}
                keyExtractor={ item => item.id}
                renderItem={(item, index) => <UserItem item={item.item} index={index} handle={toggleAccess} /> }
            />
        </View>        
    )
    
    React.useEffect(() => {
        addAccess()
        setStore(state.stores[0])
        setTimeout(() => setLoaded(true), 600)
    }, [])

    if(!isLoaded) return <Waiting />

    return (
        <View style={{ flex: 1 }}>
            <View style={ styles.content }>
                <View style={ styles.head }>
                    <Text style={ styles.title }>Создание { getName() }</Text>
                </View>

                <View style={ styles.label }>
                    <Text style={ styles.labelTitle }>Склад: </Text>
                    <SelectDropdown
                        data={ state.stores }
                        onSelect={(selectedItem, index) => { setStore(selectedItem) }}
                        defaultValueByIndex={ 0 }
                        defaultButtonText="Выберите склад"
                        buttonTextAfterSelection={(selectedItem, index) => { return selectedItem.store_name }}
                        rowTextForSelection={(item, index) => { return item.store_name }}
                        buttonStyle={ [GlobalStyle.dropdown] }
                        buttonTextStyle={ [GlobalStyle.dropdownText ] }
                        renderDropdownIcon={() => icons.down(18, colors.primary ) }
                    />
                </View>
                { route.params.type == 'stock' ? accessUser() : null }


                <TouchableOpacity style={ styles.save } onPress={() => createDocument() }>
                    <Text style={ styles.saveText }>Создать</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    content : { flex : 1},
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
    }
})