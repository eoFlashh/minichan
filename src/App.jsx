import './App.css'
import { PostForm } from './components/PostForm'
import { PostList } from './components/PostList'
import { usePosts } from './api/usePosts'

function App() {
  const {
    posts,
    editingPost,
    loading,
    saving,
    error,
    createPost,
    updatePost,
    deletePost,
    startEdit,
    cancelEdit,
  } = usePosts()

  function handleSubmit(postData) {
    if (editingPost) {
      return updatePost(editingPost.id, postData)
    }

    return createPost(postData)
  }

  return (
    <main className="page">
      <header className="page-header">
          <h1>minichan</h1>
        <span className="counter">{posts.length} posts</span>
      </header>

      {error && <p className="alert">{error}</p>}

      <section className="layout" aria-label="Gerenciamento de postagens">
        <PostForm
          key={editingPost?.id ?? 'new-post'}
          editingPost={editingPost}
          saving={saving}
          onCancel={cancelEdit}
          onSubmit={handleSubmit}
        />

        <PostList
          loading={loading}
          posts={posts}
          saving={saving}
          onDelete={deletePost}
          onEdit={startEdit}
        />
      </section>
    </main>
  )
}

export default App
