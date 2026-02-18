<template>
  <div class="card" :class="{ loading: busy, done: todo.completed }">
    <label class="check" v-if="!isEditing">
      <input
        type="checkbox"
        :checked="todo.completed"
        :disabled="busy"
        @change="onToggle"
      />
      <span class="box" aria-hidden="true"></span>
    </label>

    <div class="content">
      <div class="top">
        <!-- VIEW MODE -->
        <div v-if="!isEditing" class="title-wrap">
          <h3 class="title" :class="{ strike: todo.completed }">
            {{ todo.title }}
          </h3>

          <span class="badge" :class="todo.completed ? 'badge-done' : 'badge-open'">
            {{ todo.completed ? 'Done' : 'Open' }}
          </span>
        </div>

        <!-- EDIT MODE HEADER -->
        <div v-else class="title-wrap">
          <h3 class="title">Edit todo</h3>
          <span class="badge badge-open">Editing</span>
        </div>

        <div class="actions">
          <span v-if="busy" class="spinner" aria-label="Loading"></span>

          <!-- VIEW MODE ACTIONS -->
          <template v-if="!isEditing">
            <button class="icon" :disabled="busy" @click="startEdit" title="Edit">
              ✏️
            </button>
            <button class="icon danger" :disabled="busy" @click="onDelete" title="Delete">
              🗑
            </button>
          </template>

          <!-- EDIT MODE ACTIONS -->
          <template v-else>
            <button class="btn primary" :disabled="saving || busy" @click="saveEdit">
              <span v-if="saving" class="spinner light" aria-label="Saving"></span>
              <span>{{ saving ? 'Saving...' : 'Save' }}</span>
            </button>

            <button class="btn" :disabled="saving || busy" @click="cancelEdit">
              Cancel
            </button>
          </template>
        </div>
      </div>

      <!-- VIEW MODE BODY -->
      <template v-if="!isEditing">
        <p v-if="todo.description" class="desc">
          {{ todo.description }}
        </p>

        <div class="meta">
          <span v-if="todo.created_at">Created: {{ formatDate(todo.created_at) }}</span>
          <span v-if="todo.updated_at">Updated: {{ formatDate(todo.updated_at) }}</span>
        </div>
      </template>

      <!-- EDIT MODE BODY -->
      <template v-else>
        <div class="edit">
          <label class="label">
            Title
            <input
              v-model="editTitle"
              maxlength="255"
              :disabled="saving || busy"
              placeholder="Title..."
            />
          </label>

          <label class="label">
            Description (optional)
            <textarea
              v-model="editDesc"
              rows="3"
              :disabled="saving || busy"
              placeholder="Description..."
            />
          </label>

          <p v-if="localError" class="error">{{ localError }}</p>
        </div>
      </template>
    </div>
  </div>
</template>

<script setup>
import {computed, ref, watch} from 'vue'
import {useTodoStore} from '@/stores/todo'

const props = defineProps({
  todo: { type: Object, required: true }
})

const store = useTodoStore()
const busy = computed(() => store.isBusy(props.todo.id))

const isEditing = ref(false)
const saving = ref(false)
const localError = ref(null)

const editTitle = ref(props.todo.title)
const editDesc = ref(props.todo.description ?? '')


watch(
  () => props.todo,
  (t) => {
    if (!isEditing.value) {
      editTitle.value = t.title
      editDesc.value = t.description ?? ''
    }
  },
  { deep: true }
)

const startEdit = () => {
  localError.value = null
  editTitle.value = props.todo.title
  editDesc.value = props.todo.description ?? ''
  isEditing.value = true
}

const cancelEdit = () => {
  localError.value = null
  isEditing.value = false
}

const saveEdit = async () => {
  localError.value = null

  const title = editTitle.value.trim()
  const description = editDesc.value.trim()

  if (!title) {
    localError.value = 'Title is required'
    return
  }

  try {
    saving.value = true
    await store.updateTodo(props.todo.id, {title, description: description ? description : null})
    isEditing.value = false
  } catch (e) {
    localError.value = store.error || 'Failed to update'
  } finally {
    saving.value = false
  }
}

const onToggle = async () => {
  await store.toggleTodo(props.todo.id)
}

const onDelete = async () => {
  await store.removeTodo(props.todo.id)
}

const formatDate = (input) => {
  if (!input) return ''
  return String(input).replace('T', ' ').slice(0, 16)
}
</script>

