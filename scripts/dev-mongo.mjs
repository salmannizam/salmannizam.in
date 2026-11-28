import fs from "fs";
import path from "path";
import { MongoMemoryServer } from "mongodb-memory-server";

const dbPath = path.resolve(process.cwd(), ".local-mongo-data");
fs.mkdirSync(dbPath, { recursive: true });

const mongod = await MongoMemoryServer.create({
  instance: {
    port: 27017,
    dbName: "salmannizam",
    dbPath,
    storageEngine: "wiredTiger",
  },
});

console.log(`Local MongoDB ready at ${mongod.getUri()}salmannizam`);

const shutdown = async () => {
  console.log("Stopping local MongoDB...");
  await mongod.stop();
  process.exit(0);
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
