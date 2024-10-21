/* eslint-disable no-console */
// /* eslint-disable no-console */
import { Server } from 'http';
import mongoose from 'mongoose';
import config from './config/index';
import { app } from './app';
const port = 5000;

//! app

process.on('uncaughtException', error => {
  console.error(error);
  process.exit(1);
});

let server: Server;

async function main() {
  try {
    await mongoose.connect(config.database_url as string);
    console.log('DB Connected on Successfully');
    server = app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  } catch (error) {
    console.error(error);
    throw error;
  }
  process.on('unhandledRejection', error => {
    if (server) {
      server.close(() => {
        console.error(error);
        process.exit(1);
      });
    } else {
      process.exit(1);
    }
  });
}

main().catch(err => console.error(err));

process.on('SIGTERM', () => {
  console.log('SIGTERM is received');
  if (server) {
    server.close();
  }
});
