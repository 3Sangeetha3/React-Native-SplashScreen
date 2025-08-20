import React, { FunctionComponent, useEffect } from "react";
import { View, StyleSheet, Dimensions } from "react-native";
import LottieView from "lottie-react-native";
import LoadingAnimation from "./Loading.json";
import RNBootSplash from 'react-native-bootsplash';

const { width, height } = Dimensions.get("window");

interface Props {
    onFinish: (param: boolean) => void;
}

const SplashScreen: FunctionComponent<Props> = ({ onFinish}) =>{
  useEffect(() => {
    RNBootSplash.hide({ fade: true });
  }, []);
  return (
    <View style={styles.container}>
      <LottieView
        source={LoadingAnimation}
        autoPlay
        loop={false}
        resizeMode="contain"
        style={{ width: width * 0.8, height: height * 0.8 }}
        onAnimationFinish={() => onFinish(true)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
});

export default SplashScreen;
