import { StyleSheet, Text, View } from "react-native";
import { FONT_FAMILY_SPACEGROTEST_BOLD, FONT_FAMILY_SPACEGROTEST_REGULAR, TEXT_LARGE, TEXT_MID } from "../../constants/fonts";
import { PRIMARY } from "../../constants/colors";
import DeliveryCard from "../DeliveryCard";
import CustomText from "../CustomText";

function DeliveriesList(props) {
    const { activeDeliveriesCount = 5 } = props;
    return (
        <View style={styles.container}>
            <Text style={styles.manifestTitle}>MANIFEST</Text>
            <Text style={styles.activeDeliveriesText}>{activeDeliveriesCount} ACTIVE DELIVERIES IN YOUR SECTOR</Text>
            <DeliveryCard status="ACTIVE" amount={10} distance={5} />
            <View style={styles.avJobsContainer}>
                <CustomText styles={styles.pendingJobsText}>Available Jobs</CustomText>
                <DeliveryCard status="PENDING" amount={20} distance={10} />

            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    avJobsContainer: {
        marginTop: 10
    },
    pendingJobsText: {
        fontFamily: FONT_FAMILY_SPACEGROTEST_BOLD,
        fontSize: TEXT_MID,
        marginVertical: 10
    },
    manifestTitle: {
        marginBottom: 5,
        color: PRIMARY,
        fontFamily: FONT_FAMILY_SPACEGROTEST_REGULAR,
    },
    activeDeliveriesText: {
        marginBottom: 15,
        fontFamily: FONT_FAMILY_SPACEGROTEST_REGULAR,
    },
    cardStyle: {
        padding: 10
    },
    container: {
        padding: 25,
    },
})

export default DeliveriesList