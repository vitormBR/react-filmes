
const optionsFrom = (model, labelField) => ({ model, labelField });

module.exports = {
  movies: {
    model: 'Movie',
    label: 'Filmes',
    singular: 'Filme',
    fields: [
      { name: 'title', label: 'Título', type: 'text', required: true },
      { name: 'releaseYear', label: 'Ano de lançamento', type: 'number' },
      { name: 'durationMinutes', label: 'Duração (min)', type: 'number' },
      { name: 'directorId', label: 'Diretor', type: 'select', association: 'Director', options: optionsFrom('Director', 'name') },
      { name: 'genres', label: 'Gêneros', type: 'multiselect', association: 'genres', options: optionsFrom('Genre', 'name') },
      { name: 'actors', label: 'Elenco', type: 'multiselect', association: 'actors', options: optionsFrom('Actor', 'name') },
    ],
  },
  'movie-details': {
    model: 'MovieDetail',
    label: 'Detalhes',
    singular: 'Detalhe do filme',
    fields: [
      { name: 'movieId', label: 'Filme', type: 'select', required: true, association: 'Movie', options: optionsFrom('Movie', 'title') },
      { name: 'synopsis', label: 'Sinopse', type: 'textarea', listable: false },
      { name: 'budget', label: 'Orçamento (US$)', type: 'number' },
      { name: 'trailerUrl', label: 'URL do trailer', type: 'text', listable: false },
    ],
  },
  directors: {
    model: 'Director',
    label: 'Diretores',
    singular: 'Diretor',
    fields: [
      { name: 'name', label: 'Nome', type: 'text', required: true },
      { name: 'nationality', label: 'Nacionalidade', type: 'text' },
      { name: 'birthDate', label: 'Nascimento', type: 'date' },
    ],
  },
  genres: {
    model: 'Genre',
    label: 'Gêneros',
    singular: 'Gênero',
    fields: [{ name: 'name', label: 'Nome', type: 'text', required: true }],
  },
  actors: {
    model: 'Actor',
    label: 'Atores',
    singular: 'Ator',
    fields: [
      { name: 'name', label: 'Nome', type: 'text', required: true },
      { name: 'birthDate', label: 'Nascimento', type: 'date' },
    ],
  },
  reviews: {
    model: 'Review',
    label: 'Avaliações',
    singular: 'Avaliação',
    fields: [
      { name: 'movieId', label: 'Filme', type: 'select', required: true, association: 'Movie', options: optionsFrom('Movie', 'title') },
      { name: 'userId', label: 'Usuário', type: 'select', required: true, association: 'User', options: optionsFrom('User', 'name') },
      { name: 'rating', label: 'Nota (1 a 5)', type: 'number', required: true },
      { name: 'comment', label: 'Comentário', type: 'textarea' },
    ],
  },
  users: {
    model: 'User',
    label: 'Usuários',
    singular: 'Usuário',
    fields: [
      { name: 'name', label: 'Nome', type: 'text', required: true },
      { name: 'email', label: 'E-mail', type: 'text', required: true },
      { name: 'password', label: 'Senha', type: 'password', listable: false },
      { name: 'roleId', label: 'Papel', type: 'select', required: true, association: 'Role', options: optionsFrom('Role', 'name') },
    ],
  },
  roles: {
    model: 'Role',
    label: 'Papéis',
    singular: 'Papel',
    fields: [
      { name: 'name', label: 'Nome', type: 'text', required: true },
      { name: 'description', label: 'Descrição', type: 'text' },
    ],
  },
};
