import { actionType } from "./actionsType"

export const appReducer = (state, action) => {
    const prevState = state
    switch(action.type) {
        case actionType.AUTH : return { ...state, ...action.payload }
        case actionType.RESET : return action.payload
        case actionType.SET_DOCUMENT : return { ...state, ...action.payload }
        case actionType.UPDATE_SETTINGS_DOC : return { ...state, ...action.payload }
        case actionType.SET_ITEM_LIST : return { ...state, itemlist : action.payload.items }
        case actionType.UPDATE_ITEM_LIST : return { ...state, itemlist : action.payload.items }
        case actionType.ADD_ITEM_LIST : return { ...state, itemlist : action.payload.itemlist }
        default: return state
    }
}