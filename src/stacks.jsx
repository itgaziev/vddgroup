import React from "react"
import { createNativeStackNavigator } from "@react-navigation/native-stack"
import { HomeScreen, LoginScreen, StockScreen, RecieptScreen, ScanScreen, OrderScreen, PrintScreen } from "./screens"
import { Header, HeaderDetail } from "./components/header"
import { DocumentRead, DocumentSettings, DocumentCreate, DocumentEdit, DocumentScanner, DocumentSearch } from "./screens/DocumentScreen"
import { SearchScreen } from "./screens/SearchScreen"


const HomeStack = createNativeStackNavigator()
const LoginStack = createNativeStackNavigator()
const StockStack = createNativeStackNavigator()
const RecieptStack = createNativeStackNavigator()
const OrderStack = createNativeStackNavigator()
const PrintStack = createNativeStackNavigator()
const ScanStack = createNativeStackNavigator()



export const HomeStackScreen = (props) => {
    return (
        <HomeStack.Navigator>
            <HomeStack.Screen name="Home" component={HomeScreen} options={{ header: (props) => <Header {...props} />, title : 'VDD GROUP'}} />
            <HomeStack.Screen name="DocumentRead" component={DocumentRead} options={{ header: (props) => <HeaderDetail {...props} /> }}/>
            <HomeStack.Screen name="DocumentEdit" component={DocumentEdit} options={{ header: (props) => <HeaderDetail {...props} /> }}/>
            <HomeStack.Screen name="DocumentCreate" component={DocumentCreate} options={{ header: (props) => <HeaderDetail {...props} /> }}/>
            <HomeStack.Screen name="DocumentSettings" component={DocumentSettings} options={{ header: (props) => <HeaderDetail {...props} /> }}/>
            <HomeStack.Screen name="DocumentScanner" component={DocumentScanner} options={{ header: (props) => <HeaderDetail {...props} /> }}/>
            <HomeStack.Screen name="DocumentSearch" component={DocumentSearch} options={{ header: (props) => <HeaderDetail {...props} /> }}/>
        </HomeStack.Navigator>
    )
}

export const LoginStackScreen = (props) => {
    return (
        <LoginStack.Navigator  screenOptions={{ headerShown : false }}>
            <LoginStack.Screen name="Login" component={LoginScreen} />
        </LoginStack.Navigator>
    )
}

export const StockStackScreen = (props) => {
    return (
        <StockStack.Navigator>
            <StockStack.Screen name="Stock" component={StockScreen} options={{ header: (props) => <Header {...props} />, title : 'Инвентаризация'}}/>
            <StockStack.Screen name="DocumentRead" component={DocumentRead} options={{ header: (props) => <HeaderDetail {...props} /> }}/>
            <StockStack.Screen name="DocumentEdit" component={DocumentEdit} options={{ header: (props) => <HeaderDetail {...props} /> }}/>
            <StockStack.Screen name="DocumentCreate" component={DocumentCreate} options={{ header: (props) => <HeaderDetail {...props} /> }}/>
            <StockStack.Screen name="DocumentSettings" component={DocumentSettings} options={{ header: (props) => <HeaderDetail {...props} /> }}/>
            <StockStack.Screen name="DocumentScanner" component={DocumentScanner} options={{ header: (props) => <HeaderDetail {...props} /> }}/>
            <StockStack.Screen name="DocumentSearch" component={DocumentSearch} options={{ header: (props) => <HeaderDetail {...props} /> }}/>
        </StockStack.Navigator>
    )
}

export const RecieptStackScreen = (props) => {
    return (
        <RecieptStack.Navigator>
            <RecieptStack.Screen name="Reciept" component={RecieptScreen} options={{ header: (props) => <Header {...props} />, title : 'Приходная наклодная'}}/>
            <RecieptStack.Screen name="DocumentRead" component={DocumentRead} options={{ header: (props) => <HeaderDetail {...props} /> }}/>
            <RecieptStack.Screen name="DocumentEdit" component={DocumentEdit} options={{ header: (props) => <HeaderDetail {...props} /> }}/>
            <RecieptStack.Screen name="DocumentCreate" component={DocumentCreate} options={{ header: (props) => <HeaderDetail {...props} /> }}/>
            <RecieptStack.Screen name="DocumentSettings" component={DocumentSettings} options={{ header: (props) => <HeaderDetail {...props} /> }}/>
            <RecieptStack.Screen name="DocumentScanner" component={DocumentScanner} options={{ header: (props) => <HeaderDetail {...props} /> }}/>
            <RecieptStack.Screen name="DocumentSearch" component={DocumentSearch} options={{ header: (props) => <HeaderDetail {...props} /> }}/>
        </RecieptStack.Navigator>
    )
}

export const OrderStackScreen = (props) => {
    return (
        <OrderStack.Navigator>
            <OrderStack.Screen name="Order" component={OrderScreen} options={{ header: (props) => <Header {...props} />, title : 'Заказ поставщика'}}/>
            <OrderStack.Screen name="DocumentRead" component={DocumentRead} options={{ header: (props) => <HeaderDetail {...props} /> }}/>
            <OrderStack.Screen name="DocumentEdit" component={DocumentEdit} options={{ header: (props) => <HeaderDetail {...props} /> }}/>
            <OrderStack.Screen name="DocumentCreate" component={DocumentCreate} options={{ header: (props) => <HeaderDetail {...props} /> }}/>
            <OrderStack.Screen name="DocumentSettings" component={DocumentSettings} options={{ header: (props) => <HeaderDetail {...props} /> }}/>
            <OrderStack.Screen name="DocumentScanner" component={DocumentScanner} options={{ header: (props) => <HeaderDetail {...props} /> }}/>
            <OrderStack.Screen name="DocumentSearch" component={DocumentSearch} options={{ header: (props) => <HeaderDetail {...props} /> }}/>
        </OrderStack.Navigator>
    )
}

export const PrintStackScreen = (props) => {
    return (
        <PrintStack.Navigator>
            <PrintStack.Screen name="Print" component={PrintScreen} options={{ header: (props) => <Header {...props} />, title : 'Товары на печать'}}/>
            <PrintStack.Screen name="DocumentRead" component={DocumentRead} options={{ header: (props) => <HeaderDetail {...props} /> }}/>
            <PrintStack.Screen name="DocumentEdit" component={DocumentEdit} options={{ header: (props) => <HeaderDetail {...props} /> }}/>
            <PrintStack.Screen name="DocumentCreate" component={DocumentCreate} options={{ header: (props) => <HeaderDetail {...props} /> }}/>
            <PrintStack.Screen name="DocumentSettings" component={DocumentSettings} options={{ header: (props) => <HeaderDetail {...props} /> }}/>
            <PrintStack.Screen name="DocumentScanner" component={DocumentScanner} options={{ header: (props) => <HeaderDetail {...props} /> }}/>
            <PrintStack.Screen name="DocumentSearch" component={DocumentSearch} options={{ header: (props) => <HeaderDetail {...props} /> }}/>
        </PrintStack.Navigator>
    )
}

export const ScanStackScreen = (props) => {
    return (
        <ScanStack.Navigator>
            <ScanStack.Screen name="Scan" component={ScanScreen} options={{ header: (props) => <Header {...props} showRight={ false } right="scan"/> , title : 'Сканирование'}} />
            <ScanStack.Screen name="Search" component={SearchScreen} options={{ header: (props) => <Header {...props} showRight={ false } right="search"/> , title : 'Поиск'}} />
        </ScanStack.Navigator>
    )
}