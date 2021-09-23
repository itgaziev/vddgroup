import React from "react"
import { SafeAreaView,  StyleSheet, Text, TouchableOpacity, View, Dimensions } from "react-native"
import { CommonActions, DrawerActions, useLinkBuilder} from "@react-navigation/native"
import { DrawerContentScrollView, DrawerItem } from "@react-navigation/drawer"
import { AppContext } from "../store"
import { fonts, sizes, colors, gaps } from "../themes"

const { height } = Dimensions.get('screen')

export const DrawerContent = (props) => {
    const buildLink = useLinkBuilder()
    const appContext = React.useContext(AppContext)

    const {
        state, 
        navigation, 
        descriptors, 
        itemStyle,
        labelStyle
    } = props

    const userLogout = async () => {
        await appContext.logout()
    }

    return (
        <SafeAreaView style={{ flex: 1 }}>
            <View style={ styles.header }>
                <Text style={ styles.title}>Пользователь: </Text>
                <Text style={ styles.subtitle }>{ appContext.state.username }</Text>
            </View>

            <DrawerContentScrollView {...props}>
                { state.routes.map((route, i) => {

                    const focused = i === state.index
                    const { title, drawerLabel, drawerIcon } = descriptors[route.key].options

                    return (
                        <DrawerItem
                            key={ route.key }
                            label={
                                drawerLabel !== undefined
                                ? drawerLabel
                                : title !== undefined
                                ? title
                                : route.name
                            }
                            icon={ drawerIcon }
                            focused={ focused }
                            activeTintColor={ colors.primary }
                            inactiveTintColor={ colors.dark }
                            activeBackgroundColor={ false }
                            inactiveBackgroundColor={ false }
                            labelStyle={[ labelStyle, { fontFamily : fonts.black }]}
                            style={ itemStyle }
                            to={ buildLink(route.name, route.params)}
                            onPress={() => {
                                navigation.dispatch({
                                    ...(focused ? DrawerActions.closeDrawer() : CommonActions.navigate(route.name))
                                })
                            }}
                        />
                    )

                })}
            </DrawerContentScrollView>
            <View style={ styles.bottom }>
                <TouchableOpacity onPress={() => appContext.logout() }>
                    <Text style={ styles.logout }>Выйти</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    title : {
        fontFamily: fonts.regular,
        fontSize: sizes.medium,
        color: colors.dark,
        marginTop: 45,
        marginLeft: gaps.big,
        paddingBottom: gaps.medium
    },
    subtitle : {
        fontFamily: fonts.black,
        color: colors.primary,
        fontSize: sizes.big,
        marginLeft: gaps.big
    },
    header : {
        marginHorizontal: 5,
        paddingBottom: 25,
        borderBottomWidth: 1,
        borderBottomColor: colors.dark
    },
    bottom : {
        marginHorizontal: gaps.big,
        paddingBottom: 25,
        height: height * 0.2,
        justifyContent: 'flex-end'
    },
    logout : {
        fontFamily: fonts.regular,
        color : colors.dark
    }
})