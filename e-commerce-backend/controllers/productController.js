const Product = require('../models/Product');

const productController = {
  async create(req, res) {
    try {
      const productId = await Product.create(req.body);
      const product = await Product.findById(productId);

      res.status(201).json({
        message: 'Produto criado com sucesso',
        product
      });
    } catch (error) {
      console.error('Erro ao criar produto:', error);
      res.status(500).json({ error: 'Erro interno do servidor' });
    }
  },

  async getAll(req, res) {
    try {
      const products = await Product.findAll();
      res.json({ products });
    } catch (error) {
      console.error('Erro ao buscar produtos:', error);
      res.status(500).json({ error: 'Erro interno do servidor' });
    }
  },

  async getById(req, res) {
    try {
      const { id } = req.params;
      const product = await Product.findById(id);

      if (!product) {
        return res.status(404).json({ error: 'Produto não encontrado' });
      }

      res.json({ product });
    } catch (error) {
      console.error('Erro ao buscar produto:', error);
      res.status(500).json({ error: 'Erro interno do servidor' });
    }
  }
};

module.exports = productController;