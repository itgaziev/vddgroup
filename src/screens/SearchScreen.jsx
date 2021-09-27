import React from 'react'
import { View, TextInput, FlatList, StyleSheet } from 'react-native'
import SelectDropdown from 'react-native-select-dropdown'
import ActionSheet from "react-native-actions-sheet"
import { SearchItemScanner } from '../components/searchItem'
import { EmptyList } from '../components/document'
import { Waiting } from '../components/waiting'
import { ModalItemScanner } from '../components/modalItem'
import { colors, fonts, GlobalStyle, icons, sizes, width } from '../themes'
import { AppContext } from '../store'
import { Search } from '../api'


const actionSheetRef = React.createRef()

export const SearchScreen = (props) => {
    const { route, navigation } = props
    const { state } = React.useContext(AppContext)
    const typeSearch = [
        { type : 'code', name : 'По коду'},
        { type : 'sku', name : 'По артикулу'},
        { type : 'name', name : 'По имени'},
        { type : 'barcode', name : 'По штрихкоду'},
    ]

    const [searchType, setSearchType] = React.useState(typeSearch[0])
    const [query, setQuery] = React.useState(null)
    const [items, setItems] = React.useState([])
    const [waiting, setWaiting] = React.useState(false)
    const [ singleProduct , setSingleProduct ] = React.useState(null)

    const handleQuery = (text) => {
        setQuery(text)
    }

    const searchItem = async () => {
        if(query === null) return
        setItems([])
        setWaiting(true)
        if(query.length) {
            let rest = null;
            switch(searchType.type) {
                case 'code':
                    rest = await Search.findByCode({hash : state.hash, query : query })
                    break;
                case 'sku':
                    rest = await Search.findBySku({hash : state.hash, query : query })
                    break;
                case 'name':
                    rest = await Search.findByName({hash : state.hash, query : query })
                    break;
                default:
                    rest = await Search.findByBarcode({hash : state.hash, query : query })
                    break;
            }
            if(rest !== null) {
                if(rest.result == 'ok') {
                    setItems(rest.data)
                }
            }
        } else {
            setItems([])
        }
        setWaiting(false)
    }


    const resultSearch = () => (
        <FlatList
            data={ items }
            keyExtractor={ item => item.product_code + item.parameter_code }
            renderItem={(item, index) => <SearchItemScanner { ...item.item } index={index} changeProduct={ changeProduct }/> }
            ItemSeparatorComponent={() => <View style={{ height: 1}} /> }
            ListEmptyComponent={() =>  <EmptyList text="Нечего не найдено" /> }
        />
    )

    const changeProduct = (item) => {
        setSingleProduct(<ModalItemScanner {...item} state={ state }/>)
        actionSheetRef.current?.show()
    }

    React.useEffect(() => {
        searchItem()
    }, [query])

    return (
        <View style={{ flex: 1 }}>
            <TextInput
                placeholder="Начните поиск с ввода ..."
                value={query}
                onChangeText={text => handleQuery(text)}
                onSubmitEditing={() => searchItem() }
                style={ styles.input }
            />
            <SelectDropdown
                data={ typeSearch }
                onSelect={(selectedItem, index) => setSearchType(selectedItem) }
                defaultValueByIndex={ 0 }
                buttonTextAfterSelection={(selectedItem, index) => { return selectedItem.name }}
                rowTextForSelection={(item, index) => { return item.name }}
                buttonStyle={ [GlobalStyle.dropdown] }
                buttonTextStyle={ [GlobalStyle.dropdownText ] }
                renderDropdownIcon={() => icons.down(18, colors.primary ) }
            />
            <View style={ styles.content }>
                { waiting ? <Waiting /> : resultSearch() }
            </View>

            <ActionSheet ref={actionSheetRef}>
                { singleProduct }
            </ActionSheet>
        </View>
    )
}

const styles = StyleSheet.create({
    input : {
        width: width,
        borderBottomWidth: 1,
        borderBottomColor: '#e5e5e5',
        paddingHorizontal: 15,
        paddingVertical: 15,
        fontFamily: fonts.regular,
        fontSize : sizes.big,
        backgroundColor: '#FFF',
    },
    content : {
        flex: 1,
        backgroundColor: '#FFF',
        marginTop: 15
    }
})