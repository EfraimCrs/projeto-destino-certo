// frontend/post.js

// --- Seletores e Variáveis ---
const postTitleEl = document.getElementById('post-title');
const postDateEl = document.getElementById('post-date');
const postContentEl = document.getElementById('post-content');
const apiUrl = 'http://localhost:3000/posts';

// --- Funções ---

// Reutilizamos a função de formatar data
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateDateString('pt-BR', options);
}

/**
 * Pega o ID do post da URL da página.
 * @returns {string | null} - O ID do post ou null se não for encontrado.
 */
function getPostIdFromUrl() {
    // Cria um objeto para manipular os parâmetros da URL
    const params = new URLSearchParams(window.location.search);
    return params.get('id'); // Pega o valor do parâmetro 'id'
}

/**
 * Busca um único post na API usando o ID.
 */
async function fetchPost() {
    const postId = getPostIdFromUrl();

    // Se não houver ID na URL, exibe um erro
    if (!postId) {
        postTitleEl.textContent = "Post não encontrado!";
        postContentEl.textContent = "Nenhum ID de post foi fornecido na URL.";
        return;
    }

    try {
        const response = await fetch(`${apiUrl}/${postId}`);

        if (!response.ok) {
            // Se a resposta for 404 ou outro erro
            throw new Error('Post não encontrado.');
        }

        const post = await response.json();

        // Preenche o HTML com os dados do post
        postTitleEl.textContent = post.title;
        postDateEl.textContent = `Publicado em ${formatDate(post.created_at)}`;
        postContentEl.textContent = post.content;
        document.title = post.title; // Atualiza o título da aba do navegador

    } catch (error) {
        console.error("Erro ao buscar o post:", error);
        postTitleEl.textContent = "Erro ao carregar o post";
        postContentEl.textContent = "Não foi possível encontrar o post solicitado. Verifique se o link está correto e tente novamente.";
    }
}

// --- Inicialização ---
fetchPost();