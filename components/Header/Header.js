import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { View, Text, TextInput, Image } from 'react-native';
import { stylesHeader } from './HeaderStyles.js';

export default function Header() {
    const insets = useSafeAreaInsets();

    return (
        <View style={[stylesHeader.container, { paddingTop: insets.top + 12 }]}>
            <View style={stylesHeader.logoBox}>
                <Image
                    source={require('../../assets/images.png')}
                    style={stylesHeader.image}
                    resizeMode="contain"
                />
            </View>

            <Text style={stylesHeader.titulo}>Monitoramento Industrial</Text>

            <View style={stylesHeader.supervisorBox}>
                <Text style={stylesHeader.supervisorLabel}>Supervisor Ativo:</Text>
                <TextInput
                    style={stylesHeader.supervisorInput}
                    defaultValue="Henrique"
                    placeholderTextColor="#999"
                />
            </View>
        </View>
    );
}