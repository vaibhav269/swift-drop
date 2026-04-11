import { Alert, Button, Image, StyleSheet, Text, View } from "react-native";
import Card from "../Card";
import { FONT_FAMILY_SPACEGROTEST_LIGHT, FONT_FAMILY_SPACEGROTEST_REGULAR, TEXT_LARGE } from "../../constants/fonts";
import { PRIMARY, WHITE } from "../../constants/colors";
import { LAST_SYNC, SYNC_TO_CONTINUE } from "../../constants/strings";

function SyncTimeoutCard(props) {
    const { lastSyncTimestamp = Date.now() } = props
    return (
        <View style={styles.container}>
            <Card style={styles.cardStyle}>
                <View style={styles.imgContainer}>
                    <Image source={require("../../../assets/images/sync.png")} style={styles.syncImg} />
                </View>
                <Text style={styles.syncLabelHead}>
                    {SYNC_TO_CONTINUE}
                </Text>
                <Text style={styles.lastSyncTime}>
                    {LAST_SYNC}: {lastSyncTimestamp}
                </Text>
                <View style={styles.buttonContainer}>
                    <Button color={PRIMARY} onPress={() => Alert.alert("HEYA")} title="INITIALIZE DATA SYNC" />
                </View>
            </Card>
        </View>
    )
}

const styles = StyleSheet.create({
    cardStyle: {
        padding: 25
    },
    container: {
        padding: 25,
    },
    syncLabelHead: {
        marginTop: 10,
        textAlign: 'center',
        fontFamily: FONT_FAMILY_SPACEGROTEST_REGULAR,
        fontSize: TEXT_LARGE
    },
    lastSyncTime: {
        fontFamily: FONT_FAMILY_SPACEGROTEST_LIGHT,
        textAlign: 'center',
    },
    imgContainer: {
        backgroundColor: PRIMARY,
        padding: 15,
        borderRadius: 10,
        alignSelf: 'center'
    },
    syncImg: {
        width: 30,
        height: 30,
        alignSelf: 'center',
        resizeMode: "contain",
        tintColor: WHITE
    },
    buttonContainer: {
        marginTop: 10,
        boxShadow: '0px 4px 2px rgba(0,0,0,0.1)',
    }
})

export default SyncTimeoutCard