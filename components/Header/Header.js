import {SafeAreaProvider} from "react-native-safe-area-context";
import {View} from "react-native";
import {styles} from "./HeaderStyles";

export default function Header () {
    return (
        <SafeAreaProvider>
            <View style={[styles.container, { backgroundColor: '#fff' }]}>
                <Text>Sistema de Monitoramento</Text>
            </View>
        </SafeAreaProvider>
    )
}