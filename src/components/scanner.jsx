import React from 'react'
import { View, Text, TouchableOpacity, Vibration } from 'react-native'
import { BarCodeScanner } from 'expo-barcode-scanner'
import { colors, fonts } from '../themes'

export const Scanner = (props) => {
    const { handleBarCodeScanned, scanned, styles } = props
    const [hasPermission, setHasPermission] = React.useState(false)

    const givePermissions = () => {
        (async () => {
            const { status } = await BarCodeScanner.requestPermissionsAsync()
            setHasPermission(status === 'granted')
        })()
    }
    
    const eventFoundBarcode = (e) => {
        Vibration.vibrate(200)
        handleBarCodeScanned(e)
    }

    React.useEffect(() => {
        givePermissions()
    }, [])

    if(!hasPermission) {
        return (
            <View style={ styles.notaccess}>
                <Text style={{ fontSize: 16, fontFamily: fonts.regular, color : colors.cancel }}>Нет доступа к камере</Text>
                <TouchableOpacity style={ styles.giveAccessBtn } onPress={() => givePermissions() }>
                    <Text style={{ color: '#FFF' }}>Запросить разрешение</Text>
                </TouchableOpacity>
            </View>
        )
    }
    return (
        <BarCodeScanner 
            onBarCodeScanned={scanned ? undefined : eventFoundBarcode} 
            style={ styles.camera } 
        />
    )
}