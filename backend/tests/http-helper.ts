import './test-env.js';

import type { Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { app } from '../src/app.js';
import { prisma } from '../src/config/prisma.js';

let server: Server;
let baseUrl: string;

export async function startTestServer() {
  await prisma.$connect();

  await new Promise<void>((resolve, reject) => {
    server = app.listen(0, '127.0.0.1', (error) => {
      if (error) {
        reject(error);
      } else {
        resolve();
      }
    });
  });

  const address = server.address() as AddressInfo;

  baseUrl = `http://127.0.0.1:${address.port}/api`;
}

export async function stopTestServer() {
  try {
    if (server) {
      await new Promise<void>((resolve, reject) => {
        server.close((error) => {
          if (error) {
            reject(error);
          } else {
            resolve();
          }
        });
      });
    }
  } finally {
    await prisma.$disconnect();
  }
}

export async function clearDatabase() {
  await prisma.$transaction([
    prisma.recipe.deleteMany(),
    prisma.category.deleteMany(),
    prisma.cuisine.deleteMany(),
  ]);
}

export async function request(
  path: string,
  options: RequestInit = {},
) {
  return fetch(`${baseUrl}${path}`, options);
}