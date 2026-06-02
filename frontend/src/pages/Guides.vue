<template>
  <div class="guides">
    <h2>Resource Library & Guides</h2>

    <div class="guides-list">
      <div v-for="guide in guides" :key="guide.id" class="guide-card">
        <h3>{{ guide.title }}</h3>
        <p>{{ guide.content }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

const guides = ref<any[]>([])

async function loadGuides() {
  try {
    const res = await fetch('/api/guides', {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    })
    if (res.ok) {
      guides.value = await res.json()
    }
  } catch (e) {
    // Ignore error, might be offline
  }
}

onMounted(() => {
  loadGuides()
})
</script>

<style scoped>
.guide-card {
  border: 1px solid #ddd;
  padding: 1.5rem;
  margin-bottom: 1rem;
  border-radius: 8px;
  background: #fafafa;
}
.guide-card h3 {
  margin-top: 0;
}
</style>
