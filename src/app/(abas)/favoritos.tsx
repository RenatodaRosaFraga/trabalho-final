import { CartaoJogo } from "@/components/CartaoJogo";
import { useFavoritos } from "@/hooks/useFavoritos";
import { useAtualizacao } from "@/stores/atualizacao";
import { Favorito } from "@/types/jogo";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";

export default function Favoritos() {
  const router = useRouter();
  const { carregar } = useFavoritos();
  const [favoritos, setFavoritos] = useState<Favorito[]>([]);
  const versao = useAtualizacao((state) => state.versao);

  const carregarFavoritos = async () => {
    const lista = await carregar();
    setFavoritos(lista);
  }

  useEffect(() => {
    carregarFavoritos()
  }, [versao])

  return (
    <View style={styles.container}>
      <FlatList
        data={favoritos}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.lista}
        ListEmptyComponent={
          <Text style={styles.vazio}>Você ainda não favoritou nenhum jogo.</Text>
        }
        renderItem={({ item }) => (
          <CartaoJogo
            titulo={item.titulo}
            genero={item.genero}
            nota={item.nota}
            onPress={() => router.push({
              pathname: '/jogo/[id]',
              params: { id: item.jogo_id }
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
  vazio: {
    textAlign: 'center',
    color: '#64748B',
    marginTop: 24
  }
});
