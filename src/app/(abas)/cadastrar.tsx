import { Botao } from "@/components/Botao";
import { CampoTexto } from "@/components/CampoTexto";
import { useJogos } from "@/hooks/useJogos";
import { useAtualizacao } from "@/stores/atualizacao";
import { FormJogo } from "@/types/jogo";
import { useRouter } from "expo-router";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { ActivityIndicator, Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet } from "react-native";

export default function Cadastrar() {
  const router = useRouter();
  const { criar } = useJogos();
  const atualizar = useAtualizacao((state) => state.atualizar);
  const [salvando, setSalvando] = useState(false);

  const { control, handleSubmit, reset } = useForm<FormJogo>({
    defaultValues: {
      titulo: '',
      genero: '',
      ano: '',
      nota: '',
      descricao: ''
    }
  });

  const cadastrar = async (dados: FormJogo) => {
    setSalvando(true);
    try {
      await criar({
        titulo: dados.titulo.trim(),
        genero: dados.genero.trim(),
        ano: Number(dados.ano),
        nota: Number(dados.nota.replace(',', '.')),
        descricao: dados.descricao.trim()
      });
      reset();
      atualizar();
      Alert.alert('Sucesso!', 'Jogo cadastrado com sucesso.');
      router.push('/');
    } catch (e) {
      Alert.alert('Erro!', 'Não foi possível cadastrar o jogo.');
    } finally {
      setSalvando(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.form}>
        <CampoTexto
          control={control}
          nome="titulo"
          rotulo="Título"
          placeholder="Ex: The Legend of Zelda"
          regras={{
            required: 'Informe o título do jogo.',
            minLength: { value: 2, message: 'O título precisa ter pelo menos 2 letras.' }
          }}
        />
        <CampoTexto
          control={control}
          nome="genero"
          rotulo="Gênero"
          placeholder="Ex: Aventura"
          regras={{ required: 'Informe o gênero.' }}
        />
        <CampoTexto
          control={control}
          nome="ano"
          rotulo="Ano de lançamento"
          placeholder="Ex: 2017"
          keyboardType="numeric"
          regras={{
            required: 'Informe o ano.',
            pattern: { value: /^\d{4}$/, message: 'O ano precisa ter 4 números.' },
            validate: (v: string) => Number(v) <= new Date().getFullYear() || 'O ano não pode ser maior que o atual.'
          }}
        />
        <CampoTexto
          control={control}
          nome="nota"
          rotulo="Sua nota (0 a 10)"
          placeholder="Ex: 9.5"
          keyboardType="decimal-pad"
          regras={{
            required: 'Informe a nota.',
            validate: (v: string) => {
              const n = Number(v.replace(',', '.'));
              return (!isNaN(n) && n >= 0 && n <= 10) || 'A nota precisa ser entre 0 e 10.';
            }
          }}
        />
        <CampoTexto
          control={control}
          nome="descricao"
          rotulo="Descrição"
          placeholder="Escreva o que achou do jogo"
          multiline
          regras={{ required: 'Informe uma descrição.' }}
        />

        {salvando
          ? <ActivityIndicator size={'large'} color={'#2563EB'} />
          : <Botao titulo="Cadastrar jogo" onPress={handleSubmit(cadastrar)} />
        }
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA'
  },
  form: {
    gap: 12,
    padding: 16
  }
});
