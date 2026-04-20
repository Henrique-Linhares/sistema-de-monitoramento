import {SafeAreaProvider} from "react-native-safe-area-context";
import {Text, View} from "react-native";
import {stylesCard} from "./CardStyles.js";

export const Card = ({title, status}) => {
    return (
        <SafeAreaProvider>
            <View style={stylesCard.card}>
                <Text>{{title}}</Text>
                <Text>{{status}}</Text>
            </View>
        </SafeAreaProvider>
    );
}