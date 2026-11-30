import { Jogo } from "@/types/jogo";
import { apiJogos } from "@/utils/api";

export function useJogos() {

    const listar = async () => {
        const { data } = await apiJogos.get<Jogo[]>('/jogos');
        return data;
    }

    const obterPorId = async (id: string) => {
        const { data } = await apiJogos.get<Jogo>(`/jogos/${id}`);
        return data;
    }

    const criar = async (jogo: Omit<Jogo, 'id'>) => {
        await apiJogos.post('/jogos', jogo);
    }

    const deletarPorId = async (id: string) => {
        await apiJogos.delete(`/jogos/${id}`);
    }

    return {
        listar,
        obterPorId,
        criar,
        deletarPorId
    }
}
