import { inicializarDb } from "@/database/inicializar-db";
import { Stack } from "expo-router";
import { SQLiteProvider } from 'expo-sqlite';

export default function RootLayout() {
  return (
    <SQLiteProvider databaseName="jogos" onInit={inicializarDb}>
      <Stack>
        <Stack.Screen name="(abas)" options={{ headerShown: false }} />
        <Stack.Screen name="jogo/[id]" options={{ title: 'Detalhes do jogo' }} />
      </Stack>
    </SQLiteProvider>
  );
}
