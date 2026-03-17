// Importar a conexão com o banco de dados
const db = require('../config/database');

function listarTodos() {
  return new Promise((resolve, reject) => {
    const sql = 'SELECT * FROM clientes';
   
    db.all(sql, [], (erro, linhas) => {
      if (erro) {
        reject(erro);
      } else {
        resolve(linhas);
      }
    });
  });
}

function buscarPorId(id) {
  return new Promise((resolve, reject) => {
    const sql = 'SELECT * FROM clientes WHERE id = ?';
   
    db.get(sql, [id], (erro, linha) => {
      if (erro) {
        reject(erro);
      } else {
        resolve(linha);
      }
    });
  });
}

function criar(dados) {
  return new Promise((resolve, reject) => {
    const { nome, cpf, email, telefone, cidade } = dados;
   
    const sql = `
      INSERT INTO clientes (nome, cpf, email, telefone, cidade)
      VALUES (?, ?, ?, ?, ?)
    `;
   
    db.run(sql, [nome, cpf, email, telefone, cidade], function(erro) {
      if (erro) {
        reject(erro);
      } else {
        resolve({
          id: this.lastID,
          nome,
          cpf,          
          email,
          telefone,
          cidade
        });
      }
    });
  });
}
function atualizar(id, dados) {
  return new Promise((resolve, reject) => {
    const { nome, cpf, email, telefone, cidade } = dados;
   
    const sql = `
      UPDATE clientes
      SET nome = ?, cpf = ?, email = ?, telefone = ?, cidade = ?
      WHERE id = ?
    `;
   
    db.run(sql, [nome, cpf, email, telefone, cidade, id], function(erro) {
      if (erro) {
        reject(erro);
      } else if (this.changes === 0) {
        resolve(null);
      } else {
        resolve({ id, nome, cpf, email, telefone, cidade });
      }
    });
  });
}

function deletar(id) {
  return new Promise((resolve, reject) => {
    const sql = 'DELETE FROM clientes WHERE id = ?';
   
    db.run(sql, [id], function(erro) {
      if (erro) {
        reject(erro);
      } else {
        resolve(this.changes > 0);
      }
    });
  });
}

function buscarPorCidade(cidade) {
  return new Promise((resolve, reject) => {
    const sql = 'SELECT * FROM clientes WHERE cidade LIKE ?';
   
    db.all(sql, [`%${cidade}%`], (erro, linhas) => {
      if (erro) {
        reject(erro);
      } else {
        resolve(linhas);
      }
    });
  });
}
module.exports = {
  listarTodos,
  buscarPorId,
  criar,
  atualizar,
  deletar,
  buscarPorCidade
};