import createDataContext from "./createDataContext"
import { initialState } from "./initialState"
import { appReducer } from "./reducer"

import { auth, logout, setDocumentState, updateDocumentSettings, setItemList, updateItemList, addItemList } from "./actions"


export const { Context, Provider } = createDataContext(appReducer, { auth, logout, setDocumentState, updateDocumentSettings, setItemList, updateItemList, addItemList }, initialState)