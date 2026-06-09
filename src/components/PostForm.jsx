import { useState } from 'react'

const initialForm = {
  title: '',
  body: '',
}

export function PostForm({ editingPost, saving, onCancel, onSubmit }) {
  const [form, setForm] = useState(() =>
    editingPost
      ? { title: editingPost.title, body: editingPost.body }
      : initialForm,
  )

  function handleChange(event) {
    const { name, value } = event.target
    setForm((currentForm) => ({ ...currentForm, [name]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()

    const saved = await onSubmit({
      title: form.title.trim(),
      body: form.body.trim(),
    })

    if (saved && !editingPost) {
      setForm(initialForm)
    }
  }

  const isInvalid = !form.title.trim() || !form.body.trim()

  return (
    <form className="editor" onSubmit={handleSubmit}>
      <h2>{editingPost ? 'Editar postagem' : 'Nova postagem'}</h2>

      <div className="field">
        <label htmlFor="post-title">Assunto</label>
        <input
          id="post-title"
          name="title"
          onChange={handleChange}
          placeholder="Digite o assunto"
          type="text"
          value={form.title}
        />
      </div>

      <div className="field">
        <label htmlFor="post-body">Mensagem</label>
        <textarea
          id="post-body"
          name="body"
          onChange={handleChange}
          placeholder="Digite a mensagem"
          rows="7"
          value={form.body}
        />
      </div>

      <div className="actions">
        {editingPost && (
          <button className="button secondary" onClick={onCancel} type="button">
            Cancelar
          </button>
        )}
        <button
          className="button primary"
          disabled={isInvalid || saving}
          type="submit"
        >
          {saving ? 'Salvando...' : editingPost ? 'Atualizar' : 'Postar'}
        </button>
      </div>
    </form>
  )
}
