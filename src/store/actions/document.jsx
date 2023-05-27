import AsyncStorage from "@react-native-async-storage/async-storage"
import { DoucmentAPI } from "../../api"
import { actionType } from "../actionsType"
import { initialState } from "../initialState"

export const setDocumentState = dispatch => async (hash, docID) => {
    let rest = await DoucmentAPI.readDocument({
        hash : hash,
        docID : docID,
    })

    if(rest.result == 'ok') {
        let document = rest.data

        dispatch({
            type : actionType.SET_DOCUMENT,
            payload : {
                document : {
                    id : document.id,
                    access : document.access,
                    date : document.date,
                    status : document.status,
                    store_code : document.store_code,
                    totalCount : document.totalCount,
                    totalPrice : document.totalPrice,
                    type : document.type,
                    user_id : document.user_id
                }
            }
        })
    } else {
        dispatch({
            type : actionType.SET_DOCUMENT,
            payload : {
                document : null
            }
        }) 
    }

    return rest
}

export const updateDocumentSettings = dispatch => async(hash, data) => {
    let rest = await DoucmentAPI.updateDocument({
        hash : hash,
        data : data
    })

    if(rest.result == 'ok') {
        let document = rest.data

        dispatch({
            type : actionType.UPDATE_SETTINGS_DOC,
            payload : {
                document : document
            }
        })
    } else {
        dispatch({
            type : actionType.UPDATE_SETTINGS_DOC,
            payload : {
                document : null
            }
        }) 
    }

    return rest
}

export const setItemList = dispatch => (items) => {
    dispatch({
        type : actionType.SET_ITEM_LIST,
        payload : {
            items : items
        }
    }) 
}

export const updateItemList = dispatch => (product, state) => {
    const { items } = state

    items.map(item => {
        if(item.product_code === product.product_code && item.parameter_code === product.parameter_code) {
            item.count = parseFloat(product.count)
        }
    })

    dispatch({
        type : actionType.UPDATE_ITEM_LIST,
        payload : {
            items : items
        }
    })
}

export const addItemList = dispatch => (product, state) => {
    const { itemlist } = state
    let found = false
    itemlist.map(item => {
        if(item.product_code === product.product_code && item.parameter_code === product.parameter_code) {
            item.count += parseFloat(product.count)
            
            found = true
        }
    })

    if(!found) {
        itemlist.push(product)
    }

    dispatch({
        type : actionType.ADD_ITEM_LIST,
        payload : {
            itemlist : itemlist
        }
    })
}

export const removeItem = dispatch => (product, docID) => {
    
}