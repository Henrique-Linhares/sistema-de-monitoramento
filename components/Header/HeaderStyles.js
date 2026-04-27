import { StyleSheet } from 'react-native';

export const stylesHeader = StyleSheet.create({
    container: {
        backgroundColor: '#1565C0',
        paddingHorizontal: 16,
        paddingBottom: 16,
        alignItems: 'center',
    },
    logoBox: {
        backgroundColor: '#fff',
        paddingHorizontal: 14,
        paddingVertical: 4,
        borderRadius: 4,
        marginBottom: 8,
    },
    logoText: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#1565C0',
        letterSpacing: 2,
    },
    titulo: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 12,
        textAlign: 'center',
    },
    supervisorBox: {
        width: '100%',
        backgroundColor: '#fff',
        borderRadius: 6,
        paddingHorizontal: 12,
        paddingTop: 4,
        paddingBottom: 6,
    },
    supervisorLabel: {
        fontSize: 11,
        color: '#1565C0',
        fontWeight: '600',
    },
    supervisorInput: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#222',
        paddingVertical: 2,
    },
});