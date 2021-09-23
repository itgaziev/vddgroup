import React from 'react'
import { Dimensions, StyleSheet, View, TextInput, Image, Text } from 'react-native'
import { AppContext } from '../store'
import { btn, colors, fonts, images, themes } from '../themes'

const { width, height } = Dimensions.get('screen')

export const LoginScreen = (props) => {
    const [login, setLogin] = React.useState(null)
    const [password, setPassword] = React.useState(null)
    const [error, setError] = React.useState(null)
    const [isWait, setWait] = React.useState(false)
    const { state, auth } = React.useContext(AppContext)

    const authUser = async () => {
        setWait(true)
        let rest = await auth({ type : 'login', login: login, password : password})
        if(rest.result !== 'ok') {
            setTimeout(() => {
                setWait(false)
            }, 600)
        }
    }

    return (
        <View style={{ flex : 1}}>
            <View style={ styles.logo }>
                <Image source={ images.logo } />
            </View>
            <View style={ styles.form }>
                <Text style={ styles.error }>{ error }</Text>

                <TextInput
                    style={ styles.input }
                    placeholder="Введите логин ..."
                    value={ login }
                    onChangeText={ setLogin }
                    autoCapitalize={"none"}
                />

                <TextInput
                    style={ styles.input }
                    placeholder="Введите пароль ..."
                    value={password}
                    secureTextEntry={ true }
                    onChangeText={ setPassword }
                />

                { btn.enter(() => authUser(), 'Войти', isWait ) }
            </View>
            <View style={ styles.copyright }>
                <Text>© it-gaziev.ru 2021-2024</Text>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    logo : {
        height: height * .18,
        justifyContent: 'flex-end',
        alignItems: 'center'
    },
    form : {
        height: height * .6,
        paddingVertical: 15,
        paddingHorizontal: 30,
        paddingTop: 35
    },
    input : themes.input,
    copyright : {
        height: height * .1,
        justifyContent : 'flex-end',
        alignItems : 'center',
        paddingBottom : 5,
    },
    error : {
        textAlign : 'center',
        height: 45,
        marginBottom: 15,
        color: colors.cancel,
        fontFamily : fonts.regular
    }
})