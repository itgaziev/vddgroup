import AsyncStorage from "@react-native-async-storage/async-storage"
import { UserAPI } from "../../api"
import { actionType } from "../actionsType"
import { initialState } from "../initialState"

export const auth = dispatch => async (params) => {
    let rest = null
    if(params.type == 'hash') {
        //TODO : auth type hash
        let hash = await AsyncStorage.getItem('hash')
        rest = await UserAPI.checkAuthHash(hash)
    }

    if(params.type == 'login') {
        //TODO : auth type login / password
        rest = await UserAPI.checkAuth(params)

    }
    if(rest !== null) {
        let payload = { message : rest.message }
        if(rest.result == 'ok') {
            await AsyncStorage.setItem('hash', rest.data.hash)
            payload = {
                userID : rest.data.userID,
                hash : rest.data.hash,
                level : rest.data.level,
                username : rest.data.username,
                stores : rest.data.stores,
                prices : rest.data.prices,
                users : rest.data.users,
                message : rest.message
            }
        }
        
        dispatch({
            type : actionType.AUTH,
            payload : payload
        })

        return { message : rest.message, result : rest.result }
    } else {

        dispatch({
            type : actionType.RESET,
            payload : initialState
        })

        return { message : 'Неизвестная ошибка', result : 'error' }
    }
}

export const logout = dispatch => async() => {
    await AsyncStorage.removeItem('hash')
    dispatch({
        type : actionType.RESET,
        payload : initialState
    })
}