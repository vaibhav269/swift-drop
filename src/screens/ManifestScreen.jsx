import { StyleSheet, View } from "react-native";
import SyncTimeoutCard from "../components/SyncTimeoutCard";

function ManifestScreen(){
    return (
        <View style={styles.screenContainer}>
            <SyncTimeoutCard/>
        </View>
    )
}

const styles = StyleSheet.create({
    screenContainer:{
        flex:1,
    }
})

export default ManifestScreen;