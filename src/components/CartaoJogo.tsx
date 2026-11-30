import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface CartaoJogoProps {
    titulo: string,
    genero: string,
    nota: number,
    ano?: number,
    onPress?: () => void
}

export function CartaoJogo({ titulo, genero, nota, ano, onPress }: CartaoJogoProps) {
    return (
        <TouchableOpacity style={styles.card} onPress={onPress}>
            <View style={styles.info}>
                <Text style={styles.titulo}>{titulo}</Text>
                <Text style={styles.detalhes}>
                    {genero}{ano ? ` • ${ano}` : ''}
                </Text>
            </View>
            <View style={styles.nota}>
                <Text style={styles.textoNota}>{nota}</Text>
            </View>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 10,
        padding: 12,
        gap: 12,
        elevation: 2
    },
    info: {
        flex: 1
    },
    titulo: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#0F172A'
    },
    detalhes: {
        fontSize: 13,
        color: '#475569',
        marginTop: 2
    },
    nota: {
        backgroundColor: '#DCFCE7',
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center'
    },
    textoNota: {
        color: '#16A34A',
        fontWeight: 'bold'
    }
});