<style scoped>
/* base card */
.card {
  display: flex;
  gap: 12px;
  padding: 12px 14px;
  margin: 10px 0;

  border: 1px solid #ececec;
  border-radius: 14px;
  background: #ffffff;

  box-shadow: 0 10px 26px rgba(0,0,0,0.06);
  transition: transform 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease;
}

.card:hover {
  transform: translateY(-1px);
  box-shadow: 0 14px 32px rgba(0,0,0,0.08);
  border-color: #e5e7eb;
}

.card.loading { opacity: 0.75; }
.card.done { background: #fbfbfb; }


.check { position: relative; width: 22px; height: 22px; margin-top: 2px; flex: 0 0 22px; }
.check input { position: absolute; inset: 0; opacity: 0; cursor: pointer; }
.box {
  position: absolute; inset: 0;
  border-radius: 7px; border: 1.5px solid #d1d5db; background: #fff;
  display: grid; place-items: center;
  transition: background 0.15s ease, border-color 0.15s ease, transform 0.1s ease;
}
.check input:checked + .box { background: #3b82f6; border-color: #3b82f6; }
.check input:checked + .box::after { content: "✓"; color: #fff; font-size: 14px; font-weight: 700; }
.check input:active + .box { transform: scale(0.96); }
.check input:disabled + .box { opacity: 0.7; cursor: not-allowed; }


.content { flex: 1; min-width: 0; }
.top { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; }
.title-wrap { display: flex; align-items: center; gap: 10px; min-width: 0; }

.title {
  margin: 0;
  font-size: 15px;
  font-weight: 650;
  color: #111827;
  line-height: 1.25;

  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 360px;
}
.strike { text-decoration: line-through; color: #6b7280; }

.badge {
  font-size: 12px;
  padding: 3px 8px;
  border-radius: 999px;
  border: 1px solid transparent;
  user-select: none;
  white-space: nowrap;
}
.badge-open { background: #eff6ff; color: #1d4ed8; border-color: rgba(29,78,216,0.18); }
.badge-done { background: #ecfdf5; color: #047857; border-color: rgba(4,120,87,0.18); }

.actions { display: flex; align-items: center; gap: 10px; }


.icon {
  border: 1px solid #eee;
  background: #fff;
  border-radius: 10px;
  padding: 6px 8px;
  cursor: pointer;
  transition: transform 0.1s ease, background 0.15s ease, border-color 0.15s ease;
}
.icon:hover { background: #f9fafb; border-color: #e5e7eb; }
.icon:active { transform: scale(0.98); }
.icon:disabled { opacity: 0.6; cursor: not-allowed; }
.icon.danger:hover { background: #fff1f2; border-color: rgba(239,68,68,0.25); }

.btn {
  border: 1px solid #e5e7eb;
  background: #fff;
  border-radius: 10px;
  padding: 7px 10px;
  cursor: pointer;
}
.btn:hover { background: #f9fafb; }
.btn:disabled { opacity: 0.6; cursor: not-allowed; }

.primary {
  border: none;
  background: #3b82f6;
  color: #fff;
}
.primary:hover { background: #2563eb; }


.desc { margin: 8px 0 0 0; color: #4b5563; font-size: 13px; line-height: 1.35; white-space: pre-wrap; }
.meta { margin-top: 10px; display: flex; gap: 12px; flex-wrap: wrap; color: #9ca3af; font-size: 12px; }

.edit { margin-top: 10px; display: flex; flex-direction: column; gap: 10px; }
.label { display: flex; flex-direction: column; gap: 6px; font-size: 12px; color: #6b7280; }

input, textarea {
  padding: 10px;
  border-radius: 10px;
  border: 1px solid #e5e7eb;
  outline: none;
  font-size: 14px;
  color: #111827;
}
input:focus, textarea:focus { border-color: #3b82f6; }

.error { margin: 0; color: #ef4444; font-size: 12px; }

.spinner {
  width: 16px; height: 16px;
  border: 2px solid rgba(0,0,0,0.15);
  border-top-color: rgba(0,0,0,0.55);
  border-radius: 50%;
  display: inline-block;
  animation: spin 0.8s linear infinite;
}
.spinner.light {
  border: 2px solid rgba(255,255,255,0.35);
  border-top-color: rgba(255,255,255,0.95);
}

@keyframes spin { to { transform: rotate(360deg); } }
</style>
