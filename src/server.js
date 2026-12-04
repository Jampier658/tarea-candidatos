const app = require('./app');
const db = require('./config/db');

const PORT = process.env.PORT || 3000;

async function iniciarServidor() {
  try {
    await db.query('SELECT 1');
    console.log('Conectado a MySQL correctamente.');

    app.listen(PORT, () => {
      console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Error al conectar a MySQL:', error.message);
  }
}

iniciarServidor();