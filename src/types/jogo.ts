export interface Jogo {
    id: string,
    titulo: string,
    genero: string,
    ano: number,
    nota: number,
    descricao: string
}

export interface Favorito {
    id: number,
    jogo_id: string,
    titulo: string,
    genero: string,
    nota: number
}

export interface FormJogo {
    titulo: string,
    genero: string,
    ano: string,
    nota: string,
    descricao: string
}
