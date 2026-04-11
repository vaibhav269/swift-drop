import { StyleSheet, View } from 'react-native';
import SyncTimeoutCard from '../components/SyncTimeoutCard';
import DeliveriesList from '../components/DeliveriesList';

function ManifestScreen() {
  const isSynced = true;
  return (
    <View style={styles.screenContainer}>
      {isSynced ? <DeliveriesList /> : <SyncTimeoutCard />}
    </View>
  );
}

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
  },
});

export default ManifestScreen;