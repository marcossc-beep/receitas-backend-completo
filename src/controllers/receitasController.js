import pool from "../db/pool.js";

export async function criarReceita(req, reply) {
  const { titulo, ingredientes, modoPreparo } = req.body;
  const result = await pool.query(
    "INSERT INTO receitas (titulo, ingredientes, modoPreparo) VALUES ($1, $2, $3) RETURNING *",
    [titulo, ingredientes, modoPreparo]
  );
  return result.rows[0];
}

export async function listarReceitas(req, reply) {
  const result = await pool.query("SELECT * FROM receitas ORDER BY id");
  return result.rows;
}

export async function buscarReceitaPorId(req, reply) {
  const { id } = req.params;
  const result = await pool.query("SELECT * FROM receitas WHERE id = $1", [id]);
  return result.rows[0] || { mensagem: "Receita não encontrada" };
}

export async function atualizarReceita(req, reply) {
  const { id } = req.params;
  const { titulo, ingredientes, modoPreparo } = req.body;
  const result = await pool.query(
    "UPDATE receitas SET titulo = $1, ingredientes = $2, modoPreparo = $3 WHERE id = $4 RETURNING *",
    [titulo, ingredientes, modoPreparo, id]
  );
  return result.rows[0] || { mensagem: "Receita não encontrada" };
}

export async function deletarReceita(req, reply) {
  const { id } = req.params;
  const result = await pool.query(
    "DELETE FROM receitas WHERE id = $1 RETURNING *",
    [id]
  );
  return result.rows[0] || { mensagem: "Receita não encontrada" };
}
