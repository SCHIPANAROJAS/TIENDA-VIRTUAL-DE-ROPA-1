const express = require('express');
const router = express.Router();
const { sql, config } = require('../db');

// Para prueba: obtener items del carrito (temporal)
router.get('/', async (req, res) => {
  try {
    const pool = await sql.connect(config);
    // Aquí deberías cambiar por tu lógica real de carrito por usuario
    const result = await pool.request().query('SELECT * FROM CART_ITEMS');
    res.json(result.recordset);
  } catch (err) {
    console.error(err);
    res.status(500).send('Error obteniendo carrito');
  }
});

module.exports = router;
