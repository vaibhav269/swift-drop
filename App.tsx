import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import ManifestScreen from './src/screens/ManifestScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import ScanScreen from './src/screens/ScanScreen';
import SyncScreen from './src/screens/SyncScreen';
import { createStaticNavigation } from '@react-navigation/native';
import { HeaderLeft, HeaderRight } from './src/components/HeaderHeadings';
import { Image, StyleSheet, Text } from 'react-native';
import { TEXT_SMALL } from './src/constants/fonts';
import { GREY, PRIMARY, WHITE } from './src/constants/colors';

function App() {
  const BottomTabNavigator = createBottomTabNavigator({
    initialRouteName: 'Manifest',
    screenOptions: {
      headerTitle: "",
      headerLeft: () => <HeaderLeft />,
      headerRight: () => <HeaderRight />,
      tabBarStyle: {
        height: 90,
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
          tabBarIcon: (props) => {
            return (<Image
              source={require('./assets/images/manifest.png')}
              style={props.focused ? styles.focusedTabBarIcon : styles.tabBarIcon}
            />)
          }
        }
      },
      Scan: {
        screen: ScanScreen,
        options: {
          tabBarIcon: (props) => (<Image
            source={require('./assets/images/scan.png')}
            style={props.focused ? styles.focusedTabBarIcon : styles.tabBarIcon}
          />)
        }
      },
      Sync: {
        screen: SyncScreen,
        options: {
          tabBarIcon: (props) => (<Image
            source={require('./assets/images/sync.png')}
            style={props.focused ? styles.focusedTabBarIcon : styles.tabBarIcon}
          />)
        }
      },
      Profile: {
        screen: ProfileScreen,
        options: {
          tabBarIcon: (props) => (<Image
            source={require('./assets/images/profile.png')}
            style={props.focused ? styles.focusedTabBarIcon : styles.tabBarIcon}
          />)
        }
      },
    }
  });

  const Navigation = createStaticNavigation(BottomTabNavigator);
  return (
    <Navigation />
  );
}

const styles = StyleSheet.create({
  bottomTab: {

  },
  focusedBottomTab: {
  },
  tabBarIcon: {
    tintColor: GREY
  },
  focusedTabBarIcon: {
    tintColor: WHITE,
  },
  tabBarLabelStyle:{
    color: GREY,
    fontSize: TEXT_SMALL,
    fontFamily: "SpaceGrotesk-Bold",
  },
  focusedTabBarLabelStyle:{
    color: WHITE,
    fontSize: TEXT_SMALL,
    fontFamily: "SpaceGrotesk-Bold",
  }
})

export default App;
