import { Image, StyleSheet } from "react-native"
import { GREY, WHITE } from "../../constants/colors"

function BottomTabIcon(props) {
    const { img, focused } = props
    return (
        <Image
            source={img}
            style={focused ? styles.focusedTabBarIcon : styles.tabBarIcon}
        />
    )
}

const styles = StyleSheet.create({
    tabBarIcon: {
        tintColor: GREY
    },
    focusedTabBarIcon: {
        tintColor: WHITE
    },
})

export default BottomTabIcon