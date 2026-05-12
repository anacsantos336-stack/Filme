require('dotenv').config();

const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Conexao com o banco
const db = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'filme'
});

// Testar conexao
db.connect((err) => {
  if (err) {
    console.log('Erro ao conectar no MySQL:', err.message);
    console.log('Confira DB_USER, DB_PASSWORD e DB_NAME no arquivo .env');
  } else {
    console.log('Conectado ao MySQL!');
  }
});

// Rota teste
app.get('/', (req, res) => {
  res.send('API funcionando!');
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
