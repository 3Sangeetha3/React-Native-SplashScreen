/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */
import { useState, useEffect } from 'react';
import { NewAppScreen } from '@react-native/new-app-screen';
import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
// import RNBootSplash from 'react-native-bootsplash';
import HelloWorldApp from './HelloWorldApp.tsx';
import SplashScreen from "./components/SplashScreen.tsx";

function App() {
  const isDarkMode = useColorScheme() === 'dark';

//   useEffect(() => {
//   RNBootSplash.hide({ fade: true });
// }, []);
  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();
  const [animationCompleted, setAnimationComplete] = useState<Boolean>(false);
  const changeAnimationStatus = (param: Boolean) => {
    setAnimationComplete(param);
  };

  return (
    // <>
    //   {/* {
    //     !animationCompleted ? (<SplashScreen />) : (<HelloWorldApp />)
    //   } */}
    //   <SplashScreen />
    // </>
    <View style={{ flex: 1 }}>
      {
        !animationCompleted ? (<SplashScreen onFinish={changeAnimationStatus}/>) : (<HelloWorldApp />)
      }
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
