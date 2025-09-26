
// Importa todas as funções do controller de receitas
import * as receitasController from '../controllers/receitasController.js';


// Faz um mock do módulo de conexão com o banco (pool),
// assim os testes não acessam o banco de dados real.
// O jest.fn() cria funções "falsas" que podemos controlar no teste.
jest.mock('../db/pool.js', () => ({
  __esModule: true,
  default: {
    query: jest.fn()
  }
}));
// Importa o pool mockado para poder configurar o retorno nos testes
import pool from '../db/pool.js';


// O describe agrupa vários testes relacionados
describe('Receitas Controller', () => {
  // Limpa o histórico dos mocks após cada teste
  afterEach(() => jest.clearAllMocks());


  // Testa a função de criar uma receita
  test('criarReceita deve inserir e retornar a receita', async () => {
    // Simula o objeto req (requisição) e reply (resposta)
    const req = { body: { titulo: 'Bolo', ingredientes: 'Farinha', modoPreparo: 'Misture' } };
    const reply = {};
    // Define o retorno "falso" do pool.query
    pool.query.mockResolvedValue({ rows: [{ id: 1, ...req.body }] });
    // Executa a função do controller
    const result = await receitasController.criarReceita(req, reply);
    // Verifica se o pool.query foi chamado corretamente
    expect(pool.query).toHaveBeenCalledWith(
      expect.stringContaining('INSERT INTO receitas'),
      ['Bolo', 'Farinha', 'Misture']
    );
    // Verifica se o resultado é o esperado
    expect(result).toEqual({ id: 1, ...req.body });
  });


  // Testa a função de listar todas as receitas
  test('listarReceitas deve retornar todas as receitas', async () => {
    pool.query.mockResolvedValue({ rows: [{ id: 1 }, { id: 2 }] });
    const result = await receitasController.listarReceitas({}, {});
    expect(pool.query).toHaveBeenCalledWith('SELECT * FROM receitas ORDER BY id');
    expect(result).toEqual([{ id: 1 }, { id: 2 }]);
  });


  // Testa buscar uma receita existente pelo id
  test('buscarReceitaPorId deve retornar receita existente', async () => {
    pool.query.mockResolvedValue({ rows: [{ id: 1 }] });
    const req = { params: { id: 1 } };
    const result = await receitasController.buscarReceitaPorId(req, {});
    expect(result).toEqual({ id: 1 });
  });


  // Testa buscar uma receita que não existe
  test('buscarReceitaPorId deve retornar mensagem se não encontrar', async () => {
    pool.query.mockResolvedValue({ rows: [] });
    const req = { params: { id: 99 } };
    const result = await receitasController.buscarReceitaPorId(req, {});
    expect(result).toEqual({ mensagem: 'Receita não encontrada' });
  });


  // Testa atualizar uma receita existente
  test('atualizarReceita deve atualizar e retornar receita', async () => {
    const req = { params: { id: 1 }, body: { titulo: 'Novo', ingredientes: 'Novo', modoPreparo: 'Novo' } };
    pool.query.mockResolvedValue({ rows: [{ id: 1, ...req.body }] });
    const result = await receitasController.atualizarReceita(req, {});
    expect(result).toEqual({ id: 1, ...req.body });
  });


  // Testa deletar uma receita existente
  test('deletarReceita deve deletar e retornar receita', async () => {
    const req = { params: { id: 1 } };
    pool.query.mockResolvedValue({ rows: [{ id: 1 }] });
    const result = await receitasController.deletarReceita(req, {});
    expect(result).toEqual({ id: 1 });
  });

  // Você pode criar mais testes para cobrir outros cenários, como erros do banco, dados inválidos, etc.
});
