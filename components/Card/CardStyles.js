import {StyleSheet} from "react-native";

export const styles = StyleSheet.create({
    card: {
        width: 120,
        backgroundColor: '#fff',
        borderRadius: 10,
        padding: 12,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOpacity: 0.08,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 2 },
        elevation: 3,
    },
    nome: {
        fontSize: 13,
        fontWeight: '700',
        color: '#222',
        textAlign: 'center',
        marginBottom: 6,
    },
    status: {
        fontSize: 12,
        fontWeight: '700',
        marginBottom: 4,
    },
    statusOn: {
        color: '#2e7d32',
    },
    statusOff: {
        color: '#e53935',
    },
    icone: {
        marginVertical: 6,
    },
    switchRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 4,
        gap: 8,
    },
    switchLabel: {
        fontSize: 13,
        color: '#555',
    },
});