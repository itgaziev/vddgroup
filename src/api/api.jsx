import AsyncStorage from "@react-native-async-storage/async-storage"
import { connect } from "./connect"

export const UserAPI = {
    checkAuthHash : async(hash) => {
        if(hash !== null) {
            let rest = await connect({
                data : { hash : hash }
            }, 'api/v1/user/checkAuthHash')

            if(rest.result == 'ok') return rest
        }

        return null
    },
    checkAuth : async({login, password}) => {
        let rest = await connect({
            data : {
                login : login,
                password : password
            }
        }, 'api/v1/user/checkAuth')

        return rest
    }
}

export const DoucmentAPI = {
    getDocuments : async({hash, type, userID = null}) => {
        let rest = await connect({
            hash : hash,
            data : {
                type : type,
                userID : userID
            }
        }, 'api/v1/document/getDocuments')

        return rest
    },
    readDocument : async({hash, docID}) => {
        let rest = await connect({
            hash : hash,
            data : {
                docID : docID
            }
        }, 'api/v1/document/readDocument')

        return rest
    },
    updateDocument : async({ hash, data }) => {
        let rest = await connect({
            hash : hash,
            data : {
                docID : data.docID,
                table : data.table
            }
        }, 'api/v1/document/updateDocument')

        return rest
    },
    createDocument : async({hash, data}) => {
        let rest = await connect({
            hash : hash,
            data : data
        }, 'api/v1/document/createDocument')
        //console.log(rest)
        return rest
    },
    updateItems : async({hash, userID, docID, data}) => {
        let rest = await connect({
            hash : hash,
            data : {
                docID : docID,
                userID : userID,
                items : data
            }
        }, 'api/v1/document/updateItems')
        //console.log(rest)
        return rest
    },
    removeItem : async({product_code, parameter_code, docID, hash}) => {
        let rest = await connect({
            hash : hash,
            data : {
                docID : docID,
                product_code : product_code,
                parameter_code : parameter_code
            }
        }, 'api/v1/document/removeItem')

        return rest
    },
    removeDocument : async({ hash, docID }) => {
        let rest = await connect({
            hash : hash,
            data : {
                docID : docID,
            }
        }, 'api/v1/document/removeDocument')
        //console.log(rest)
        return rest
    },
}

export const Search = {
    findByBarcode : async({hash, query}) => {
        let rest = await connect({
            hash : hash,
            data : {
                query : query
            }
        }, 'api/v1/search/findByBarcode')
        //console.log(rest)
        return rest
    },
    findByCode : async({hash, query}) => {
        let rest = await connect({
            hash : hash,
            data : {
                query : query
            }
        }, 'api/v1/search/findByCode')
        //console.log(rest)
        return rest
    },
    findBySku : async({hash, query}) => {
        let rest = await connect({
            hash : hash,
            data : {
                query : query
            }
        }, 'api/v1/search/findBySku')
        //console.log(rest)
        return rest
    },
    findByName : async({hash, query}) => {
        let rest = await connect({
            hash : hash,
            data : {
                query : query
            }
        }, 'api/v1/search/findByName')
        //console.log(rest)
        return rest
    },
}