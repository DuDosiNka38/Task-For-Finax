<template>
  <div class="filters">
    <button class="chip" :class="{ active: store.status === 'all' }" @click="store.setStatus('all')">
      All
    </button>
    <button class="chip" :class="{ active: store.status === 'completed' }" @click="store.setStatus('completed')">
      Completed
    </button>
    <button class="chip" :class="{ active: store.status === 'uncompleted' }" @click="store.setStatus('uncompleted')">
      Uncompleted
    </button>

    <div class="spacer"></div>

    <select class="select" :value="store.limit" @change="onLimit">
      <option :value="3">3</option>
      <option :value="5">5</option>
      <option :value="10">10</option>
    </select>
  </div>
</template>

<script setup>
import {useTodoStore} from '@/stores/todo'
const store = useTodoStore()

const onLimit = (e) => {
  store.setLimit(Number(e.target.value))
}
</script>

<style scoped>
.filters {
  display: flex;
  gap: 8px;
  align-items: center;
  margin: 12px 0;
}

.chip {
  border: 1px solid #e5e7eb;
  background: #fff;
  padding: 7px 10px;
  border-radius: 999px;
  cursor: pointer;
  font-size: 13px;
}

.chip.active {
  border-color: rgba(59,130,246,0.35);
  background: #eff6ff;
  color: #1d4ed8;
}

.spacer { flex: 1; }

.select {
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  padding: 7px 10px;
  background: #fff;
}
</style>
