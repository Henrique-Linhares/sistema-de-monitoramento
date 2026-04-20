import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import {SafeAreaProvider} from "react-native-safe-area-context";
import Header from "./components/Header/Header";
import {globalStyles} from "./GlobalStyles";

export default function App() {
  return (
    <SafeAreaProvider style={styles.container}>
      <View>
        <Header />
      </View>
    </SafeAreaProvider>
  );
}
