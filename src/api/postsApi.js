const BASE_URL = 'https://jsonplaceholder.typicode.com/posts'

async function request(url, options) {
  const response = await fetch(url, options)

  if (!response.ok) {
    throw new Error('Nao foi possivel concluir a operacao.')
  }

  return response.status === 204 ? null : response.json()
}

export function getPosts() {
  return request(`${BASE_URL}?_limit=6`)
}

export function createPost(post) {
  return request(BASE_URL, {
    method: 'POST',
    body: JSON.stringify({ ...post, userId: 1 }),
    headers: {
      'Content-Type': 'application/json',
    },
  })
}

export function updatePost(apiId, post) {
  return request(`${BASE_URL}/${apiId}`, {
    method: 'PUT',
    body: JSON.stringify({ ...post, id: apiId, userId: 1 }),
    headers: {
      'Content-Type': 'application/json',
    },
  })
}

export function deletePost(apiId) {
  return request(`${BASE_URL}/${apiId}`, {
    method: 'DELETE',
  })
}
