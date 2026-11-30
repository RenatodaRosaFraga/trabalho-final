import { CartaoJogo } from "@/components/CartaoJogo";
import { useJogos } from "@/hooks/useJogos";
import { useAtualizacao } from "@/stores/atualizacao";
import { Jogo } from "@/types/jogo";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Alert, FlatList, StyleSheet, Text, View } from "react-native";

export default function Index() {
  const router = useRouter();
  const { listar } = useJogos();
  const [jogos, setJogos] = useState<Jogo[]>([]);
  const [carregando, setCarregando] = useState(false);
  const versao = useAtualizacao((state) => state.versao);

  const carregarJogos = async () => {
    setCarregando(true);
    try {
      const resposta = await listar();
      setJogos(resposta);
    } catch (e) {
      Alert.alert('Erro!', 'Não foi possível carregar os jogos. Verifique se a API está rodando.');
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarJogos()
  }, [versao])

  return (
    <View style={styles.container}>
      {carregando && <ActivityIndicator size={'large'} color={'#2563EB'} />}
      <FlatList
        data={jogos}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.lista}
        ListHeaderComponent={
          <Text style={styles.subtitulo}>Total de jogos: {jogos.length}</Text>
        }
        ListEmptyComponent={
          !carregando ? <Text style={styles.vazio}>Nenhum jogo cadastrado ainda.</Text> : undefined
        }
        renderItem={({ item }) => (
          <CartaoJogo
            titulo={item.titulo}
            genero={item.genero}
            ano={item.ano}
            nota={item.nota}
            onPress={() => router.push({
              pathname: '/jogo/[id]',
              params: { id: item.id }
            })}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
    padding: 16
  },
  lista: {
    gap: 10
  },
  subtitulo: {
    fontSize: 16,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 8
  },
  vazio: {
    textAlign: 'center',
    color: '#64748B',
    marginTop: 24
  }
});
