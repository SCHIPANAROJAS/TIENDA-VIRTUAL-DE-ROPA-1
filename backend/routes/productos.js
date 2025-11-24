const express = require('express');
const router = express.Router();
const { sql, config } = require('../db');

// Todos los productos
router.get('/', async (req, res) => {
  try {
    const pool = await sql.connect(config);
    const result = await pool.request().query('SELECT * FROM Productos');
    res.json(result.recordset);
  } catch (err) {
    console.error(err);
    res.status(500).send('Error obteniendo productos');
  }
});

// Productos por categoría (id numérico)
router.get('/categoria/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const pool = await sql.connect(config);
    const result = await pool.request()
      .input('categoria_id', sql.Int, parseInt(id))
      .query('SELECT * FROM Productos WHERE categoria_id = @categoria_id');
    res.json(result.recordset);
  } catch (err) {
    console.error(err);
    res.status(500).send('Error al filtrar productos');
  }
});

// Obtener producto por ID
router.get('/:id', async (req, res) => {
    const { id } = req.params;
  
    try {
      const pool = await sql.connect(config);
      const result = await pool.request()
        .input("id", sql.Int, parseInt(id))
        .query("SELECT * FROM Productos WHERE id = @id");
  
      if (result.recordset.length === 0) {
        return res.status(404).json({ mensaje: "Producto no encontrado" });
      }
  
      res.json(result.recordset[0]);
    } catch (err) {
      console.error(err);
      res.status(500).send("Error obteniendo producto por ID");
    }
  });
  

module.exports = router;
