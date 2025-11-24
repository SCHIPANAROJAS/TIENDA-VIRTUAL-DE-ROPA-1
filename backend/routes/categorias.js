const express = require('express');
const router = express.Router();
const { sql, config } = require('../db');

router.get('/', async (req, res) => {
  try {
    const pool = await sql.connect(config);
    const result = await pool.request().query('SELECT * FROM Categorias ORDER BY id');
    res.json(result.recordset);
  } catch (err) {
    console.error(err);
    res.status(500).send('Error obteniendo categorías');
  }
});

module.exports = router;
