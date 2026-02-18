<template>
  <div class="pager">
    <button class="btn" :disabled="!store.hasPrev || store.loading" @click="store.setPage(store.page - 1)">
      Prev
    </button>

    <div class="info">
      Page <b>{{store.page}}</b>
      <span v-if="store.totalPages"> / <b>{{store.totalPages}}</b></span>
    </div>

    <button class="btn" :disabled="!store.hasNext || store.loading" @click="store.setPage(store.page + 1)">
      Next
    </button>
  </div>
</template>

<script setup>
import {useTodoStore} from '@/stores/todo'
const store = useTodoStore()
</script>

<style scoped>
.pager {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-top: 14px;

  padding: 10px 12px;
  border: 1px solid #eee;
  border-radius: 12px;
  background: #fff;
}

.btn {
  border: none;
  background: #111827;
  color: #fff;
  padding: 8px 12px;
  border-radius: 10px;
  cursor: pointer;
  font-size: 13px;
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.info {
  color: #6b7280;
  font-size: 13px;
}
</style>
