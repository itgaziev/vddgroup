import { config } from "./config";

export const connect = async(params, request) => {
    let send = await fetch(`${ config.url }${ request }`, {
        method: 'POST',
        headers: {
            Accept: 'application/json',
            'Content-Type' : 'application/json'
        },
        body: JSON.stringify({
            secret_key : config.secretKey,
            hash : params.hash,
            params : params.data
        })
    })      
    .catch((error) => {
        console.log('There has been a problem with your fetch operation: ' + error.message);
        return { message : 'There has been a problem with your fetch operation: ' + error.message, result : 'error' }
    })

    try {
       return await send.json()
    } catch (error) {
        //TODO : Compile error parse json
        console.log(send)
        console.log(error)
        return { message : 'Error compile json response: ' + error, result : 'error' }
    }
}