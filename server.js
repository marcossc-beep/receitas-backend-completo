import Fastify from "fastify";
import pkg from "pg";

const { Pool } = pkg;
const servidor = Fastify({
  logger: true, // ajuda a ver as requisições no console
});

// Conexão com o banco
const pool = new Pool({
  user: "local",
  host: "localhost",
  database: "receitas",
  password: "12345",
  port: 5432,
});

// Rota de teste
servidor.get("/", () => {
  return "Servidor rodando 🚀";
});

// ------------------- CRUD receitas -------------------

// CREATE - inserir receita
servidor.post("/receitas", async (req, reply) => {
  const { titulo, ingredientes, modoPreparo } = req.body;
  const result = await pool.query(
    "INSERT INTO receitas (titulo, ingredientes, modoPreparo) VALUES ($1, $2, $3) RETURNING *",
    [titulo, ingredientes, modoPreparo]
  );
  return result.rows[0];
});

// READ - listar todos
servidor.get("/receitas", async () => {
  const result = await pool.query("SELECT * FROM receitas ORDER BY id");
  return result.rows;
});

// READ - buscar por id
servidor.get("/receitas/:id", async (req) => {
  const { id } = req.params;
  const result = await pool.query("SELECT * FROM receitas WHERE id = $1", [id]);
  return result.rows[0] || { mensagem: "Receita não encontrada" };
});

// UPDATE - atualizar por id
servidor.put("/receitas/:id", async (req) => {
  const { id } = req.params;
  const { titulo, ingredientes, modoPreparo } = req.body;
  const result = await pool.query(
    "UPDATE receitas SET titulo = $1, ingredientes = $2, modoPreparo = $3 WHERE id = $4 RETURNING *",
    [titulo, ingredientes, modoPreparo, id]
  );
  return result.rows[0] || { mensagem: "Receita não encontrada" };
});

// DELETE - remover por id
servidor.delete("/receitas/:id", async (req) => {
  const { id } = req.params;
  const result = await pool.query(
    "DELETE FROM receitas WHERE id = $1 RETURNING *",
    [id]
  );
  return result.rows[0] || { mensagem: "Receita não encontrada" };
});

// ---------------------------------------------------

// Subir servidor
servidor.listen({ port: 3000 });
