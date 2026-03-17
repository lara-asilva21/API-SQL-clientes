const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, './database.db');

const db = new sqlite3.Database(dbPath, (erro) => {
  if (erro) {
    console.error('❌ Erro ao conectar:', erro);
  } else {
    console.log('✅ Conectado ao SQLite!');
  }
});

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS clientes (
      id        INTEGER PRIMARY KEY AUTOINCREMENT,
      nome      varchar(80)    NOT NULL,
      cpf       varchar(11)    NOT NULL,
      email     varchar(100)   NOT NULL,
      telefone  varchar(20)    NOT NULL,
      cidade    varchar(50)    NOT NULL
    )
  `, (erro) => {
    if (erro) {
      console.error('❌ Erro ao criar tabela:', erro);
    } else {
      console.log('✅ Tabela clientes verificada/criada');
    }
  });
});

module.exports = db;