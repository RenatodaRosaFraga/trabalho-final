# Meus Jogos

Trabalho final de Desenvolvimento para Dispositivos Móveis (ADS - 5ª fase, 2026.2).

## Problema que o app resolve

Quem joga bastante acaba esquecendo o que já jogou e o que achou de cada jogo. O **Meus Jogos** é um catálogo pessoal: dá para cadastrar os jogos com gênero, ano, nota e uma descrição, consultar os detalhes e marcar os preferidos como favoritos.

## Hardware sorteado

> PREENCHER: informar qual hardware foi sorteado e como ele foi aplicado no app.

## Tecnologias

- React Native + Expo (Expo Router)
- TypeScript
- Axios (consumo da API)
- json-server (API de teste, arquivo `api.json`)
- React Hook Form (formulário e validação)
- expo-sqlite (favoritos salvos no aparelho)
- zustand (avisar as abas quando precisam recarregar)
- lucide-react-native (ícones das abas)

## Telas

1. **Meus Jogos (aba Jogos):** lista os jogos vindos da API (GET) com `ActivityIndicator` enquanto carrega. Ao tocar em um jogo vai para os detalhes.
2. **Cadastrar jogo (aba Cadastrar):** formulário principal, descrito abaixo.
3. **Favoritos (aba Favoritos):** lista os jogos favoritados, que ficam salvos no SQLite.
4. **Detalhes do jogo:** recebe o `id` por parâmetro de rota, busca o jogo na API (GET por id), permite favoritar/desfavoritar (SQLite) e excluir (DELETE).

## Formulário principal (Cadastrar jogo)

Feito com React Hook Form, com 5 campos:

| Campo | Validação |
| --- | --- |
| Título | obrigatório, mínimo 2 letras |
| Gênero | obrigatório |
| Ano de lançamento | obrigatório, 4 números, não pode ser maior que o ano atual |
| Nota | obrigatória, número entre 0 e 10 |
| Descrição | obrigatória |

Quando o campo está vazio ou inválido, a borda fica vermelha e aparece a mensagem embaixo. Ao enviar, o app faz o POST na API, mostra o loading e exibe um alerta de sucesso ou erro.

## Componentes reaproveitados

- `Botao`
- `CampoTexto` (rótulo + input + mensagem de erro)
- `CartaoJogo` (usado na lista de jogos e na de favoritos)

## Como rodar

1. Instalar as dependências:

   ```bash
   npm install
   ```

2. Subir a API (em outro terminal):

   ```bash
   npx json-server --host 0.0.0.0 api.json
   ```

3. Em `src/utils/api.ts`, trocar o IP do `baseURL` pelo IP do computador na rede (celular e computador na mesma rede).

4. Iniciar o app:

   ```bash
   npx expo start
   ```
