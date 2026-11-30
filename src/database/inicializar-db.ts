import { SQLiteDatabase } from "expo-sqlite";

export async function inicializarDb(db: SQLiteDatabase) {

    const sqlTabelaFavoritos = `
        CREATE TABLE IF NOT EXISTS favoritos(
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            jogo_id TEXT NOT NULL,
            titulo VARCHAR(120) NOT NULL,
            genero VARCHAR(60) NOT NULL,
            nota REAL NOT NULL
        );
    `

    await db.execAsync(sqlTabelaFavoritos);
}
