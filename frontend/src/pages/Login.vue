<template>
  <div class="auth-page">
    <h2>{{ isLogin ? 'Login' : 'Register' }}</h2>

    <form @submit.prevent="submit" class="auth-form">
      <div>
        <label>Username</label>
        <input v-model="form.username" type="text" required />
      </div>
      <div>
        <label>Password</label>
        <input v-model="form.password" type="password" required />
      </div>
      <button type="submit">{{ isLogin ? 'Login' : 'Register' }}</button>
    </form>

    <p class="toggle">
      <a href="#" @click.prevent="isLogin = !isLogin">
        {{ isLogin ? 'Need an account? Register' : 'Already have an account? Login' }}
      </a>
    </p>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const isLogin = ref(true)
const form = ref({ username: '', password: '' })

async function submit() {
  const endpoint = isLogin.value ? '/api/auth/login' : '/api/auth/register'
  try {
    const res = await fetch(`${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form.value)
    })

    if (res.ok) {
      const data = await res.json()
      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data.user))
      router.push('/')
    } else {
      const err = await res.json()
      alert(err.error || 'Auth failed')
    }
  } catch (e) {
    alert('Network error')
  }
}
</script>

<style scoped>
.auth-page {
  max-width: 400px;
  margin: 0 auto;
}
.auth-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
.auth-form div {
  display: flex;
  flex-direction: column;
}
input {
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
.toggle {
  text-align: center;
  margin-top: 1rem;
}
</style>
