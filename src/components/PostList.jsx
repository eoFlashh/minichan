export function PostList({ loading, posts, saving, onDelete, onEdit }) {
  if (loading) {
    return <p className="status">Carregando postagens...</p>
  }

  return (
    <div className="list">
      {posts.map((post) => (
        <article className="post" key={post.id}>
          <div className="post-content">
            <span className="post-id">Anonimo #{post.id}</span>
            <h2>{post.title}</h2>
            <p>{post.body}</p>
          </div>

          <div className="post-actions">
            <button
              className="button secondary"
              disabled={saving}
              onClick={() => onEdit(post)}
              type="button"
            >
              Editar
            </button>
            <button
              className="button danger"
              disabled={saving}
              onClick={() => onDelete(post.id)}
              type="button"
            >
              Excluir
            </button>
          </div>
        </article>
      ))}
    </div>
  )
}
