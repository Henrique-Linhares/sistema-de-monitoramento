// Autores: Henrique Linhares, João Vitor Colleto

import { useState } from 'react';
import { Modal, SectionList, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import Header from './components/Header/Header';
import { Card } from './components/Card/Card';
import { getDadosComoSections } from './api/data.js';
import { styles } from './GlobalStyles';

const maquinaAlerta = {
    id: 'm1',
    nome: 'Torno CNC - T01',
    mensagem: 'Máquina Torno CNC - T01 requer inspeção preventiva imediatamente. Verifique o nível de óleo.',
};

const sections = getDadosComoSections();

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

    const renderItem = ({ item: linha }) => (
        <View style={styles.grid}>
            {linha.maquinas.map((maquina) => (
                <Card key={maquina.id} maquina={maquina} />
            ))}
        </View>
    );

    const renderSectionHeader = ({ section }) => (
        <Text style={styles.setorTitulo}>SETOR: {section.title}</Text>
    );

    return (
        <SafeAreaProvider>
            <View style={styles.root}>
                <StatusBar style="light" />
                <Header />

                <SectionList
                    sections={sections}
                    keyExtractor={(item) => item.rowId}
                    renderItem={renderItem}
                    renderSectionHeader={renderSectionHeader}
                    contentContainerStyle={styles.listContent}
                    showsVerticalScrollIndicator={false}
                    stickySectionHeadersEnabled={false}
                />

                <Modal
                    visible={modalVisivel}
                    transparent
                    animationType="fade"
                    onRequestClose={handleIgnorar}
                >
                    <View style={styles.overlay}>
                        <View style={styles.modalBox}>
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