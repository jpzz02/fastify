import fastify from "fastify";
import { prisma } from './db.js';
import bookRoutes from "./routes/books.js";

export function buildApp() {
    const app = Fastify({ logger: true });

//deixa o prisma disponivel no fastify

app.decorate('prisma',prisma);

//Rotas
app.register(bookRoutes);

app.addHook('onClose', async (instance) => {
    await instance.prisma.$disconecct();
});

return app;

}