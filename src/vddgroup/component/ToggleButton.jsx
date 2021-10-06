import React from 'react'
import { Text, TouchableOpacity, StyleSheet } from 'react-native'
import { colors, fonts, width } from '../../themes'

export const ToggleButton = (props) => {
    const { dataToggle, defaultToggle, onHandler, styleActive, styleInActive, styleActiveText, styleInActiveText } = props
    const [ select, setSelect ] = React.useState(defaultToggle)

    React.useEffect(() => {
        onHandler(select)
    }, [select])

    return (
        <>
            {
                dataToggle.map((item, index) => (
                    <TouchableOpacity key={index} onPress={() => setSelect(item.id)} 
                    style={[styles.styleBtn, select === item.id ? 
                    { ...styles.styleActive, ...styleActive} 
                    : {...styles.styleInActive, ...styleInActive} 
                    ]}>
                        <Text 
                        style={[ styles.styleText, select === item.id ? 
                        {...styles.styleActiveText, ...styleActiveText} 
                        : { ...styles.styleInActiveText, ...styleInActiveText }
                        ]}>
                            { item.name }
                        </Text>
                    </TouchableOpacity>
                ))
            }
        </>
    )

}

const styles = StyleSheet.create({
    styleBtn : {
        width: width * 0.45,
        paddingHorizontal: 5,
        paddingVertical: 10,
        borderRadius: 5
    },
    styleText : {
        textAlign: 'center',
        fontFamily: fonts.regular,
    },
    styleActive : {
        backgroundColor: colors.primary,
    },
    styleInActive : {
        backgroundColor: colors.secondary,
    },
    styleActiveText : {
        color: colors.secondary
    },
    styleInActiveText : {
        color: colors.primary
    }
})