const express = require('express');
const cors = require('cors');

// --- Configuração do Banco de Dados (Knex) ---
// 1. Importa as configurações do nosso arquivo knexfile.js
const knexConfig = require('./knexfile').development; 
// 2. Inicializa o Knex com as configurações para o ambiente de desenvolvimento
const db = require('knex')(knexConfig);


// --- Configuração do Servidor Express ---
const app = express();
const PORT = 3000; // Você pode usar outra porta se preferir

// --- Middlewares ---
app.use(cors()); // Permite que o nosso frontend (em outra porta) faça requisições para o backend
app.use(express.json()); // Permite que o servidor entenda requisições com corpo no formato JSON


// --- Rotas da API ---

// ROTA [GET] /posts - Para listar todos os posts
// Usamos 'async' porque operações de banco de dados são assíncronas
app.get('/posts', async (req, res) => {
    try {
        // 3. Usa o Knex para buscar todos os registros ('*') da tabela 'posts'
        const posts = await db('posts').select('*');
        
        // 4. Retorna a lista de posts como uma resposta JSON
        res.json(posts);

    } catch (error) {
        // Em caso de erro, exibe no console e envia uma mensagem de erro
        console.error(error);
        res.status(500).json({ message: "Erro ao buscar posts." });
    }
});

// ROTA [POST] /posts - Para criar um novo post
app.post('/posts', async (req, res) => {
    try {
        // 1. Pega o título e o conteúdo do corpo (body) da requisição
        const { title, content } = req.body;

        // 2. Validação simples: verifica se ambos os campos foram enviados
        if (!title || !content) {
            return res.status(400).json({ message: "Título e conteúdo são obrigatórios." });
        }

        // 3. Usa o Knex para inserir o novo post na tabela 'posts'
        // O método .returning('*') faz com que o post recém-criado seja retornado
        const [newPost] = await db('posts').insert({ title, content }).returning('*');

        // 4. Retorna o post recém-criado com o status 201 (Created)
        res.status(201).json(newPost);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Erro ao criar novo post." });
    }
});

// ROTA [PUT] /posts/:id - Para atualizar um post existente
app.put('/posts/:id', async (req, res) => {
    try {
        // 1. Pega o ID do post dos parâmetros da rota
        const { id } = req.params;
        // 2. Pega o novo título e conteúdo do corpo da requisição
        const { title, content } = req.body;

        // 3. Validação: verifica se os campos não estão vazios
        if (!title || !content) {
            return res.status(400).json({ message: "Título e conteúdo são obrigatórios." });
        }

        // 4. Usa o Knex para encontrar o post pelo ID e atualizar seus dados
        const updatedCount = await db('posts').where({ id: id }).update({ title, content });

        // 5. Se nenhum registro foi atualizado (ID não existe), retorna erro 404
        if (updatedCount === 0) {
            return res.status(404).json({ message: "Post não encontrado." });
        }

        // 6. Retorna uma mensagem de sucesso
        res.status(200).json({ message: "Post atualizado com sucesso." });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Erro ao atualizar o post." });
    }
});


// ROTA [DELETE] /posts/:id - Para deletar um post
app.delete('/posts/:id', async (req, res) => {
    try {
        // 1. Pega o ID dos parâmetros da rota
        const { id } = req.params;

        // 2. Usa o Knex para encontrar o post pelo ID e deletá-lo
        const deletedCount = await db('posts').where({ id: id }).del();

        // 3. Se nenhum registro foi deletado (ID não existe), retorna erro 404
        if (deletedCount === 0) {
            return res.status(404).json({ message: "Post não encontrado." });
        }

        // 4. Retorna o status 204 No Content, que indica sucesso sem corpo de resposta
        res.status(204).send();

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Erro ao deletar o post." });
    }
});


// --- Inicialização do Servidor ---
app.listen(PORT, () => {
    console.log(`✅ Servidor rodando na porta ${PORT}.`);
    console.log('Para testar a listagem de posts, acesse: http://localhost:3000/posts');
});