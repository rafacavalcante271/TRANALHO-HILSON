const Category = require('../models/Category');

const categoryController = {
  async create(req, res) {
    try {
      const categoryId = await Category.create(req.body);
      const category = await Category.findById(categoryId);

      res.status(201).json({
        message: 'Categoria criada com sucesso',
        category
      });
    } catch (error) {
      console.error('Erro ao criar categoria:', error);
      res.status(500).json({ error: 'Erro interno do servidor' });
    }
  },

  async getAll(req, res) {
    try {
      const categories = await Category.findAll();
      res.json({ categories });
    } catch (error) {
      console.error('Erro ao buscar categorias:', error);
      res.status(500).json({ error: 'Erro interno do servidor' });
    }
  },

  async getById(req, res) {
    try {
      const { id } = req.params;
      const category = await Category.findById(id);

      if (!category) {
        return res.status(404).json({ error: 'Categoria não encontrada' });
      }

      res.json({ category });
    } catch (error) {
      console.error('Erro ao buscar categoria:', error);
      res.status(500).json({ error: 'Erro interno do servidor' });
    }
  },

  async update(req, res) {
    try {
      const { id } = req.params;
      const updated = await Category.update(id, req.body);

      if (!updated) {
        return res.status(404).json({ error: 'Categoria não encontrada' });
      }

      const category = await Category.findById(id);
      res.json({ message: 'Categoria atualizada com sucesso', category });
    } catch (error) {
      console.error('Erro ao atualizar categoria:', error);
      res.status(500).json({ error: 'Erro interno do servidor' });
    }
  },

  async delete(req, res) {
    try {
      const { id } = req.params;
      await Category.delete(id);

      res.json({ message: 'Categoria excluída com sucesso' });
    } catch (error) {
      if (error.message.includes('produtos associados')) {
        return res.status(400).json({ error: error.message });
      }
      console.error('Erro ao excluir categoria:', error);
      res.status(500).json({ error: 'Erro interno do servidor' });
    }
  }
};

module.exports = categoryController;