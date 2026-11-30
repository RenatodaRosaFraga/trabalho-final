import { Favorito, Jogo } from "@/types/jogo";
import { useSQLiteContext } from "expo-sqlite";

export function useFavoritos() {
    const db = useSQLiteContext();

    const carregar = async () => {
        return await db.getAllAsync<Favorito>("SELECT * FROM favoritos;");
    }

    const ehFavorito = async (jogoId: string) => {
        const lista = await db.getAllAsync<Favorito>(
            "SELECT * FROM favoritos WHERE jogo_id = ?", [jogoId]
        );
        return lista.length > 0;
    }

    const favoritar = async (jogo: Jogo) => {
        const ps = await db.prepareAsync(`
            INSERT INTO favoritos(jogo_id, titulo, genero, nota)
            VALUES (?,?,?,?);
        `);

        await ps.executeAsync([jogo.id, jogo.titulo, jogo.genero, jogo.nota]);
    }

    const desfavoritar = async (jogoId: string) => {
        const ps = await db.prepareAsync(`
            DELETE FROM favoritos WHERE jogo_id = ?
        `);

        await ps.executeAsync(jogoId);
    }

    return {
        carregar,
        ehFavorito,
        favoritar,
        desfavoritar
    }
}
