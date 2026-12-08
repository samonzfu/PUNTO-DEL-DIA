import pool from '../configuracion/baseDatos.js';

export async function buscarPorEmail(email) {
  const [filas] = await pool.query('SELECT * FROM usuarios WHERE email = ?', [email]);
  return filas[0] || null;
}

export async function crearUsuario({ nombre, apellidos, email, passwordHash, telefono }) {
  const [resultado] = await pool.query(
    'INSERT INTO usuarios (nombre, apellidos, email, password_hash, telefono) VALUES (?, ?, ?, ?, ?)',
    [nombre, apellidos, email, passwordHash, telefono || null]
  );
  return resultado.insertId;
}
