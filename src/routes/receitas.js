import {
  criarReceita,
  listarReceitas,
  buscarReceitaPorId,
  atualizarReceita,
  deletarReceita
} from "../controllers/receitasController.js";

async function receitasRoutes(fastify, options) {
  fastify.post("/receitas", criarReceita);
  fastify.get("/receitas", listarReceitas);
  fastify.get("/receitas/:id", buscarReceitaPorId);
  fastify.put("/receitas/:id", atualizarReceita);
  fastify.delete("/receitas/:id", deletarReceita);
}

export default receitasRoutes;
