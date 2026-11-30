import { Botao } from "@/components/Botao";
import { useFavoritos } from "@/hooks/useFavoritos";
import { useJogos } from "@/hooks/useJogos";
import { useAtualizacao } from "@/stores/atualizacao";
import { Jogo } from "@/types/jogo";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Alert, StyleSheet, Text, View } from "react-native";

type JogoParams = {
  id: string
}

export default function DetalheJogo() {
  const { id } = useLocalSearchParams<JogoParams>();
  const router = useRouter();
  const { obterPorId, deletarPorId } = useJogos();
  const { ehFavorito, favoritar, desfavoritar } = useFavoritos();
  const atualizar = useAtualizacao((state) => state.atualizar);

  const [jogo, setJogo] = useState<Jogo | null>(null);
  const [favorito, setFavorito] = useState(false);
  const [carregando, setCarregando] = useState(true);

  const carregarJogo = async () => {
    try {
      const resposta = await obterPorId(id);
      setJogo(resposta);
      setFavorito(await ehFavorito(id));
    } catch (e) {
      Alert.alert('Erro!', 'Não foi possível carregar o jogo.');
    } finally {
      setCarregando(false);
    }
  }

  const alternarFavorito = async () => {
    if (!jogo) return;

    if (favorito) {
      await desfavoritar(jogo.id);
    } else {
      await favoritar(jogo);
    }

    setFavorito(!favorito);
    atualizar();
  }

  const excluir = () => {
    Alert.alert('Excluir', 'Deseja realmente excluir este jogo?', [
      { text: 'Cancelar' },
      {
        text: 'Excluir',
        onPress: async () => {
          try {
            await deletarPorId(id);
            await desfavoritar(id);
            atualizar();
            router.back();
          } catch (e) {
            Alert.alert('Erro!', 'Não foi possível excluir o jogo.');
          }
        }
      }
    ]);
  }

  useEffect(() => {
    carregarJogo()
  }, [])

  if (carregando) {
    return (
      <View style={styles.centro}>
        <ActivityIndicator size={'large'} color={'#2563EB'} />
      </View>
    )
  }

  if (!jogo) {
    return (
      <View style={styles.centro}>
        <Text>Jogo não encontrado.</Text>
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>{jogo.titulo}</Text>
      <Text style={styles.detalhes}>{jogo.genero} • {jogo.ano}</Text>
      <Text style={styles.nota}>Nota: {jogo.nota}</Text>
      <Text style={styles.descricao}>{jogo.descricao}</Text>

      <Botao
        titulo={favorito ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
        cor={favorito ? '#F59E0B' : '#2563EB'}
        onPress={alternarFavorito}
      />
      <Botao titulo="Excluir jogo" cor="#DC2626" onPress={excluir} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
    padding: 16,
    gap: 10
  },
  centro: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E293B'
  },
  detalhes: {
    fontSize: 15,
    color: '#475569'
  },
  nota: {
    fontSize: 16,
    fontWeight: '600',
    color: '#16A34A'
  },
  descricao: {
    fontSize: 15,
    color: '#334155',
    marginVertical: 10
  }
});
