<template>
  <div class="form-wrapper">
    <form @submit.prevent="submit">
      <div class="top">
        <h3 class="heading">New Todo</h3>
        <button type="button" class="x" @click="$emit('cancel')">✕</button>
      </div>

      <label class="label">
        Title
        <input
          v-model="title"
          placeholder="Enter todo title..."
          maxlength="255"
          required
          :disabled="saving"
        />
      </label>

      <label class="label">
        Description (optional)
        <textarea
          v-model="description"
          placeholder="Write details..."
          rows="3"
          :disabled="saving"
        />
      </label>

      <p v-if="store.error" class="error">{{ store.error }}</p>

      <div class="buttons">
        <button class="primary" type="submit" :disabled="saving">
          <span v-if="saving" class="spinner" aria-label="Saving"></span>
          <span>{{ saving ? 'Saving...' : 'Save' }}</span>
        </button>

        <button type="button" class="cancel" :disabled="saving" @click="$emit('cancel')">
          Cancel
        </button>
      </div>
    </form>
  </div>
</template>

<script setup>
import {ref} from 'vue'
import {useTodoStore} from '@/stores/todo'

defineEmits(['created', 'cancel'])

const store = useTodoStore()

const title = ref('')
const description = ref('')
const saving = ref(false)

const submit = async () => {
  if (!title.value.trim()) return

  try {
    saving.value = true
    await store.addTodo({
      title: title.value.trim(),
      description: description.value.trim() || null
    })

    title.value = ''
    description.value = ''
    emit('created')
  } catch (e) {
  } finally {
    saving.value = false
  }
}
</script>

<style scoped>
.form-wrapper {
  background: #fff;
  border: 1px solid #eee;
  padding: 14px;
  border-radius: 12px;
  margin-bottom: 14px;
  box-shadow: 0 6px 18px rgba(0,0,0,0.04);
}

.top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.heading {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: #111827;
}

.x {
  border: none;
  background: transparent;
  cursor: pointer;
  font-size: 16px;
  color: #6b7280;
}

.x:hover {
  color: #111827;
}

form {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.label {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 12px;
  color: #6b7280;
}

input, textarea {
  padding: 10px;
  border-radius: 8px;
  border: 1px solid #ddd;
  outline: none;
  font-size: 14px;
  color: #111827;
}

input:focus, textarea:focus {
  border-color: #3b82f6;
}

.buttons {
  display: flex;
  gap: 10px;
  margin-top: 6px;
}

.primary {
  display: inline-flex;
  align-items: center;
  gap: 8px;

  padding: 10px 12px;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  background: #3b82f6;
  color: white;
  font-size: 14px;
}

.primary:hover {
  background: #2563eb;
}

.cancel {
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid #ddd;
  cursor: pointer;
  background: #fff;
  color: #111827;
  font-size: 14px;
}

.cancel:hover {
  background: #f9fafb;
}

.primary:disabled,
.cancel:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.error {
  margin: 0;
  color: #ef4444;
  font-size: 12px;
}


.spinner {
  width: 14px;
  height: 14px;
  border: 2px solid rgba(255,255,255,0.35);
  border-top-color: rgba(255,255,255,0.95);
  border-radius: 50%;
  display: inline-block;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>
