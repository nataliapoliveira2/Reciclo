<template>
  <transition name="fade">
    <div v-if="aberto" class="modal-overlay" @click.self="fechar">
      <div class="glass-card login-modal-box">
        <button
          type="button"
          class="modal-close-btn"
          :disabled="carregandoAuth"
          @click="fechar"
          aria-label="Fechar modal de login"
        >
          ✕
        </button>

        <div class="login-header">
          <span class="tag-highlight">ÁREA RESTRITA</span>
          <h2>Login Administrador</h2>
          <p>Entre com suas credenciais para gerenciar as notícias do portal.</p>
        </div>

        <form @submit.prevent="handleLogin" class="login-form" novalidate>
          <div class="form-group">
            <label for="admin-email">E-mail *</label>
            <input
              id="admin-email"
              v-model.trim="email"
              type="email"
              placeholder="admin@reciclo.ifb.edu.br"
              autocomplete="username"
              :disabled="carregandoAuth"
              required
            />
          </div>

          <div class="form-group">
            <label for="admin-senha">Senha *</label>
            <input
              id="admin-senha"
              v-model="senha"
              type="password"
              placeholder="Digite sua senha"
              autocomplete="current-password"
              :disabled="carregandoAuth"
              required
            />
          </div>

          <!-- Feedback visual de erro (validação local ou resposta da API) -->
          <div v-if="mensagemErro" class="login-feedback erro" role="alert">
            {{ mensagemErro }}
          </div>

          <!-- Feedback visual de sucesso antes de fechar -->
          <div v-if="mensagemSucesso" class="login-feedback sucesso" role="status">
            {{ mensagemSucesso }}
          </div>

          <div class="login-actions">
            <button
              type="button"
              class="btn-cancelar"
              :disabled="carregandoAuth"
              @click="fechar"
            >
              Cancelar
            </button>
            <button
              type="submit"
              class="btn-entrar"
              :disabled="carregandoAuth"
            >
              {{ carregandoAuth ? 'Entrando...' : 'Entrar' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </transition>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useAuth } from '@/composables/useAuth'

const props = defineProps({
  aberto: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['close', 'sucesso'])

const { login, carregandoAuth, erroAuth } = useAuth()

const email = ref('')
const senha = ref('')
const erroLocal = ref('')
const mensagemSucesso = ref('')

const mensagemErro = computed(() => erroLocal.value || erroAuth.value || '')

watch(
  () => props.aberto,
  (estaAberto) => {
    if (estaAberto) {
      erroLocal.value = ''
      erroAuth.value = null
      mensagemSucesso.value = ''
    }
  }
)

const fechar = () => {
  if (carregandoAuth.value) return
  erroLocal.value = ''
  erroAuth.value = null
  mensagemSucesso.value = ''
  emit('close')
}

const handleLogin = async () => {
  erroLocal.value = ''
  erroAuth.value = null
  mensagemSucesso.value = ''

  if (!email.value || !senha.value) {
    erroLocal.value = 'Preencha o e-mail e a senha.'
    return
  }

  const ok = await login(email.value, senha.value)

  if (ok) {
    mensagemSucesso.value = 'Login realizado com sucesso!'
    senha.value = ''
    emit('sucesso')

    setTimeout(() => {
      mensagemSucesso.value = ''
      emit('close')
    }, 650)
  }
}
</script>

<style scoped>
.login-modal-box {
  position: relative;
  width: 100%;
  max-width: 440px;
  padding: 32px;
  background: rgba(255, 255, 255, 0.96);
}

.login-header {
  margin-bottom: 20px;
}

.login-header h2 {
  color: #123e47;
  font-size: 24px;
  font-weight: 800;
  margin-top: 10px;
}

.login-header p {
  color: #365c64;
  font-size: 13.5px;
  margin-top: 6px;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-group label {
  color: #123e47;
  font-size: 13px;
  font-weight: 700;
}

.form-group input {
  padding: 11px 13px;
  border-radius: 12px;
  border: 1.5px solid rgba(18, 62, 71, 0.2);
  background: #ffffff;
  color: #123e47;
  font-size: 14px;
  outline: none;
  transition: border-color 0.2s;
}

.form-group input:focus {
  border-color: #258599;
}

.form-group input:disabled {
  opacity: 0.65;
  cursor: not-allowed;
}

.login-feedback {
  padding: 10px 12px;
  border-radius: 10px;
  font-size: 13px;
  font-weight: 600;
}

.login-feedback.erro {
  background: rgba(220, 38, 38, 0.1);
  border: 1px solid rgba(220, 38, 38, 0.35);
  color: #b91c1c;
}

.login-feedback.sucesso {
  background: rgba(22, 163, 74, 0.12);
  border: 1px solid rgba(22, 163, 74, 0.35);
  color: #15803d;
}

.login-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 6px;
}

.btn-cancelar {
  padding: 11px 18px;
  border-radius: 12px;
  border: 1px solid rgba(18, 62, 71, 0.25);
  background: transparent;
  color: #123e47;
  font-weight: 700;
  cursor: pointer;
}

.btn-entrar {
  padding: 11px 22px;
  border-radius: 12px;
  border: none;
  background: #258599;
  color: #ffffff;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.2s;
}

.btn-entrar:hover:not(:disabled) {
  background: #1c6b7c;
}

.btn-entrar:disabled,
.btn-cancelar:disabled {
  opacity: 0.65;
  cursor: not-allowed;
}
</style>