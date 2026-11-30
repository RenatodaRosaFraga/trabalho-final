import { create } from 'zustand';

// as abas continuam abertas, então uso essa store pra avisar
// as telas quando precisam carregar os dados de novo
interface AtualizacaoProps {
    versao: number,
    atualizar: () => void
}

export const useAtualizacao = create<AtualizacaoProps>((set) => ({
    versao: 0,
    atualizar: () => set((state) => ({
        ...state,
        versao: state.versao + 1
    }))
}));
