<template>
  <header class="top-nav">
    <div class="logo-area">
      <img src="/LogoIFB.png" alt="Logo IFB" class="logo-img" />
      <div class="logo-divider"></div>
      <img src="/LogoILZB.png" alt="Logo Lixo Zero" class="logo-img" />
    </div>

    <div class="admin-menu-wrapper">
      <button type="button" class="menu-btn" @click="menuAberto = !menuAberto" aria-label="Abrir menu">
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#ffffff" stroke-width="2"
          stroke-linecap="round" stroke-linejoin="round">
          <line x1="3" y1="12" x2="21" y2="12"></line>
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <line x1="3" y1="18" x2="21" y2="18"></line>
        </svg>
      </button>

      <transition name="fade">
        <div v-if="menuAberto" class="admin-dropdown">
          <button
            v-if="!isAdminLogado"
            type="button"
            class="dropdown-item dropdown-btn"
            @click="abrirLogin"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#258599" stroke-width="2"
              stroke-linecap="round" stroke-linejoin="round">
              <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
              <polyline points="10 17 15 12 10 7" />
              <line x1="15" y1="12" x2="3" y2="12" />
            </svg>
            <span>Login Admin</span>
          </button>

          <button
            v-else
            type="button"
            class="dropdown-item dropdown-btn"
            @click="fazerLogout"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#dc2626" stroke-width="2"
              stroke-linecap="round" stroke-linejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            <span>Sair (Admin)</span>
          </button>
          <button
            type="button"
            class="dropdown-item dropdown-btn"
            @click="abrirApp"
            >
            <span>App Realidade Aumentada</span>
          </button>
        </div>
      </transition>

    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '@/composables/useAuth'

const emit = defineEmits(['abrir-login'])
const router = useRouter()
const { isAdminLogado, logout } = useAuth()
const menuAberto = ref(false)

const abrirApp = () => {
  menuAberto.value = false
  router.push({ name: 'app-ra' })
}

const abrirLogin = () => {
  menuAberto.value = false
  emit('abrir-login')
}

const fazerLogout = () => {
  logout()
  menuAberto.value = false
}
</script>