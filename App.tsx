import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import ManifestScreen from './src/screens/ManifestScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import ScanScreen from './src/screens/ScanScreen';
import SyncScreen from './src/screens/SyncScreen';
import { createStaticNavigation } from '@react-navigation/native';
import { HeaderLeft, HeaderRight } from './src/components/HeaderHeadings';
import { StyleSheet, Text } from 'react-native';
import { FONT_FAMILY_SPACEGROTEST_BOLD, TEXT_SMALL } from './src/constants/fonts';
import { GREY, PRIMARY, WHITE } from './src/constants/colors';
import BottomTabIcon from './src/components/BottomTabIcon';

function App() {
  const BottomTabNavigator = createBottomTabNavigator({
    initialRouteName: 'Manifest',
    screenOptions: {
      headerTitle: "",
      headerLeft: HeaderLeft,
      headerRight: HeaderRight,
      tabBarStyle: {
        height: 90,
      },
      sceneStyle:{
        backgroundColor: WHITE
      },
      tabBarActiveBackgroundColor: PRIMARY,
      tabBarLabel: (props) => {
        return (
          <Text style={props.focused ? styles.focusedTabBarLabelStyle : styles.tabBarLabelStyle}>
            {props.children}
          </Text>
        );
      }
    },
    screens: {
      Manifest: {
        screen: ManifestScreen,
        options: {
          tabBarIcon: (props) => <BottomTabIcon {...props} img={require('./assets/images/manifest.png')} />
        },
      },
      Scan: {
        screen: ScanScreen,
        options: {
          tabBarIcon: (props) => <BottomTabIcon {...props} img={require('./assets/images/scan.png')} />
        }
      },
      Sync: {
        screen: SyncScreen,
        options: {
          tabBarIcon: (props) => <BottomTabIcon {...props} img={require('./assets/images/sync.png')} />
        }
      },
      Profile: {
        screen: ProfileScreen,
        options: {
          tabBarIcon: (props) => <BottomTabIcon {...props} img={require('./assets/images/profile.png')} />
        }
      }
    }
  });

  const Navigation = createStaticNavigation(BottomTabNavigator);
  return (
    <Navigation />
  );
}

const styles = StyleSheet.create({
  tabBarLabelStyle: {
    color: GREY,
    fontSize: TEXT_SMALL,
    fontFamily: FONT_FAMILY_SPACEGROTEST_BOLD,
  },
  focusedTabBarLabelStyle: {
    color: WHITE,
    fontSize: TEXT_SMALL,
    fontFamily: FONT_FAMILY_SPACEGROTEST_BOLD,
  }
})

export default App;
