import { FormJogo } from "@/types/jogo";
import { Control, Controller } from "react-hook-form";
import { KeyboardTypeOptions, StyleSheet, Text, TextInput, View } from "react-native";

interface CampoTextoProps {
    control: Control<FormJogo>,
    nome: keyof FormJogo,
    rotulo: string,
    placeholder?: string,
    keyboardType?: KeyboardTypeOptions,
    multiline?: boolean,
    regras?: object
}

export function CampoTexto({ control, nome, rotulo, placeholder, keyboardType, multiline, regras }: CampoTextoProps) {
    return (
        <Controller
            control={control}
            name={nome}
            rules={regras}
            render={({ field: { value, onChange }, fieldState: { error } }) => (
                <View style={styles.container}>
                    <Text style={styles.rotulo}>{rotulo}</Text>
                    <TextInput
                        style={[styles.input, error ? styles.inputErro : null]}
                        placeholder={placeholder}
                        keyboardType={keyboardType}
                        multiline={multiline}
                        value={value}
                        onChangeText={onChange}
                    />
                    {error && <Text style={styles.erro}>{error.message}</Text>}
                </View>
            )}
        />
    )
}

const styles = StyleSheet.create({
    container: {
        gap: 4
    },
    rotulo: {
        fontSize: 14,
        fontWeight: '600',
        color: '#334155'
    },
    input: {
        borderWidth: 1,
        borderColor: '#CBD5E1',
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 10,
        fontSize: 14,
        backgroundColor: '#F8FAFC'
    },
    inputErro: {
        borderColor: '#DC2626',
        backgroundColor: '#FEF2F2'
    },
    erro: {
        color: '#DC2626',
        fontSize: 12
    }
});
