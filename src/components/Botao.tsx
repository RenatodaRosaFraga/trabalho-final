import { StyleSheet, Text, TouchableOpacity } from "react-native";

interface BotaoProps {
    titulo: string,
    onPress: () => void,
    cor?: string
}

export function Botao({ titulo, onPress, cor = '#2563EB' }: BotaoProps) {
    return (
        <TouchableOpacity
            style={[styles.botao, { backgroundColor: cor }]}
            onPress={onPress}
        >
            <Text style={styles.texto}>{titulo}</Text>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    botao: {
        paddingVertical: 12,
        borderRadius: 8,
        alignItems: 'center'
    },
    texto: {
        color: '#FFFFFF',
        fontWeight: 'bold',
        fontSize: 15
    }
});
