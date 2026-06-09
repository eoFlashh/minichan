import { useEffect, useState } from 'react'
import * as postsApi from './postsApi'

function normalizePost(post) {
  return {
    id: post.id,
    apiId: post.id,
    title: post.title,
    body: post.body,
  }
}

function getNextLocalId(posts) {
  return Math.max(0, ...posts.map((post) => post.id)) + 1
}

export function usePosts() {
  const [posts, setPosts] = useState([])
  const [editingPost, setEditingPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadPosts() {
      try {
        const data = await postsApi.getPosts()
        setPosts(data.map(normalizePost))
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadPosts()
  }, [])

  async function createPost(postData) {
    setSaving(true)
    setError('')

    try {
      await postsApi.createPost(postData)
      setPosts((currentPosts) => [
        {
          id: getNextLocalId(currentPosts),
          apiId: null,
          ...postData,
        },
        ...currentPosts,
      ])
      return true
    } catch (err) {
      setError(err.message)
      return false
    } finally {
      setSaving(false)
    }
  }

  async function updatePost(id, postData) {
    setSaving(true)
    setError('')

    try {
      const post = posts.find((item) => item.id === id)

      if (post?.apiId) {
        await postsApi.updatePost(post.apiId, postData)
      }

      setPosts((currentPosts) =>
        currentPosts.map((item) =>
          item.id === id ? { ...item, ...postData } : item,
        ),
      )
      setEditingPost(null)
      return true
    } catch (err) {
      setError(err.message)
      return false
    } finally {
      setSaving(false)
    }
  }

  async function deletePost(id) {
    setSaving(true)
    setError('')

    try {
      const post = posts.find((item) => item.id === id)

      if (post?.apiId) {
        await postsApi.deletePost(post.apiId)
      }

      setPosts((currentPosts) => currentPosts.filter((item) => item.id !== id))

      if (editingPost?.id === id) {
        setEditingPost(null)
      }
      return true
    } catch (err) {
      setError(err.message)
      return false
    } finally {
      setSaving(false)
    }
  }

  return {
    posts,
    editingPost,
    loading,
    saving,
    error,
    createPost,
    updatePost,
    deletePost,
    startEdit: setEditingPost,
    cancelEdit: () => setEditingPost(null),
  }
}
