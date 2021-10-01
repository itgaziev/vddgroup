import React from "react"
import { createDrawerNavigator } from "@react-navigation/drawer"
import { NavigationContainer } from "@react-navigation/native"
import * as Font from "expo-font"

import { AppContext } from "./store"
import { ArchiveStackScreen, HomeStackScreen, LoginStackScreen, OrderStackScreen, Print2StackScreen, PrintStackScreen, RecieptStackScreen, ScanStackScreen, StockStackScreen } from "./stacks"
import { expoFont } from "./themes"
import { SplashScreen } from "./screens"
import { DrawerContent } from "./components/drawer"

const NavigationApp = (props) => {
    const [isLoaded, setLoaded] = React.useState(false)
    const { state, auth } = React.useContext(AppContext)
    
    const initialApp = async() => {
        await Font.loadAsync(expoFont);
        await auth({ type : 'hash' })
        setTimeout(() => setLoaded(true), 600)
    }

    React.useEffect(() => {
        
      initialApp()

    }, [])

    if( !isLoaded ) return <SplashScreen />

    return (
        <NavigationContainer>
            { state.userID !== null ? <DrawerStackScreen /> : <LoginStackScreen /> }
        </NavigationContainer>
    )
}

export default NavigationApp

const DrawerStack = createDrawerNavigator()

const DrawerStackScreen = () => {
    return (
        <DrawerStack.Navigator screenOptions={{ headerShown: false}} drawerContent={ props => <DrawerContent {...props} />}>
            <DrawerStack.Screen name="HomeStack" component={HomeStackScreen} options={{ title: 'Все документы' }} />
            <DrawerStack.Screen name="StockStack" component={StockStackScreen} options={{ title: 'Инвентаризация' }} />
            <DrawerStack.Screen name="RecieptStack" component={RecieptStackScreen} options={{ title: 'Приходная наклодная' }} />
            <DrawerStack.Screen name="OrderStack" component={OrderStackScreen} options={{ title: 'Заказ поставщика' }} />
            <DrawerStack.Screen name="PrintStack" component={PrintStackScreen} options={{ title: 'Печать этикеток' }} />
            <DrawerStack.Screen name="Print2Stack" component={Print2StackScreen} options={{ title: 'Печать цеников' }} />
            <DrawerStack.Screen name="ScanStack" component={ScanStackScreen} options={{ title: 'Сканирование' }} />
            <DrawerStack.Screen name="ArchiveStack" component={ArchiveStackScreen} options={{ title: 'Архивы' }} />
        </DrawerStack.Navigator>
    )
}