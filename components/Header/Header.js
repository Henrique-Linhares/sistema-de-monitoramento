import {SafeAreaProvider, useSafeAreaInsets} from 'react-native-safe-area-context';
import { View, Text, TextInput} from 'react-native';
import { styles } from "./HeaderStyles.js";

export default function Header() {
    const insets = useSafeAreaInsets();

    return (
        <SafeAreaProvider>
        <View style={[styles.container, { paddingTop: insets.top + 12 }]}>
            <View style={styles.logoBox}>
                <Text style={styles.logoText}>SENAI</Text>
            </View>

            <Text style={styles.titulo}>SMCI - Monitoramento Industrial</Text>

            <View style={styles.supervisorBox}>
                <Text style={styles.supervisorLabel}>Supervisor Ativo:</Text>
                <TextInput
                    style={styles.supervisorInput}
                    defaultValue="Henrique"
                    placeholderTextColor="#999"
                />
            </View>
        </View>
        </SafeAreaProvider>
    );
}