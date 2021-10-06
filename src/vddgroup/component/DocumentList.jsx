import Moment from 'moment'
import React from 'react'
import { Text, TouchableOpacity, StyleSheet, View } from 'react-native'

export const DocumentList = (props) => {
    const { type, id } = props.item
    
    const title = DocumentType[type] + '№' + id;
    const isAccess = () => {
        
    }

}