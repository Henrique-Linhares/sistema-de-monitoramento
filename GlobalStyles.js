import {StyleSheet} from "react-native";

export const styles = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: '#f0f2f5',
    },
    listContent: {
        padding: 12,
        paddingBottom: 32,
    },
    setorTitulo: {
        fontSize: 15,
        fontWeight: 'bold',
        color: '#333',
        marginTop: 16,
        marginBottom: 8,
        letterSpacing: 0.5,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
    },

    // Modal
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.55)',
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 24,
    },
    modalBox: {
        width: '100%',
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 24,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOpacity: 0.25,
        shadowRadius: 12,
        elevation: 10,
    },
    iconCircle: {
        marginBottom: 12,
    },
    iconText: {
        fontSize: 48,
    },
    modalTitulo: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#222',
        textAlign: 'center',
        marginBottom: 12,
        letterSpacing: 0.5,
    },
    modalMensagem: {
        fontSize: 14,
        color: '#444',
        textAlign: 'center',
        lineHeight: 20,
        marginBottom: 16,
    },
    inputBox: {
        width: '100%',
        borderWidth: 1.5,
        borderColor: '#1565C0',
        borderRadius: 6,
        padding: 10,
        marginBottom: 20,
    },
    inputLabel: {
        fontSize: 11,
        color: '#1565C0',
        fontWeight: '600',
        marginBottom: 4,
    },
    input: {
        fontSize: 14,
        color: '#222',
        minHeight: 48,
        textAlignVertical: 'top',
    },
    botoesRow: {
        flexDirection: 'row',
        gap: 10,
        width: '100%',
    },
    btnConfirmar: {
        flex: 1,
        backgroundColor: '#1565C0',
        paddingVertical: 12,
        borderRadius: 6,
        alignItems: 'center',
    },
    btnConfirmarText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 13,
    },
    btnIgnorar: {
        backgroundColor: '#9e9e9e',
        paddingVertical: 12,
        paddingHorizontal: 18,
        borderRadius: 6,
        alignItems: 'center',
    },
    btnIgnorarText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 13,
    },
});