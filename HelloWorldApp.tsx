import React from 'react';
import {Text, View} from 'react-native';

const HelloWorldApp = () => {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor:"#fff"
      }}>
      <Text style={{ fontSize: 24, color: "#63B1EF" , fontWeight: 'bold'}}>Welcome!!</Text>
      <Text style={{ fontSize: 36, color: "#627AE0" , fontWeight: 'bold'}}>Hello World!!!!</Text>
    </View>
  );
};
export default HelloWorldApp;