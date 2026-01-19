<template>
  <div class="contact-card">
    <div class="card-header">
      <div class="avatar">
        {{ initials }}
      </div>
      <div class="card-actions">
        <button class="icon-btn" @click="$emit('edit', contact)" title="Edit">
          ✏️
        </button>
        <button class="icon-btn delete-btn" @click="$emit('delete', contact.id)" title="Delete">
          🗑️
        </button>
      </div>
    </div>
    <div class="card-body">
      <h3 class="contact-name">{{ fullName }}</h3>
      <div class="contact-info">
        <div class="info-item" v-if="contact.email">
          <span class="info-icon">📧</span>
          <a :href="`mailto:${contact.email}`" class="info-link">{{ contact.email }}</a>
        </div>
        <div class="info-item" v-if="contact.phone">
          <span class="info-icon">📞</span>
          <a :href="`tel:${contact.phone}`" class="info-link">{{ contact.phone }}</a>
        </div>
        <div class="info-item" v-if="contact.company">
          <span class="info-icon">🏢</span>
          <span>{{ contact.company }}</span>
        </div>
        <div class="info-item" v-if="contact.jobTitle">
          <span class="info-icon">💼</span>
          <span>{{ contact.jobTitle }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Contact } from '@/stores/contacts'

const props = defineProps<{
  contact: Contact
}>()

defineEmits<{
  edit: [contact: Contact]
  delete: [id: string]
}>()

const fullName = computed(() => {
  return `${props.contact.firstName} ${props.contact.lastName}`
})

const initials = computed(() => {
  return `${props.contact.firstName[0]}${props.contact.lastName[0]}`.toUpperCase()
})
</script>

<style scoped>
.contact-card {
  background: white;
  border-radius: 16px;
  padding: 1.5rem;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  transition: all 0.3s;
  cursor: pointer;
}

.contact-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.avatar {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  font-weight: 700;
}

.card-actions {
  display: flex;
  gap: 0.5rem;
}

.icon-btn {
  background: none;
  border: none;
  font-size: 1.25rem;
  cursor: pointer;
  padding: 0.25rem;
  border-radius: 4px;
  transition: background 0.2s;
}

.icon-btn:hover {
  background: rgba(0, 0, 0, 0.05);
}

.delete-btn:hover {
  background: rgba(239, 68, 68, 0.1);
}

.contact-name {
  font-size: 1.25rem;
  font-weight: 700;
  color: #1a202c;
  margin: 0 0 1rem 0;
}

.contact-info {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.info-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #4a5568;
  font-size: 0.9rem;
}

.info-icon {
  font-size: 1rem;
}

.info-link {
  color: #667eea;
  text-decoration: none;
  transition: color 0.2s;
}

.info-link:hover {
  color: #764ba2;
  text-decoration: underline;
}
</style>
