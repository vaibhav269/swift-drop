import { StyleSheet, View } from "react-native";
import Card from "../Card";
import Label from "../Label";
import CustomText from "../CustomText";
import { GREEN, MEHROON } from "../../constants/colors";
import { FONT_FAMILY_SPACEGROTEST_BOLD, FONT_FAMILY_SPACEGROTEST_REGULAR, TEXT_LARGE, TEXT_MID, TEXT_SMALL } from "../../constants/fonts";

function DeliveryCard(props) {
    const { status, amount, distance } = props
    return (
        <Card style={[styles.cardStyle, status === "ACTIVE" ? styles.cardStyleActive : styles.cardStylePending]}>
            <View>
                <View style={styles.row}>
                    <Label status={status}/>
                    <View>
                        <CustomText styles={styles.amount}>${amount}</CustomText>
                        <CustomText styles={styles.distance}>{distance} KM</CustomText>
                    </View>
                </View>
                <View style={styles.destinationContainer}>
                    <CustomText>Destination</CustomText>
                    <CustomText styles={styles.destinationAdd}>Destination Place</CustomText>
                </View>
                <View style={styles.pickupContainer}>
                    <CustomText>Pickup</CustomText>
                    <CustomText styles={styles.pickupAdd}>Pickup Place</CustomText>
                </View>
            </View>
        </Card>

    )
}

const styles = StyleSheet.create({
    destinationContainer:{
        marginTop: 5
    },
    destinationAdd:{
        fontSize: TEXT_LARGE,
        fontFamily: FONT_FAMILY_SPACEGROTEST_BOLD
    },
    pickupAdd:{
        fontSize: TEXT_LARGE,
        fontFamily: FONT_FAMILY_SPACEGROTEST_BOLD
    },
    pickupContainer:{
        marginTop: 5
    },
    amount:{
        color: GREEN,
        fontSize: TEXT_LARGE,
        fontFamily: FONT_FAMILY_SPACEGROTEST_BOLD
    },
    distance:{
        fontSize: TEXT_SMALL,
        fontFamily: FONT_FAMILY_SPACEGROTEST_REGULAR
    },
    cardStyle: {
        padding: 10,
        backgroundColor: "#F9F9F9",
        borderLeftWidth: 10,
    },
    cardStyleActive:{
        borderLeftColor: GREEN
    },
    cardStylePending:{
        borderLeftColor: MEHROON
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between'
    }
})

export default DeliveryCard