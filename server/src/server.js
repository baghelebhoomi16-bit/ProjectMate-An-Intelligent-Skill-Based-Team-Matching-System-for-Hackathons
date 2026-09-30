import http from 'node:http';
import { createApp } from './app.js';
import { createSocketServer } from './sockets/index.js';
import { services } from './services/index.js';
import { env } from './config/env.js';
import { logger } from './config/logger.js';
import { prisma } from './config/db.js';

const app = createApp();
const httpServer = http.createServer(app);

const io = createSocketServer(httpServer, {
  chatService: services.chat,
  env,
});

const server = httpServer.listen(env.PORT, () => {
  logger.info(`ProjectMate Server listening on port ${env.PORT} in ${env.NODE_ENV} mode`);
});

const shutdown = async (signal) => {
  logger.info(`Received ${signal}. Shutting down gracefully...`);
  io.close();
  server.close(async () => {
    logger.info('HTTP and WebSocket server closed.');
    await prisma.$disconnect();
    logger.info('Database disconnected.');
    process.exit(0);
  });

  setTimeout(() => {
    logger.error('Could not close connections in time, forcefully shutting down');
    process.exit(1);
  }, 10000);
};

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
process.on('unhandledRejection', (err) => {
  logger.error(err, 'Unhandled Promise Rejection');
});
process.on('uncaughtException', (err) => {
  logger.error(err, 'Uncaught Exception');
  process.exit(1);
});
