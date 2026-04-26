import { useState } from 'react';
import { View, Text, Switch} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {SafeAreaProvider} from "react-native-safe-area-context";
import {styles} from "./CardStyles";

export const Card = ({ maquina }) => {
    const [ligado, setLigado] = useState(maquina.ligado);

    const operando = ligado && maquina.status === 'OPERANDO';

    return (
        <SafeAreaProvider>
        <View style={styles.card}>
            <Text style={styles.nome}>{maquina.nome}</Text>

            <Text style={[styles.status, operando ? styles.statusOn : styles.statusOff]}>
                {ligado ? maquina.status : 'DESLIGADO'}
            </Text>

            <Ionicons
                name="settings-outline"
                size={28}
                color={operando ? '#2e7d32' : '#bbb'}
                style={styles.icone}
            />

            <View style={styles.switchRow}>
                <Text style={styles.switchLabel}>Switch</Text>
                <Switch
                    value={ligado}
                    onValueChange={setLigado}
                    trackColor={{ false: '#ccc', true: '#a5d6a7' }}
                    thumbColor={ligado ? '#2e7d32' : '#f4f3f4'}
                />
            </View>
        </View>
        </SafeAreaProvider>
    );
};