// Autores: Henrique Linhares, João Vitor Colleto

import { useState } from 'react';
import { FlatList, Modal, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import Header from './components/Header/Header';
import { Card } from './components/Card/Card';
import { dados } from './api/data.js';
import { styles } from './GlobalStyles';

const maquinaAlerta= {
    id: 'm1',
    nome: 'Torno CNC - T01',
    mensagem: 'Máquina Torno CNC - T01 requer inspeção preventiva imediatamente. Verifique o nível de óleo.',
};

export default function App() {
    const [modalVisivel, setModalVisivel] = useState(true);
    const [observacao, setObservacao] = useState('');

    const handleConfirmar = () => {
        setModalVisivel(false);
        setObservacao('');
    };

    const handleIgnorar = () => {
        setModalVisivel(false);
    };

    const renderSetor = ({ item: setor }) => (
        <View key={setor.id}>
            <Text style={styles.setorTitulo}>SETOR: {setor.setor}</Text>
            <View style={styles.grid}>
                {setor.maquinas.map((maquina) => (
                    <Card key={maquina.id} maquina={maquina} />
                ))}
            </View>
        </View>
    );

    return (
        <SafeAreaProvider>
            <View style={[styles.root, { paddingTop: 40 }]}>
                <StatusBar style="light" />
                <Header />

                <FlatList
                    data={dados}
                    keyExtractor={(item) => item.id}
                    renderItem={renderSetor}
                    contentContainerStyle={styles.listContent}
                    showsVerticalScrollIndicator={false}
                />

                <Modal
                    visible={modalVisivel}
                    transparent
                    animationType="fade"
                    onRequestClose={() => setModalVisivel(false)}
                >
                    <View style={styles.overlay}>
                        <View style={styles.modalBox}>
                            <View style={styles.iconCircle}>
                                <Text style={styles.iconText}>⚠️</Text>
                            </View>

                            <Text style={styles.modalTitulo}>ALERTA DE MANUTENÇÃO</Text>
                            <Text style={styles.modalMensagem}>{maquinaAlerta.mensagem}</Text>

                            <View style={styles.inputBox}>
                                <Text style={styles.inputLabel}>Observações do Supervisor:</Text>
                                <TextInput
                                    style={styles.input}
                                    value={observacao}
                                    onChangeText={setObservacao}
                                    multiline
                                    numberOfLines={3}
                                    placeholderTextColor="#aaa"
                                />
                            </View>

                            <View style={styles.botoesRow}>
                                <TouchableOpacity style={styles.btnConfirmar} onPress={handleConfirmar}>
                                    <Text style={styles.btnConfirmarText}>CONFIRMAR LEITURA</Text>
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.btnIgnorar} onPress={handleIgnorar}>
                                    <Text style={styles.btnIgnorarText}>IGNORAR</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </Modal>
            </View>
        </SafeAreaProvider>
    );
}