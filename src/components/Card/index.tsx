import { StyleSheet, View } from "react-native";
import { BG_GREY } from "../../constants/colors";

function Card(props){
    const {style} = props
    return (
        <View style = {[styles.container,style]}>
            {props.children}
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        padding: 10,
        borderRadius: 10,
        backgroundColor: BG_GREY,
        boxShadow: '0px 4px 2px rgba(0,0,0,0.1)',
    }
})

export default Card