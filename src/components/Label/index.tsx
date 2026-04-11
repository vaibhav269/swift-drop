import { StyleSheet, Text, View , Image} from "react-native";
import { GREEN, GREY, LIGHT_GREEN, MEHROON, WHITE } from "../../constants/colors";

const STATUS_MAP = {
    ACTIVE: {
        text: 'ACTIVE',
        imageSrc: require("../../../assets/images/active-icon.png")
    },
    PENDING: {
        text: 'PENDING',
        imageSrc: require("../../../assets/images/pending-icon.png")
    }
}

function Label(props) {
    const { style, status} = props
    const bgStyle = status === "ACTIVE" ? styles.activeContainer : styles.pendingContainer
    return (
        <View style={[styles.container,bgStyle,style]}>
            <Image style={styles.labelImg} source={STATUS_MAP[status].imageSrc}/>
            <Text style={styles.labelText}> {STATUS_MAP[status].text}</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    activeContainer:{
        backgroundColor: GREEN
    },
    pendingContainer:{
        backgroundColor: MEHROON
    },
    container:{
        flexDirection:'row',
        backgroundColor: GREY,
        paddingVertical: 5,
        paddingHorizontal: 10,
        borderRadius: 5,
        alignItems: 'center',
        alignSelf: 'center'
    },
    labelImg:{
        tintColor: WHITE,
        resizeMode: "contain",
    },
    labelText:{
        marginLeft: 5,
        color: WHITE
    }
})

export default Label