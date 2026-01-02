import 'react-native-gesture-handler';
import React from 'react';
import { View } from 'react-native';
import RootNavigator from './src/navigation/RootNavigator';

export default function App() {
  return (
    <View style={{ flex: 1, backgroundColor: '#000' }}>
      <RootNavigator />
    </View>
  );
}
