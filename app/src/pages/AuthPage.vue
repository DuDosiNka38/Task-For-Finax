<template>
  <div class="auth-wrapper">
    <div class="card">
      <h2>{{ isLogin ? 'Sign In' : 'Registration' }}</h2>

      <form @submit.prevent="submit">
        <input
          v-if="!isLogin"
          v-model="name"
          placeholder="Name"
        />

        <input
          v-model="email"
          placeholder="Email"
          required
        />

        <input
          v-model="password"
          :type="showPassword ? 'text' : 'password'"
          placeholder="Password"
          required
        />

        <button
          type="button"
          class="show"
          @mousedown="showPassword = true"
          @mouseup="showPassword = false"
        >
          Show password
        </button>

        <button class="primary">
          {{ isLogin ? 'Login' : 'Sign up' }}
        </button>
      </form>

      <div class="switch">
        <span v-if="isLogin">Don't have an account?</span>
        <span v-else>Already have an account?</span>

        <router-link :to="isLogin ? '/register' : '/login'">
          {{ isLogin ? 'Sign up' : 'Login' }}
        </router-link>
      </div>

      <p v-if="auth.error" class="error">{{ auth.error }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()

const isLogin = computed(() => route.meta.authMode === 'login')

const name = ref('')
const email = ref('')
const password = ref('')
const showPassword = ref(false)

const submit = async () => {
  if (isLogin.value) {
    await auth.login(email.value, password.value)
  } else {
    await auth.register(name.value, email.value, password.value)
  }

  if (auth.token) {
    router.push('/todos')
  }
}
</script>

<style scoped>
.auth-wrapper {
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #f4f6f8;
}

.card {
  width: 360px;
  background: white;
  padding: 30px;
  border-radius: 10px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
}

h2 {
  text-align: center;
  margin-bottom: 20px;
}

form {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

input {
  padding: 10px;
  border-radius: 6px;
  border: 1px solid #ddd;
}

.show {
  background: none;
  border: none;
  font-size: 12px;
  cursor: pointer;
  text-align: left;
  color: #666;
}

.primary {
  margin-top: 10px;
  padding: 10px;
  border: none;
  background: #3b82f6;
  color: white;
  border-radius: 6px;
  cursor: pointer;
}

.primary:hover {
  background: #2563eb;
}

.switch {
  margin-top: 15px;
  text-align: center;
  font-size: 14px;
}

.switch a {
  margin-left: 5px;
  color: #3b82f6;
  text-decoration: none;
}

.error {
  margin-top: 10px;
  color: red;
  text-align: center;
}
</style>
