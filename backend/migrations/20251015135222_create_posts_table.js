// dentro de backend/migrations/xxxx_create_posts_table.js

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function(knex) {
  // A função 'up' é executada quando aplicamos a migration (para criar a tabela)
  return knex.schema.createTable('posts', (table) => {
    table.increments('id').primary(); // Campo 'id', chave primária que se auto-incrementa
    table.string('title').notNullable(); // Campo 'title' (título), tipo texto, não pode ser nulo
    table.text('content').notNullable(); // Campo 'content' (conteúdo), tipo texto longo, não pode ser nulo
    table.timestamp('created_at').defaultTo(knex.fn.now()); // Campo de data, com o valor padrão sendo a data atual
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
  // A função 'down' é executada quando revertemos a migration (para deletar a tabela)
  return knex.schema.dropTable('posts');
};