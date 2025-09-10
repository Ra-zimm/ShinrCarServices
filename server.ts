import Fastify from "fastify";
import { AppDataSource } from "./src/database/database.js";
import { Car } from "./src/entities/cars.js";
import carRoutes from "./src/routes/carRoutes.js";
import "reflect-metadata";
import * as dotenv from "dotenv";
import { fileURLToPath } from "url";
import { dirname, resolve } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
dotenv.config({ path: resolve(__dirname, "env", ".env") });

const server = Fastify();

async function start() {
  try {
     
    await AppDataSource.initialize();
    console.log("✅ Database connected");

    server.register(carRoutes);

    const port = Number(process.env.PORT) || 3000;
    await server.listen({ port });
    console.log(`🚀 Server running on http://localhost:${port}`);
  } catch (err) {
    console.error("❌ Error starting server:", err);
    process.exit(1);
  }
}

start();

