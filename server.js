import Fastify from "fastify";
import receitasRoutes from "./src/routes/receitas.js";

const servidor = Fastify({
  logger: true,
});

servidor.get("/", () => {
  return "Servidor rodando";
});

// Registrar rotas de receitas
servidor.register(receitasRoutes);

// Subir servidor
servidor.listen({ port: 3000 });
