// --- Seletores e Variáveis Globais ---
const postsContainer = document.getElementById('posts-container');
const apiUrl = 'http://localhost:3000/posts'; // A URL da nossa API de posts


// --- Funções ---

/**
 * Formata a data do formato ISO (vindo do DB) para o formato local (dd/mm/aaaa).
 * @param {string} dateString - A data em formato de string.
 * @returns {string} - A data formatada.
 */
function formatDate(dateString) {
    const options = { year: 'numeric', month: '2-digit', day: '2-digit' };
    return new Date(dateString).toLocaleDateString('pt-BR', options);
}

/**
 * Renderiza os posts na página, criando um card para cada um.
 * @param {Array} posts - Um array de objetos, onde cada objeto é um post.
 */
function renderPosts(posts) {
    // Limpa o container para garantir que não haja conteúdo duplicado
    postsContainer.innerHTML = '';

    // Se não houver posts, exibe uma mensagem
    if (posts.length === 0) {
        postsContainer.innerHTML = '<p>Ainda não há nenhuma postagem. Que tal criar a primeira?</p>';
        return;
    }

    // Para cada post no array, cria um elemento HTML
    posts.forEach(post => {
        const postCard = document.createElement('a');
        postCard.href = `post.html?id=${post.id}`; // Link para a página de detalhes do post
        postCard.className = 'post-card'; // Adiciona a classe para estilização

        // Cria um trecho do conteúdo para exibir no card (primeiros 100 caracteres)
        const contentSnippet = post.content.substring(0, 100) + '...';

        // Define o HTML interno do card
        postCard.innerHTML = `
            <div class="post-card-content">
                <h3>${post.title}</h3>
                <p>${contentSnippet}</p>
                <span class="post-date">${formatDate(post.created_at)}</span>
            </div>
        `;

        // Adiciona o card recém-criado ao container na página
        postsContainer.appendChild(postCard);
    });
}

/**
 * Busca os posts da API do backend.
 */
async function fetchPosts() {
    try {
        // Faz a requisição GET para a nossa API
        const response = await fetch(apiUrl);

        if (!response.ok) {
            throw new Error('A resposta da rede não foi "ok"');
        }

        // Converte a resposta em JSON
        const posts = await response.json();
        
        // Chama a função para renderizar os posts na tela
        renderPosts(posts);

    } catch (error) {
        // Em caso de erro, exibe uma mensagem de erro no container
        console.error('Erro ao buscar as postagens:', error);
        postsContainer.innerHTML = '<p style="color: red;">Erro ao carregar as postagens. Verifique se o servidor backend está rodando.</p>';
    }
}


// --- Inicialização ---
// Chama a função para buscar os posts assim que o script é carregado
fetchPosts();