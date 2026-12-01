import { ref, computed } from 'vue'
import { authService } from '@/services/authService'

const usuarioAtual = ref(authService.recuperarSessao())
const carregandoAuth = ref(false)
const erroAuth = ref(null)

export function useAuth() {
  const isAdminLogado = computed(() => {
    const temSessao = Boolean(usuarioAtual.value)
    const temToken = authService.possuiToken()
    return temSessao && temToken
  })

  const login = async (email, senha) => {
    carregandoAuth.value = true
    erroAuth.value = null

    try {
      const usuario = await authService.login({ email, senha })
      usuarioAtual.value = usuario
      return true
    } catch (err) {
      erroAuth.value = err.message || 'Não foi possível realizar o login.'
      return false
    } finally {
      carregandoAuth.value = false
    }
  }

  const logout = async () => {
    await authService.logout()
    usuarioAtual.value = null
    erroAuth.value = null
  }

  return {
    usuarioAtual,
    isAdminLogado,
    carregandoAuth,
    erroAuth,
    login,
    logout
  }
}