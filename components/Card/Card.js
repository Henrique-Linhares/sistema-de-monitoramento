import { useState } from 'react';
import { Switch, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { stylesCard } from './CardStyles';

export const Card = ({ maquina }) => {
    const [ligado, setLigado] = useState(maquina.ligado);

    const getStatusStyle = () => {
        if (!ligado) return stylesCard.statusOff;
        if (maquina.status === 'MANUTENÇÃO') return stylesCard.statusManutencao;
        return stylesCard.statusOn;
    };

    const getStatusTexto = () => {
        if (!ligado) return 'DESLIGADO';
        return maquina.status;
    };

    const iconColor = ligado
        ? maquina.status === 'MANUTENÇÃO' ? '#f57c00' : '#2e7d32'
        : '#bbb';

    return (
        <View style={stylesCard.card}>
            <Text style={stylesCard.nome}>{maquina.nome}</Text>
            <Text style={[stylesCard.status, getStatusStyle()]}>{getStatusTexto()}</Text>
            <Ionicons name="settings-outline" size={28} color={iconColor} style={stylesCard.icone} />
            <View style={stylesCard.switchRow}>
                <Text style={stylesCard.switchLabel}>Switch</Text>
                <Switch
                    value={ligado}
                    onValueChange={setLigado}
                    trackColor={{ false: '#ccc', true: '#a5d6a7' }}
                    thumbColor={ligado ? '#2e7d32' : '#f4f3f4'}
                />
            </View>
        </View>
    );
};