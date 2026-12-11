const API_URL = 'http://localhost:3000/movies';

async function request(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`Erreur API (${response.status})`);
  }

  if (response.status === 204) return null;
  return response.json();
}

export const movieService = {
  getAll: () => request(API_URL),
  getById: (id) => request(`${API_URL}/${id}`),
  create: (movie) => request(API_URL, {
    method: 'POST',
    body: JSON.stringify(movie),
  }),
  update: (id, movie) => request(`${API_URL}/${id}`, {
    method: 'PUT',
    body: JSON.stringify(movie),
  }),
  remove: (id) => request(`${API_URL}/${id}`, { method: 'DELETE' }),
};
