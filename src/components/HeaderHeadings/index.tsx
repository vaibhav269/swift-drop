import { Image, StyleSheet, Text, View } from "react-native"
import { SWIFT_DROP } from '../../constants/strings/index'
import { PRIMARY } from '../../constants/colors/index'
import { TEXT_LARGE } from '../../constants/fonts'

export const HeaderLeft = () => {
    return (
        <View style={styles.container}>
            <Image
                source={require('../../../assets/images/network.png')}
            />
            <Text style={styles.headerLeftText}>
                {SWIFT_DROP}
            </Text>
        </View>
    )
}

export const HeaderRight = () => {
    return (
        <View style={styles.headerRightContainer}>
            <Image
                source={require('../../../assets/images/wifi.png')}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        paddingLeft: 15,
        alignItems: "center"
    },
    headerLeftText: {
        color: PRIMARY,
        fontSize: TEXT_LARGE,
        fontFamily: "SpaceGrotesk-Bold",
        paddingLeft: 12
    },
    headerRightContainer:{
        paddingRight: 15
    }
})

