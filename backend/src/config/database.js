const mysql = require('mysql2');

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'root', 
  database: 'noticias_db',
  waitForConnections: true,
  connectionLimit: 10
});

const promisePool = pool.promise();

pool.getConnection((err, connection) => {
  if (err) {
    console.error('❌ Error conectando a MySQL:', err.message);
    return;
  }
  console.log('✓ Conectado a MySQL');
  connection.release();
});

module.exports = promisePool;