import { create } from 'axios';

// trocar pelo IP do computador que está rodando o json-server
export const apiJogos = create({
    baseURL: 'http://10.10.84.144:3000',
    timeout: 8000
});
