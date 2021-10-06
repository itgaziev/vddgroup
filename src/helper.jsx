import Moment from 'moment'
import { config } from './api'

export const Document = {
    getNameData : (document, state) => {
        const { userID } = state

        const namedata = {
            title : Document.getTitle(document.type, document.id),
            access : "Просмотр",
            status : "Новый",
            username : "Неизвестно",
            storename : "Не определено",
            totalCount : '0',
            totalPrice : '0 руб.'        
        }



        //TODO : set access name
        if(document.user_id == userID) namedata.access = 'Владелец'
        let access = JSON.parse(document.access)
        access.map(val => { if(val == userID) namedata.access = 'Изменения' })

        //TODO : set status name
        switch(document.status) {
            case '0': namedata.status = 'Новый'; break;
            case '1': namedata.status = 'Проведен'; break;
            case '2': namedata.status = 'В архиве'; break;
            default : namedata.status = 'Новый'; break;
        }

        //TODO : set username
        state.users.map(user => { if(user.id == document.user_id) namedata.username = user.name })

        //TODO : set store name
        state.stores.map(store => { if(store.store_code == document.store_code) namedata.storename = store.store_name })

        //TODO : set total 
        // namedata.totalCount = document.items.length
        // let totalPrice = 0;
        // document.items.map(item => {
        //     let countScan = 0
        //     item.users.map(user => {
        //         countScan += parseFloat(user.count)
        //     })
        //     let price = 0;
        //     let priceData = item.prices.find(x => x.price_code === config.price_code);
        //     if(priceData) {
        //         price = countScan * parseFloat(priceData.price)
        //     }
        //     totalPrice += price
        // })

        // namedata.totalPrice = Document.priceFormat(totalPrice) + ' руб.'
        return namedata
    },
    getStatusData : () => {
        return [
            { id : 0, name : 'Новый' },
            { id : 1, name : 'Проведен' },
            //{ id : 2, name : 'В архиве' },
        ]
    },
    getTitle : (type, id) => {
        switch(type) {
            case 'stock' : return 'Инвентаризация №' + id; break;
            case 'order' : return 'Заказ №' + id; break;
            case 'reciept' : return 'Приходная №' + id; break;
            case 'print' : return 'Печать этикеток №' + id; break;
            case 'print2' : return 'Печать цеников №' + id; break;
            default : return 'Неизвестный документ №' + id; break;
        }
    },
    formatDate : (date) => {
        return Moment(date).format('DD.MM.YYYY hh:mm')
    },
    priceFormat : (price) => {
        return parseFloat(price).toFixed(2).replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1 ')
    }
}