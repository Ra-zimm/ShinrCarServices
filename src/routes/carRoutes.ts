import type { FastifyInstance } from "fastify";
import { AppDataSource } from "../database/database.js";
import { Car } from "../entities/cars.js";

export default async function carRoutes(server: FastifyInstance) {
    const carRepo = AppDataSource.getRepository(Car);

    server.get("/cars/by-make/:make", async (req) => {
        const { make } = req.params as { make: string };
        return await carRepo.find({
          where: { make },
          relations: ["category"],
        });
      });

      server.get("/cars/by-category/:name", async (req) => {
        const { name } = req.params as { name: string };
      
        return await carRepo.find({
          where: { category: { name } },  
          relations: ["category"],
        });
      });
      
}