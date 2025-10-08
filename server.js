const mongoose = require('mongoose');
const dotenv = require('dotenv');

process.on('uncaughtException', (err) => {
  console.log('UNCAUGHT EXCEPTION! 💥 Shutting down...');
  console.log(err.name, err.message);
  process.exit(1);
});

dotenv.config({ path: './.env' });
const app = require('./app');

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
    family: 4,
  })
  .then(() => {
    console.log(
      `DB connection successful at: ${mongoose.connection.db.databaseName}`,
    );
  });

const port = process.env.PORT || 3000;
const server = app.listen(port);

process.on('unhandledRejection', (err) => {
  console.log('UNHANDLED REJECTION! 💥 Shutting down...');
  console.log(err.name, err.message);
  server.close(() => {
    process.exit(1);
  });
});
