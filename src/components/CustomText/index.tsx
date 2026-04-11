import { StyleSheet, Text } from "react-native"
import { FONT_FAMILY_SPACEGROTEST_REGULAR } from "../../constants/fonts"

function CustomText(props) {
    const { children } = props
    return (
        <Text style={[styles.text, props.styles]}>
            {children}
        </Text>
    )
}

const styles = StyleSheet.create({
    text: {
        fontFamily: FONT_FAMILY_SPACEGROTEST_REGULAR
    }
})

export default CustomText