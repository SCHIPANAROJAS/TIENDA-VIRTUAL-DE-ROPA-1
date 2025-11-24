require('dotenv').config();
const express = require('express');
const cors = require('cors');

const categoriasRoutes = require('./routes/categorias');
const productosRoutes = require('./routes/productos');
const carritoRoutes = require('./routes/carrito');

const app = express();
app.use(cors());
app.use(express.json());

// Rutas
app.use('/categorias', categoriasRoutes);
app.use('/productos', productosRoutes);
app.use('/carrito', carritoRoutes);

// Ruta raíz (opcional)
app.get('/', (req, res) => res.send('API Tienda funcionando 🚀'));

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Servidor backend corriendo en http://localhost:${PORT}`));
