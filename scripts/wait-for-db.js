import net from 'node:net';
import { URL } from 'node:url';
import dotenv from 'dotenv';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../server/.env') });

const dbUrl = process.env.DATABASE_URL || 'postgresql://projectmate:projectmate@localhost:5432/projectmate';
let parsed;
try {
  parsed = new URL(dbUrl);
} catch {
  parsed = new URL('postgresql://localhost:5432');
}

const host = parsed.hostname || 'localhost';
const port = parseInt(parsed.port || '5432', 10);
const start = Date.now();
const timeout = 60000;

console.log(`Waiting for PostgreSQL database at ${host}:${port}...`);

function check() {
  const socket = new net.Socket();
  socket.setTimeout(2000);

  socket.on('connect', () => {
    socket.destroy();
    console.log(`Database is accepting connections on ${host}:${port}.`);
    process.exit(0);
  });

  socket.on('error', () => {
    socket.destroy();
    if (Date.now() - start > timeout) {
      console.error(`Timed out waiting for database connection at ${host}:${port}.`);
      process.exit(1);
    }
    setTimeout(check, 1000);
  });

  socket.on('timeout', () => {
    socket.destroy();
    if (Date.now() - start > timeout) {
      console.error(`Timed out waiting for database connection at ${host}:${port}.`);
      process.exit(1);
    }
    setTimeout(check, 1000);
  });

  socket.connect(port, host);
}

check();
