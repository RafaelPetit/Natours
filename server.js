const mongoose = require('mongoose');
const dotenv = require('dotenv');
const app = require('./app');

dotenv.config({ path: './.env' });

console.log('NODE_ENV:', JSON.stringify(process.env.NODE_ENV));

const DB = process.env.DATABASE.replace(
  '<db_password>',
  process.env.DATABASE_PASSWORD,
);

mongoose
  .connect(DB, {
    serverApi: {
      version: '1',
      strict: true,
      deprecationErrors: true,
    },
    dbName: process.env.DATABASE_NAME,
  })
  .then(() =>
    console.log('DB conectado em:', mongoose.connection.db.databaseName),
  )
  .catch((err) => console.log('Erro conexão DB:', err));

const port = process.env.PORT || 3000;
app.listen(port);
