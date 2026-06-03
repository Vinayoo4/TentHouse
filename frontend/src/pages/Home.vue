<template>
  <div class="home">
    <h2>Community Feed</h2>

    <div class="draft-notice" v-if="hasDrafts">
      <p>You have unsaved drafts offline. They will sync when you are online.</p>
    </div>

    <form @submit.prevent="submitPost" class="post-form">
      <textarea v-model="newPostContent" placeholder="Share a win or ask a question..." required></textarea>
      <select v-model="newPostType">
        <option value="question">Question</option>
        <option value="win">Win</option>
      </select>
      <button type="submit">Post</button>
    </form>

    <div class="posts-list">
      <div v-for="post in posts" :key="post.id" class="post-card">
        <span class="post-type">{{ post.type }}</span>
        <p>{{ post.content }}</p>
        <small>{{ new Date(post.createdAt).toLocaleDateString() }}</small>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

const posts = ref<any[]>([])
const newPostContent = ref('')
const newPostType = ref('question')
const hasDrafts = ref(false)

async function loadPosts() {
  try {
    const res = await fetch('/api/posts', {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    })
    if (res.ok) {
      posts.value = await res.json()
    }
  } catch (e) {
    // Ignore error, might be offline
  }
}

async function submitPost() {
  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : {};

  const payload = {
    authorId: user.id || 'unknown',
    type: newPostType.value,
    content: newPostContent.value
  }

  try {
    const res = await fetch('/api/posts', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      },
      body: JSON.stringify(payload)
    })

    if (res.ok) {
      const created = await res.json()
      posts.value.unshift(created)
      newPostContent.value = ''
    } else {
      throw new Error('Server error')
    }
  } catch (e) {
    // Save to drafts if offline
    const drafts = JSON.parse(localStorage.getItem('postDrafts') || '[]')
    drafts.push(payload)
    localStorage.setItem('postDrafts', JSON.stringify(drafts))
    hasDrafts.value = true
    newPostContent.value = ''
    alert('Saved as draft while offline')
  }
}

onMounted(async () => {
  await loadPosts()
  const drafts = JSON.parse(localStorage.getItem('postDrafts') || '[]')

  if (navigator.onLine && drafts.length > 0) {
    // Try syncing drafts
    const remainingDrafts = [];
    for (const draft of drafts) {
      try {
        const res = await fetch('/api/posts', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          },
          body: JSON.stringify(draft)
        })
        if (!res.ok) {
          remainingDrafts.push(draft);
        } else {
          const created = await res.json()
          posts.value.unshift(created)
        }
      } catch (e) {
        remainingDrafts.push(draft);
      }
    }

    localStorage.setItem('postDrafts', JSON.stringify(remainingDrafts));
    hasDrafts.value = remainingDrafts.length > 0;
  } else {
    hasDrafts.value = drafts.length > 0
  }
})
</script>

<style scoped>
.post-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 2rem;
  background: #f9f9f9;
  padding: 1rem;
  border-radius: 8px;
}
textarea {
  height: 80px;
  padding: 0.5rem;
  border-radius: 4px;
  border: 1px solid #ccc;
}
button {
  padding: 0.5rem;
  background: #333;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
.post-card {
  border: 1px solid #eee;
  padding: 1rem;
  margin-bottom: 1rem;
  border-radius: 8px;
}
.post-type {
  display: inline-block;
  background: #eee;
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
  font-size: 0.8rem;
  margin-bottom: 0.5rem;
  text-transform: uppercase;
}
.draft-notice {
  background: #fff3cd;
  color: #856404;
  padding: 1rem;
  border-radius: 4px;
  margin-bottom: 1rem;
}
</style>
