// Importar as funções do Model
const ClienteModel = require('../models/clienteModel');

async function listarTodos(req, res) {
  try {
    const clientes = await ClienteModel.listarTodos();
    res.status(200).json(clientes);
  } catch (erro) {
    res.status(500).json({
      mensagem: 'Erro ao listar clientes',
      erro: erro.message
    });
  }
}

async function buscarPorId(req, res) {
  try {
    const id = parseInt(req.params.id);
   
    if (isNaN(id)) {
      return res.status(400).json({
        mensagem: 'ID inválido'
      });
    }
   
    const cliente = await ClienteModel.buscarPorId(id);
   
    if (cliente) {
      res.status(200).json(cliente);
    } else {
      res.status(404).json({
        mensagem: `Cliente ${id} não encontrado`
      });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: 'Erro ao buscar cliente',
      erro: erro.message
    });
  }
}

async function criar(req, res) {
  try {
    const { nome, cpf, email, telefone, cidade } = req.body;
   
    // Validações
    if (!nome || !cpf || !email || !telefone || !cidade) {
      return res.status(400).json({
        mensagem: 'Todos os campos são obrigatórios'
      });
    }

    // ✅ Validação CPF (11 dígitos numéricos)
    if (!/^\d{11}$/.test(cpf)) {
      return res.status(400).json({
        mensagem: 'CPF deve ter exatamente 11 dígitos numéricos (ex: 12345678901)'
      });
    }

    // Validação email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        mensagem: 'Email inválido'
      });
    }
   
    const novoCliente = await ClienteModel.criar({
      nome,
      cpf,
      email,
      telefone,
      cidade
    });
   
    res.status(201).json(novoCliente);
  } catch (erro) {
    res.status(500).json({
      mensagem: 'Erro ao criar cliente',
      erro: erro.message
    });
  }
}

async function atualizar(req, res) {
  try {
    const id = parseInt(req.params.id);
    const { nome, cpf, email, telefone, cidade } = req.body;
   
    if (isNaN(id)) {
      return res.status(400).json({
        mensagem: 'ID inválido'
      });
    }
   
    if (!nome || !cpf || !email || !telefone || !cidade) {
      return res.status(400).json({
        mensagem: 'Todos os campos são obrigatórios'
      });
    }

    // ✅ Validação CPF (11 dígitos numéricos)
    if (!/^\d{11}$/.test(cpf)) {
      return res.status(400).json({
        mensagem: 'CPF deve ter exatamente 11 dígitos numéricos (ex: 12345678901)'
      });
    }
   
    // Validação email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        mensagem: 'Email inválido'
      });
    }
   
    const clienteAtualizado = await ClienteModel.atualizar(id, {
      nome,
      cpf,
      email,
      telefone,
      cidade
    });
   
    if (clienteAtualizado) {
      res.status(200).json(clienteAtualizado);
    } else {
      res.status(404).json({
        mensagem: `Cliente ${id} não encontrado`
      });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: 'Erro ao atualizar cliente',
      erro: erro.message
    });
  }
}

async function deletar(req, res) {
  try {
    const id = parseInt(req.params.id);
   
    if (isNaN(id)) {
      return res.status(400).json({
        mensagem: 'ID inválido'
      });
    }
   
    const deletado = await ClienteModel.deletar(id);
   
    if (deletado) {
      res.status(200).json({
        mensagem: `Cliente ${id} removido com sucesso`
      });
    } else {
      res.status(404).json({
        mensagem: `Cliente ${id} não encontrado`
      });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: 'Erro ao deletar cliente',
      erro: erro.message
    });
  }
}

async function buscarPorCidade(req, res) {
  try {
    const { cidade } = req.params;
   
    const clientes = await ClienteModel.buscarPorCidade(cidade);
   
    res.status(200).json(clientes);
  } catch (erro) {
    res.status(500).json({
      mensagem: 'Erro ao buscar clientes por cidade',
      erro: erro.message
    });
  }
}

module.exports = {
  listarTodos,
  buscarPorId,
  criar,
  atualizar,
  deletar,
  buscarPorCidade
};