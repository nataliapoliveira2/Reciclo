import fs from 'node:fs'
import path from 'node:path'
import Database from 'better-sqlite3'
import 'dotenv/config'

const dbPath = path.resolve(process.env.SQLITE_PATH || './data/reciclo.sqlite')
fs.mkdirSync(path.dirname(dbPath), { recursive: true })

export const db = new Database(dbPath)
db.pragma('journal_mode = WAL')

export function inicializarDb() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS noticias (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      titulo TEXT NOT NULL,
      resumo TEXT NOT NULL,
      conteudo TEXT NOT NULL,
      data TEXT NOT NULL,
      imagem TEXT NOT NULL DEFAULT '/ImgNoticia1.jpg',
      criado_em TEXT NOT NULL DEFAULT (datetime('now')),
      atualizado_em TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS usuarios (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE,
      senha_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'admin',
      criado_em TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE INDEX IF NOT EXISTS idx_noticias_data ON noticias (data DESC);
  `)

  console.log(`SQLite conectado em: ${dbPath}`)
}